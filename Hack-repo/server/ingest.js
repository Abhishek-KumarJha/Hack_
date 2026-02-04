/*
Enhanced ingestion script with chunking + metadata and a mock-embedding fallback.
- Reads text/markdown files from ./data/
- Splits into overlapping chunks
- Creates embeddings using OpenAI if OPENAI_API_KEY is available, otherwise uses a mock embedding for offline testing
- Saves to server/embeddings.json with metadata: { id, source, subject, chunk_id, text, embedding }
Usage: COPY .env and set OPENAI_API_KEY (optional). Then run: node ingest.js
*/

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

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
    throw new Error(`OpenAI request failed: ${res.status} ${text}`);
  }
  return res.json();
}

async function embedTextOpenAI(text) {
  const resp = await openaiRequest("embeddings", {
    model: "text-embedding-3-small",
    input: text,
  });
  return resp.data[0].embedding;
}

// Simple deterministic pseudo-random vector generator for mock embeddings
function mockEmbedding(text, dim = 1536) {
  const seed = text.length + text.split(" ").slice(0, 10).join("_");
  const out = new Array(dim);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  }
  for (let i = 0; i < dim; i++) {
    h = Math.imul(h ^ i, 16777619) >>> 0;
    out[i] = ((h % 1000) / 1000) * 2 - 1; // [-1,1]
  }
  return out;
}

function chunkText(text, chunkSize = 1200, overlap = 200) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();
    if (chunk) chunks.push(chunk);
    if (end === text.length) break;
    start = Math.max(0, end - overlap);
  }
  return chunks;
}

async function run() {
  // derive script dir so ingestion paths are consistent regardless of cwd
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  // data/ is stored at repo root (one level above server)
  const dataDir = path.resolve(__dirname, "../data");
  if (!fs.existsSync(dataDir)) {
    console.log(
      "No data/ folder found at repo root — creating one and adding sample files.",
    );
    fs.mkdirSync(dataDir, { recursive: true });
    // add sample files (short university-level summaries)
    fs.writeFileSync(
      path.join(dataDir, "science_university.md"),
      `Physics — Mechanics:\n\nNewtonian mechanics covers motion, forces, energy, and momentum. Key topics: kinematics, Newton's laws, work & energy, conservation of momentum, rotational motion, and gravitation.\n\nChemistry — Organic:\n\nOrganic chemistry introduces hydrocarbons, functional groups, reaction mechanisms (nucleophilic substitution, elimination), stereochemistry, and spectroscopy.`,
    );

    fs.writeFileSync(
      path.join(dataDir, "commerce_university.md"),
      `Economics — Microeconomics:\n\nMicroeconomics studies supply and demand, market equilibrium, consumer choice, elasticity, and production costs.\n\nAccounting — Financial Accounting:\n\nCovers balance sheets, income statements, cash flow, accounting principles (GAAP/IFRS), and financial ratios.`,
    );
  }

  const files = fs
    .readdirSync(dataDir)
    .filter((f) => f.endsWith(".txt") || f.endsWith(".md"));
  if (files.length === 0) {
    console.error(
      "No .txt or .md files found in data/ — add your course materials (science, commerce) and rerun ingestion.",
    );
    process.exit(1);
  }

  const out = [];
  console.log(`Found ${files.length} files. Processing with chunking...`);

  for (const f of files) {
    const text = fs.readFileSync(path.join(dataDir, f), "utf-8");
    const subject = f.replace(/\.(md|txt)$/i, "");
    const chunks = chunkText(text, 1200, 200);

    for (let i = 0; i < chunks.length; i++) {
      const chunkTextStr = chunks[i];
      let embedding;
      if (OPENAI_API_KEY) {
        try {
          embedding = await embedTextOpenAI(chunkTextStr);
        } catch (err) {
          console.error(
            `OpenAI embedding failed for ${f} chunk ${i}:`,
            err.message,
          );
          console.log("Falling back to mock embedding for this chunk.");
          embedding = mockEmbedding(chunkTextStr);
        }
      } else {
        // No key configured — use deterministic mock embedding for offline testing
        embedding = mockEmbedding(chunkTextStr);
      }

      out.push({
        id: `${f}_chunk_${i}`,
        source: f,
        subject,
        chunk_id: i,
        text: chunkTextStr,
        embedding,
      });
    }
    console.log(`Processed ${f} -> ${chunks.length} chunks.`);
  }

  const outPath = path.resolve(__dirname, "embeddings.json");
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
  console.log(`Ingestion complete. ${out.length} chunks saved to ${outPath}`);
  if (!OPENAI_API_KEY)
    console.log(
      "Note: OPENAI_API_KEY not set — embeddings are mock vectors. Add a key and re-run for real embeddings.",
    );
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
