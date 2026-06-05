#!/usr/bin/env node
/**
 * 022-fix-document-ids.js
 *
 * Fixes the 5 service page rows so Strapi v5 can find them in the Admin UI.
 *
 * Root cause: Strapi v5 expects document_id to be a 24-character lowercase hex
 * string (like MongoDB ObjectID format). Custom slugs like "dental-veneers-page-001"
 * are not recognized by Strapi's internal document registry — the entries exist in
 * the DB but never appear in the Admin UI.
 *
 * Fix: Update all 5 parent rows to use proper 24-char hex document_ids and ensure
 * published_at is set (so they show as Published, not Draft).
 */

"use strict";
const { Client } = require("pg");
const crypto = require("crypto");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

/** Generate a Strapi v5 compatible 24-char hex document_id */
function genDocId() {
  return crypto.randomBytes(12).toString("hex"); // 12 bytes = 24 hex chars
}

const now = new Date().toISOString();

// Deterministic IDs so re-runs are idempotent
// We use a fixed seed based on the service name so the same ID is always generated
function deterministicDocId(seed) {
  return crypto.createHash("sha256").update(seed).digest("hex").slice(0, 24);
}

const SERVICE_DOC_IDS = {
  dental_veneers_pages: deterministicDocId("dental-veneers-v1"),
  dental_braces_pages: deterministicDocId("dental-braces-v1"),
  general_dentistry_pages: deterministicDocId("general-dentistry-v1"),
  dental_implants_pages: deterministicDocId("dental-implants-v1"),
  dental_crowns_pages: deterministicDocId("dental-crowns-v1"),
};

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to PostgreSQL");

  await c.query("BEGIN");
  try {
    for (const [table, docId] of Object.entries(SERVICE_DOC_IDS)) {
      // Update document_id to proper 24-char hex
      // Also ensure published_at is set (makes it visible in Admin as Published)
      const res = await c.query(
        `UPDATE ${table} 
         SET document_id = $1, published_at = $2, updated_at = $2
         WHERE id = (SELECT id FROM ${table} ORDER BY id LIMIT 1)
         RETURNING id, document_id, published_at`,
        [docId, now],
      );

      if (res.rowCount === 0) {
        console.warn(`[WARN] No row found in ${table} — skipping`);
      } else {
        const row = res.rows[0];
        console.log(
          `[OK] ${table}: id=${row.id} doc_id=${row.document_id} published=${!!row.published_at}`,
        );
      }
    }

    await c.query("COMMIT");
    console.log("\n[DONE] All document_ids fixed ✅");
    console.log("\nNew document IDs:");
    for (const [table, docId] of Object.entries(SERVICE_DOC_IDS)) {
      console.log(`  ${table.padEnd(28)} → ${docId}`);
    }
    console.log(
      "\n⚠️  Restart Strapi (Ctrl+C then npm run develop) to flush its internal document cache.",
    );
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}

run();
