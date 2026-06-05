#!/usr/bin/env node
/**
 * Migration Script 151: Update Service Pages Metadata Fields
 *
 * Updates all service page single-types:
 *  - Copys metadata titles/descriptions into metadata_title and metadata_description.
 *  - Nulls the deprecated title/description columns to clean up old database schema fields.
 *
 * Run:
 *   node migration_scripts/151-update-metadata-fields.js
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

const METADATA_SEED = [
  {
    table: "dental_bleaching_pages",
    title: "Dental Bleaching: Professional Teeth Whitening That Lasts",
    description: "Discover clinically proven dental bleaching options — in-office, at-home, and combination treatments. Evidence-based care for lasting, brighter results."
  },
  {
    table: "dental_veneers_pages",
    title: "Dental Veneers Cost in Vietnam for International Patients",
    description: "Explore dental veneer cost in Vietnam, compare veneers vs crowns, meet our certified dentists, and see real patient results for natural-looking smiles."
  },
  {
    table: "dental_crowns_pages",
    title: "Dental Crowns in Ho Chi Minh City: Types, Costs & Procedures",
    description: "Need a dental crown in Ho Chi Minh City? Compare zirconia, e.max and porcelain crowns — costs and procedure explained. Book at SG International Dental."
  },
  {
    table: "dental_implants_pages",
    title: "Trusted dental implant clinic in Ho Chi Minh City",
    description: "Restore your smile and chewing function with advanced dental implants at Saigon International Dental Clinic. High-quality care for lasting results."
  },
  {
    table: "dental_braces_pages",
    title: "Dental Braces in Ho Chi Minh City | SG International Dental",
    description: "Looking for dental braces in Ho Chi Minh City? SG International Dental offers metal, ceramic braces and clear aligners. International-standard care."
  },
  {
    table: "general_dentistry_pages",
    title: "General Dentistry Services | SG International Dental",
    description: "Comprehensive general dentistry at SG International Dental Clinic cleanings, fillings, root canals, extractions & more. Trusted by thousands."
  }
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(75));
  console.log("MIGRATION 151: Update Service Pages Metadata (Seeding & Cleanup)");
  console.log("=".repeat(75));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    for (const seed of METADATA_SEED) {
      console.log(`Processing table: ${seed.table}`);

      // Check if table exists
      const tableCheck = await client.query(
        `SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' AND table_name = $1
        )`,
        [seed.table]
      );

      if (!tableCheck.rows[0].exists) {
        console.log(`  [WARN] Table ${seed.table} does not exist. Skipping.`);
        continue;
      }

      // Check columns in the table
      const columnCheck = await client.query(
        `SELECT column_name FROM information_schema.columns 
         WHERE table_schema = 'public' AND table_name = $1`,
        [seed.table]
      );
      const cols = columnCheck.rows.map(r => r.column_name);

      const updates = [];
      const vals = [];
      let pIdx = 1;

      if (cols.includes("metadata_title")) {
        updates.push(`"metadata_title" = $${pIdx++}`);
        vals.push(seed.title);
      }
      if (cols.includes("metadata_description")) {
        updates.push(`"metadata_description" = $${pIdx++}`);
        vals.push(seed.description);
      }
      if (cols.includes("title")) {
        updates.push(`"title" = NULL`);
      }
      if (cols.includes("description")) {
        updates.push(`"description" = NULL`);
      }

      if (updates.length > 0) {
        const query = `UPDATE "${seed.table}" SET ${updates.join(", ")}`;
        await client.query(query, vals);
        console.log(`  [OK] Updated columns in ${seed.table}.`);
      } else {
        console.log(`  [INFO] No columns to update in ${seed.table}.`);
      }
    }

    await client.query("COMMIT");
    console.log("\n[OK] Transaction committed successfully!");

  } catch (err) {
    console.error("\n[ERROR] Migration failed. Rolling back transaction:", err.message);
    await client.query("ROLLBACK");
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
