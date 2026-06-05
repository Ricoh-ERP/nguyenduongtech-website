#!/usr/bin/env node
/**
 * 023-fix-publish-status.js
 *
 * ROOT CAUSE:
 * Strapi v5 Draft & Publish system stores BOTH a "draft" row AND a "published" row
 * in the same table, sharing the same document_id. If they share components,
 * updating the draft will corrupt/delete the published page components or vice-versa.
 *
 * FIX STRATEGY:
 * 1. Ensure both Draft and Published rows exist for each service page.
 * 2. Verify that they do NOT share component IDs.
 * 3. If they share component IDs (or if Draft row was just created), duplicate all components
 *    recursively from the Published row to the Draft row so they are fully isolated.
 */

"use strict";
const { Client } = require("pg");
const { cloneServicePageDraft } = require("./draft-cloner");
const crypto = require("crypto");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const PAGES = [
  {
    table: "dental_veneers_pages",
    cmps: "dental_veneers_pages_cmps",
    doc_id: "57594b26ab00209cd0fb9c7d",
    title: "Dental Veneers",
    desc: "Dental Veneers service page",
  },
  {
    table: "dental_braces_pages",
    cmps: "dental_braces_pages_cmps",
    doc_id: "3af65ebaccfc7aa5172856e9",
    title: "Dental Braces",
    desc: "Dental Braces service page",
  },
  {
    table: "general_dentistry_pages",
    cmps: "general_dentistry_pages_cmps",
    doc_id: "25a9e64905ddbd5a037d8f03",
    title: "General Dentistry",
    desc: "General Dentistry service page",
  },
  {
    table: "dental_implants_pages",
    cmps: "dental_implants_pages_cmps",
    doc_id: "441196d182ada7ad7a90f26f",
    title: "Dental Implants",
    desc: "Dental Implants service page",
  },
  {
    table: "dental_crowns_pages",
    cmps: "dental_crowns_pages_cmps",
    doc_id: "cd550a43799f7ec14794b953",
    title: "Dental Crowns",
    desc: "Dental Crowns service page",
  },
  {
    table: "dental_bleachings",
    cmps: "dental_bleachings_cmps",
    doc_id: crypto
      .createHash("sha256")
      .update("dental-bleaching-v1")
      .digest("hex")
      .slice(0, 24),
    title: "Dental Bleaching",
    desc: "Dental Bleaching service page",
  },
];

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to database.\n");

  await c.query("BEGIN");
  try {
    for (const page of PAGES) {
      const { table, cmps, doc_id, title, desc } = page;

      // Get current rows
      const existing = await c.query(
        `SELECT id, document_id, published_at FROM "${table}" WHERE document_id = $1 ORDER BY id`,
        [doc_id],
      );

      console.log(`\n== Checking ${table} ==`);
      existing.rows.forEach((r) => {
        console.log(
          `  Row id=${r.id} status=${r.published_at ? "PUBLISHED" : "DRAFT"}`,
        );
      });

      const publishedRow = existing.rows.find((r) => r.published_at !== null);
      const draftRow = existing.rows.find((r) => r.published_at === null);

      if (!publishedRow && !draftRow) {
        console.log(`  [WARN] No rows found for ${table} — skipping`);
        continue;
      }

      // If only published row exists, create companion draft row
      if (publishedRow && !draftRow) {
        const now = new Date().toISOString();
        const insertDraft = await c.query(
          `INSERT INTO "${table}" (document_id, locale, title, description, created_at, updated_at, published_at)
           VALUES ($1, 'en', $2, $3, $4, $4, NULL)
           RETURNING id`,
          [doc_id, title, desc, now],
        );
        const newDraftId = insertDraft.rows[0].id;
        console.log(`  [OK] Created new companion DRAFT row id=${newDraftId}`);

        // Recursively clone components from published to draft
        await cloneServicePageDraft(c, publishedRow.id, newDraftId, cmps);
      }
      // If only draft row exists, create published version
      else if (draftRow && !publishedRow) {
        const now = new Date().toISOString();
        const insertPub = await c.query(
          `INSERT INTO "${table}" (document_id, locale, title, description, created_at, updated_at, published_at)
           VALUES ($1, 'en', $2, $3, $4, $4, $4)
           RETURNING id`,
          [doc_id, title, desc, now],
        );
        const newPubId = insertPub.rows[0].id;
        console.log(
          `  [OK] Created new companion PUBLISHED row id=${newPubId}`,
        );

        // Recursively clone components from draft to published
        await cloneServicePageDraft(c, draftRow.id, newPubId, cmps);
      }
      // If both exist, verify they do not share any component IDs
      else if (publishedRow && draftRow) {
        const sharedCmpsRes = await c.query(
          `SELECT cmp_id FROM "${cmps}" WHERE entity_id = $1
           INTERSECT
           SELECT cmp_id FROM "${cmps}" WHERE entity_id = $2`,
          [publishedRow.id, draftRow.id],
        );

        if (sharedCmpsRes.rows.length > 0) {
          console.log(
            `  [WARN] Found ${sharedCmpsRes.rows.length} shared component links between published (id: ${publishedRow.id}) and draft (id: ${draftRow.id}). Fixing...`,
          );

          // Delete current links on draft row (the cloneServicePageDraft will create fresh cloned ones)
          await c.query(`DELETE FROM "${cmps}" WHERE entity_id = $1`, [
            draftRow.id,
          ]);

          // Recursively clone components from published to draft
          await cloneServicePageDraft(c, publishedRow.id, draftRow.id, cmps);
        } else {
          console.log(
            `  [OK] Draft and Published rows are fully isolated (no shared components).`,
          );
        }
      }
    }

    await c.query("COMMIT");
    console.log("\n[DONE] Publish status verification and fix complete. ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}

run();
