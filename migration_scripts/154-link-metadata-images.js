#!/usr/bin/env node
/**
 * Migration Script 154: Link Metadata Images for Service Pages
 *
 * Scans each of the 6 service pages, finds an uploaded image (prioritizing the Hero section image),
 * and creates a polymorphic relationship record for 'metadata_image' under the single-type page entity.
 *
 * Run:
 *   node migration_scripts/154-link-metadata-images.js
 */

"use strict";
const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    content.split("\n").forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        } else if (value.startsWith("'") && value.endsWith("'")) {
          value = value.slice(1, -1);
        }
        process.env[key] = value.trim();
      }
    });
  }
}

// Load env from strapi-cms directory
const envPath = path.join(__dirname, "../strapi-cms/.env");
loadEnv(envPath);

const DB_CONFIG = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false
};

const SERVICE_PAGES = [
  {
    table: "dental_implants_pages",
    cmpsTable: "dental_implants_pages_cmps",
    relatedType: "api::dental-implants.dental-implants",
    name: "Dental Implants"
  },
  {
    table: "dental_braces_pages",
    cmpsTable: "dental_braces_pages_cmps",
    relatedType: "api::dental-braces.dental-braces",
    name: "Dental Braces"
  },
  {
    table: "dental_bleachings",
    cmpsTable: "dental_bleachings_cmps",
    relatedType: "api::dental-bleaching.dental-bleaching",
    name: "Teeth Whitening"
  },
  {
    table: "dental_veneers_pages",
    cmpsTable: "dental_veneers_pages_cmps",
    relatedType: "api::dental-veneers.dental-veneers",
    name: "Dental Veneers"
  },
  {
    table: "dental_crowns_pages",
    cmpsTable: "dental_crowns_pages_cmps",
    relatedType: "api::dental-crowns.dental-crowns",
    name: "Dental Crowns"
  },
  {
    table: "general_dentistry_pages",
    cmpsTable: "general_dentistry_pages_cmps",
    relatedType: "api::general-dentistry.general-dentistry",
    name: "General Dentistry"
  }
];

async function run() {
  console.log("=======================================================================");
  console.log("MIGRATION 154: Link Metadata Images for Service Pages");
  console.log("=======================================================================");
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("[OK] Connected to PostgreSQL\n");

  try {
    await client.query("BEGIN");

    // Determine the actual polymorph relationship table name
    let relationsTable = "files_related_morphs";
    const checkTable = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_name = 'files_related_mph'
      ) AS exists_mph
    `);
    if (checkTable.rows[0].exists_mph) {
      relationsTable = "files_related_mph";
    }
    console.log(`[INFO] Using media relationship table: ${relationsTable}\n`);

    for (const service of SERVICE_PAGES) {
      console.log(`Processing service: ${service.name}...`);

      // 1. Get the page record IDs (locale = 'en')
      const pagesRes = await client.query(
        `SELECT id FROM ${service.table} WHERE locale = 'en'`
      );

      if (pagesRes.rows.length === 0) {
        console.log(`  [WARN] No English page found in ${service.table}. Skipping...`);
        continue;
      }

      for (const page of pagesRes.rows) {
        const pageId = page.id;

        // 2. Find any image file linked to components on this page (prioritize hero image)
        const fileRes = await client.query(
          `SELECT m.file_id FROM ${relationsTable} m
           JOIN ${service.cmpsTable} l ON l.cmp_id = m.related_id
           WHERE l.entity_id = $1 
           ORDER BY CASE WHEN l.component_type LIKE '%hero%' THEN 0 ELSE 1 END, m.id ASC
           LIMIT 1`,
          [pageId]
        );

        if (fileRes.rows.length === 0) {
          console.log(`  [WARN] No uploaded images found in components for page ID ${pageId}. Skipping...`);
          continue;
        }

        const fileId = fileRes.rows[0].file_id;
        console.log(`  -> Found source image file_id: ${fileId} for page ID: ${pageId}`);

        // 3. Link this file_id as the 'metadata_image' for the page entity itself
        // First check if it already exists
        const relationCheck = await client.query(
          `SELECT id FROM ${relationsTable} 
           WHERE related_id = $1 AND related_type = $2 AND field = 'metadata_image'`,
          [pageId, service.relatedType]
        );

        if (relationCheck.rows.length > 0) {
          // Update the existing relation
          await client.query(
            `UPDATE ${relationsTable} 
             SET file_id = $1 
             WHERE related_id = $2 AND related_type = $3 AND field = 'metadata_image'`,
            [fileId, pageId, service.relatedType]
          );
          console.log(`  [OK] Updated metadata_image relationship to file_id: ${fileId}`);
        } else {
          // Insert a new relation
          await client.query(
            `INSERT INTO ${relationsTable} (file_id, related_id, related_type, field, "order")
             VALUES ($1, $2, $3, 'metadata_image', 1)`,
            [fileId, pageId, service.relatedType]
          );
          console.log(`  [OK] Created metadata_image relationship to file_id: ${fileId}`);
        }
      }
    }

    await client.query("COMMIT");
    console.log("\n[OK] Transaction committed successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("\n[ERROR] Migration failed. Transaction rolled back:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run().catch(err => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
