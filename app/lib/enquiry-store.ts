import { createHash, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { validateEnquiry } from "./enquiry";

let database: DatabaseSync | undefined;

function connect() {
  if (database) return database;
  const dbPath = resolve(/*turbopackIgnore: true*/ process.env.ENQUIRY_DB_PATH || ".data/enquiries.sqlite");
  const publicPath = resolve("public");
  if (dbPath === publicPath || dbPath.startsWith(publicPath + sep)) throw new Error("Database must be private");
  mkdirSync(dirname(dbPath), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, created_at INTEGER NOT NULL,
      payload TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS enquiries_lookup ON enquiries(fingerprint, created_at);
    CREATE TABLE IF NOT EXISTS rate_limits (
      bucket TEXT NOT NULL, window INTEGER NOT NULL, count INTEGER NOT NULL,
      PRIMARY KEY(bucket, window)
    );
  `);
  database = db;
  return db;
}

const digest = (value: string) => createHash("sha256").update(value).digest("hex");

export function takeRequest(identity: string) {
  const db = connect();
  const window = Math.floor(Date.now() / 600_000);
  db.prepare("DELETE FROM rate_limits WHERE window < ?").run(window - 1);
  const row = db.prepare(`
    INSERT INTO rate_limits VALUES (?, ?, 1)
    ON CONFLICT(bucket, window) DO UPDATE SET count = count + 1
    RETURNING count
  `).get(digest(identity), window);
  return Number(row?.count) <= 12;
}

export function saveEnquiry(values: ReturnType<typeof validateEnquiry>["values"]) {
  const db = connect();
  const now = Date.now();
  const payload = JSON.stringify(values);
  const fingerprint = digest(JSON.stringify({ ...values, phone: values.phone.replace(/[ ().-]/g, "") }));
  const id = randomUUID();
  const result = db.prepare(`
    INSERT INTO enquiries VALUES (?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `);
  db.exec("BEGIN IMMEDIATE");
  try {
    const existing = db.prepare("SELECT id FROM enquiries WHERE fingerprint = ? AND created_at > ?").get(fingerprint, now - 86_400_000);
    if (!existing) result.run(id, fingerprint, now, payload);
    db.exec("COMMIT");
    return { id: existing ? String(existing.id) : id, duplicate: Boolean(existing) };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export async function notify(id: string) {
  const { RESEND_API_KEY, ENQUIRY_EMAIL_FROM, ENQUIRY_EMAIL_TO } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_EMAIL_FROM || !ENQUIRY_EMAIL_TO) return;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": id },
      body: JSON.stringify({ from: ENQUIRY_EMAIL_FROM, to: [ENQUIRY_EMAIL_TO], subject: "New Kings Walker business enquiry", text: `A new enquiry was stored. Reference: ${id}. Review it in the private enquiry database.` }),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) console.error("Enquiry notification provider rejected delivery.");
  } catch {
    console.error("Enquiry notification could not be delivered.");
  }
}
