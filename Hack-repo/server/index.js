/*
Simple Express proxy to OpenAI for chat + RAG retrieval.
Usage:
  - Set OPENAI_API_KEY in .env
  - npm install
  - node index.js

Endpoints:
  POST /api/chat  { message, history } -> returns { reply }
  POST /api/ingest -> (optional) runs ingestion if called via HTTP
*/

import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
  console.warn(
    "WARNING: OPENAI_API_KEY not set. /api/chat will fail without a key.",
  );
}

const EMBEDDINGS_FILE = path.resolve("./server/embeddings.json");

async function openaiRequest(path_, body) {
  const res = await fetch(`https://api.openai.com/v1/${path_}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI error: ${res.status} ${text}`);
  }
  return res.json();
}

function cosineSim(a, b) {
  let dot = 0,
    na = 0,
    nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-12);
}

// Mock embedding generator (deterministic) for offline use
function mockEmbedding(text, dim = 1536) {
  const seed = text.length + text.split(" ").slice(0, 10).join("_");
  const out = new Array(dim);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  }
  for (let i = 0; i < dim; i++) {
    h = Math.imul(h ^ i, 16777619) >>> 0;
    out[i] = ((h % 1000) / 1000) * 2 - 1;
  }
  return out;
}

function loadEmbeddings() {
  if (!fs.existsSync(EMBEDDINGS_FILE)) return [];
  const raw = fs.readFileSync(EMBEDDINGS_FILE, "utf-8");
  return JSON.parse(raw);
}

async function embedText(text) {
  if (OPENAI_API_KEY) {
    // Uses OpenAI "text-embedding-3-small" or similar
    const body = { input: text, model: "text-embedding-3-small" };
    const resp = await openaiRequest("embeddings", body);
    return resp.data[0].embedding;
  }
  // fallback to mock
  return mockEmbedding(text);
}

// Simple extractive summarizer for offline responses
function summarizeChunks(chunks, question) {
  // Pick first sentence from each chunk until we reach ~800 chars
  const sentences = [];
  const sentenceRegex = /[^.!?]+[.!?]+/g;
  for (const c of chunks) {
    const s = c.text.match(sentenceRegex);
    if (s && s.length) sentences.push(s[0].trim());
  }
  const result = sentences.slice(0, 6).join(" ");
  return `Based on materials: ${result} \n\n(Ask a more specific question to get additional detail or add a dataset.)`;
}

// Lightweight local fallback when no context is available
function aiFallback(question) {
  const q = (question || "").toLowerCase();
  if (q.includes("hello") || q.includes("hi"))
    return "Hello! I'm your AI assistant. Ask me about study topics or upload course materials for better answers.";
  if (q.includes("how") || q.includes("help"))
    return "I can help with study topics, summaries, and exam prep. Try asking about a specific topic (e.g., 'explain Newton's laws').";
  if (q.includes("recursion") || q.includes("algorithm"))
    return "Recursion: a function calling itself. Make sure you have a base case and reduce the problem size each call. For algorithms, specify the problem for sample steps.";
  return "I couldn't find relevant course materials for that question. Try asking a more specific question or add your course files to the dataset for better results.";
}
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ error: "message required" });

    // 1) embed the user query (OpenAI if available, otherwise mock)
    const queryEmbedding = await embedText(message);

    // 2) Try to retrieve top-k from SQLite DB if present, otherwise fallback to embeddings.json
    let topK = [];
    try {
      const dbModule = await import("./db.js");
      topK = dbModule.default
        .getTopKByEmbedding(queryEmbedding, 8)
        .filter((s) => s.score > 0.4);
    } catch (err) {
      // fallback to embeddings.json
      const docs = loadEmbeddings();
      const similarities = docs.map((d) => ({
        id: d.id,
        text: d.text,
        source: d.source || d.id,
        chunk_id: d.chunk_id ?? 0,
        score: d.embedding ? cosineSim(queryEmbedding, d.embedding) : -1,
      }));
      similarities.sort((a, b) => b.score - a.score);
      topK = similarities.slice(0, 8).filter((s) => s.score > 0.4);
    }

    if (!topK || topK.length === 0) {
      // If nothing found, fallback to local assistant without context
      const localReply = aiFallback(message);
      return res.json({ reply: localReply, sources: [] });
    }

    // If OpenAI key is present, use RAG + Chat Completion
    if (OPENAI_API_KEY) {
      const contextText = topK
        .map(
          (d, i) =>
            `Source ${i + 1} — ${d.source} (chunk ${d.chunk_id}) [score: ${d.score.toFixed(3)}]: ${d.text}`,
        )
        .join("\n\n");

      const systemPrompt = `You are a helpful, concise AI tutor. Use the provided context when relevant and cite sources as "Source n". If the context doesn't contain the answer, answer generally and clearly.`;

      const messages = [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Context: ${contextText}` },
        { role: "user", content: message },
      ];

      const body = {
        model: "gpt-4o-mini",
        messages,
        max_tokens: 800,
        temperature: 0.2,
      };

      const completion = await openaiRequest("chat/completions", body);
      const reply =
        completion.choices?.[0]?.message?.content ||
        "I'm sorry, I couldn't generate a response.";
      return res.json({
        reply,
        sources: topK.map((t) => ({ source: t.source, chunk_id: t.chunk_id })),
      });
    }

    // No OpenAI key: return a concise extractive summary from topK
    const fallbackSummary = summarizeChunks(topK, message);
    return res.json({
      reply: fallbackSummary,
      sources: topK.map((t) => ({ source: t.source, chunk_id: t.chunk_id })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Endpoint to re-index embeddings.json into SQLite DB
app.post("/api/reindex", async (req, res) => {
  try {
    const embedPath = EMBEDDINGS_FILE;
    if (!fs.existsSync(embedPath))
      return res.status(400).json({ error: "embeddings.json not found" });
    const rows = JSON.parse(fs.readFileSync(embedPath, "utf-8"));
    const dbModule = await import("./db.js");
    dbModule.default.upsertVectors(rows);
    res.json({ ok: true, count: rows.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Optional endpoint to run ingestion via HTTP if desired
app.post("/api/ingest", async (req, res) => {
  try {
    // run ingestion script
    const { folder = "data" } = req.body;
    // Basic ingestion implementation (synchronous)
    const dataDir = path.resolve(folder);
    if (!fs.existsSync(dataDir))
      return res.status(400).json({ error: "data folder not found" });

    const files = fs
      .readdirSync(dataDir)
      .filter((f) => f.endsWith(".txt") || f.endsWith(".md"));
    const results = [];
    for (const fn of files) {
      const text = fs.readFileSync(path.join(dataDir, fn), "utf-8");
      const embedding = await embedText(text.slice(0, 2000)); // short sample or chunk
      results.push({ id: fn, text: text.slice(0, 2000), embedding });
    }
    fs.writeFileSync(EMBEDDINGS_FILE, JSON.stringify(results, null, 2));
    res.json({ success: true, count: results.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log(`AI proxy server running on port ${PORT}`));
