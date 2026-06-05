#!/usr/bin/env node
/**
 * Migration Script 153: Update Overview Fields for Services Overview Listing
 *
 * Adds columns overview_title and overview_description to the 6 service page tables if they don't exist,
 * and populates them with their default seeded overview texts.
 *
 * Run:
 *   node migration_scripts/153-update-overview-fields.js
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

const SEED_DATA = [
  {
    table: "dental_implants_pages",
    title: "Dental Implants",
    desc: "Permanent tooth replacement with titanium implants — restoring function, aesthetics, and confidence for life."
  },
  {
    table: "dental_braces_pages",
    title: "Dental Braces",
    desc: "Metal, ceramic, and clear aligners — precisely aligned smiles with the right system for your lifestyle."
  },
  {
    table: "dental_bleachings",
    title: "Teeth Whitening",
    desc: "Clinically proven bleaching — in-office Zoom, at-home trays, or combination therapy for lasting brightness."
  },
  {
    table: "dental_veneers_pages",
    title: "Dental Veneers",
    desc: "Ultra-thin porcelain laminates bonded to natural teeth — flawless smile transformation in 24 hours."
  },
  {
    table: "dental_crowns_pages",
    title: "Dental Crowns",
    desc: "Zirconia, Emax, and Lava Plus crowns — clinical-grade protection with premium natural aesthetics."
  },
  {
    table: "general_dentistry_pages",
    title: "General Dentistry",
    desc: "Comprehensive exams, professional cleaning, fillings, and preventive care — your oral health foundation."
  }
];

async function run() {
  console.log("=======================================================================");
  console.log("MIGRATION 153: Update Overview Fields for Service Pages");
  console.log("=======================================================================");
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("[OK] Connected to PostgreSQL\n");

  try {
    await client.query("BEGIN");

    for (const item of SEED_DATA) {
      console.log(`Processing table: ${item.table}...`);

      // Check if table exists
      const tableCheck = await client.query(
        "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = $1)",
        [item.table]
      );
      if (!tableCheck.rows[0].exists) {
        console.log(`  [WARN] Table ${item.table} does not exist. Skipping...`);
        continue;
      }

      // Add columns if they do not exist
      await client.query(`ALTER TABLE ${item.table} ADD COLUMN IF NOT EXISTS overview_title VARCHAR(255)`);
      await client.query(`ALTER TABLE ${item.table} ADD COLUMN IF NOT EXISTS overview_description TEXT`);
      console.log(`  -> Columns checked/created.`);

      // Update overview_title and overview_description where null or blank
      const updateResult = await client.query(
        `UPDATE ${item.table} 
         SET overview_title = COALESCE(overview_title, $1), 
             overview_description = COALESCE(overview_description, $2)
         WHERE overview_title IS NULL OR overview_title = '' OR overview_description IS NULL OR overview_description = ''`,
        [item.title, item.desc]
      );
      console.log(`  -> Seeded/Updated ${updateResult.rowCount} rows.`);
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
