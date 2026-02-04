import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.resolve(__dirname, "vectors.db");

// Ensure directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(DB_PATH);

// Create table
db.prepare(
  `CREATE TABLE IF NOT EXISTS vectors (
    id TEXT PRIMARY KEY,
    source TEXT,
    subject TEXT,
    chunk_id INTEGER,
    text TEXT,
    embedding TEXT
  );`,
).run();

function serializeEmbedding(e) {
  return JSON.stringify(e);
}

function deserializeEmbedding(s) {
  return JSON.parse(s);
}

function upsertVector(v) {
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO vectors (id, source, subject, chunk_id, text, embedding) VALUES (?, ?, ?, ?, ?, ?)`,
  );
  stmt.run(
    v.id,
    v.source,
    v.subject,
    v.chunk_id,
    v.text,
    serializeEmbedding(v.embedding),
  );
}

function upsertVectors(list) {
  const insert = db.prepare(
    `INSERT OR REPLACE INTO vectors (id, source, subject, chunk_id, text, embedding) VALUES (?, ?, ?, ?, ?, ?)`,
  );
  const insertMany = db.transaction((items) => {
    for (const v of items) {
      insert.run(
        v.id,
        v.source,
        v.subject,
        v.chunk_id,
        v.text,
        JSON.stringify(v.embedding),
      );
    }
  });
  insertMany(list);
}

function getAllVectors() {
  const rows = db.prepare("SELECT * FROM vectors").all();
  return rows.map((r) => ({
    ...r,
    embedding: deserializeEmbedding(r.embedding),
  }));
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
  const rows = db.prepare("SELECT * FROM vectors").all();
  const sims = rows
    .map((r) => ({ ...r, embedding: deserializeEmbedding(r.embedding) }))
    .map((r) => ({
      id: r.id,
      source: r.source,
      subject: r.subject,
      chunk_id: r.chunk_id,
      text: r.text,
      score: cosineSim(queryEmbedding, r.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  return sims;
}

export default {
  upsertVector,
  upsertVectors,
  getAllVectors,
  getTopKByEmbedding,
  DB_PATH,
};
