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
    "WARNING: OPENAI_API_KEY not set. /api/chat will fall back to mock.",
  );
}

const EMBEDDINGS_FILE = path.resolve("./embeddings.json");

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

function mockEmbedding(text) {
  const seed = text.length + text.split(" ").slice(0, 10).join("_");
  const out = new Array(1536);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  }
  for (let i = 0; i < 1536; i++) {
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
    const body = { input: text, model: "text-embedding-3-small" };
    const resp = await openaiRequest("embeddings", body);
    return resp.data[0].embedding;
  }
  return mockEmbedding(text);
}

function summarizeChunks(chunks, question) {
  const sentences = [];
  const sentenceRegex = /[^.!?]+[.!?]+/g;
  for (const c of chunks) {
    const s = c.text.match(sentenceRegex);
    if (s && s.length) sentences.push(s[0].trim());
  }
  const result = sentences.slice(0, 6).join(" ");
  return `Based on materials: ${result} \n\n(Ask a more specific question for more detail.)`;
}

function aiFallback(question) {
  const q = (question || "").toLowerCase();
  if (q.includes("hello") || q.includes("hi"))
    return "Hello! Ask me about study topics or coding.";
  if (q.includes("recursion")) return "Recursion needs base case and progress.";
  return "Tell me more or ask specifically.";
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message required" });

    const queryEmbedding = await embedText(message);

    let topK = [];
    try {
      const dbModule = await import("./db.js");
      topK = dbModule.default.getTopKByEmbedding(queryEmbedding, 8).filter((s) => s.score > 0.4);
    } catch (err) {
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
      return res.json({ reply: aiFallback(message), sources: [] });
    }

    if (OPENAI_API_KEY) {
      const contextText = topK
        .map(
          (d, i) =>
            `Source ${i + 1} — ${d.source} (chunk ${d.chunk_id}) [score: ${d.score.toFixed(3)}]: ${d.text}`,
        )
        .join("\n\n");

      const systemPrompt = `You are a helpful tutor. Use the context when relevant and cite sources as "Source n". If the context doesn't contain the answer, answer generally.`;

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
      const reply = completion.choices?.[0]?.message?.content || "No response.";
      return res.json({
        reply,
        sources: topK.map((t) => ({ source: t.source, chunk_id: t.chunk_id })),
      });
    }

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

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
