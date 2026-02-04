import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const EMB_PATH = path.resolve(__dirname, "embeddings.json");

function loadEmbeddings() {
  if (!fs.existsSync(EMB_PATH)) return [];
  const raw = fs.readFileSync(EMB_PATH, "utf-8");
  return JSON.parse(raw);
}

function saveEmbeddings(list) {
  fs.writeFileSync(EMB_PATH, JSON.stringify(list, null, 2));
}

function upsertVectors(list) {
  // Simple strategy: overwrite with provided list (ingest writes full dataset)
  saveEmbeddings(list);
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

function getTopKByEmbedding(queryEmbedding, k = 8) {
  const rows = loadEmbeddings();
  const sims = rows
    .map((r) => ({
      id: r.id,
      source: r.source || r.id,
      subject: r.subject || null,
      chunk_id: r.chunk_id ?? 0,
      text: r.text,
      score: r.embedding ? cosineSim(queryEmbedding, r.embedding) : -1,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  return sims;
}

export default {
  upsertVectors,
  getTopKByEmbedding,
  EMB_PATH,
  loadEmbeddings,
};
