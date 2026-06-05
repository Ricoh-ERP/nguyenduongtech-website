#!/usr/bin/env node
/**
 * Migration Script 156: Remove Services Overview Service Cards
 *
 * 1. Cleans the services_overview_cmps junction table of 'services-overview.service-cards'.
 * 2. Drops the orphaned component tables:
 *    - components_services_overview_service_cards_cmps
 *    - components_services_overview_service_cards
 *    - components_services_overview_service_items
 * 3. Deletes the physical schema JSON files from disk:
 *    - strapi-cms/src/components/services-overview/service-cards.json
 *    - strapi-cms/src/components/services-overview/service-item.json
 *
 * Run:
 *   node migration_scripts/156-remove-services-overview-service-cards.js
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

async function run() {
  console.log("=======================================================================");
  console.log("MIGRATION 156: Remove Services Overview Service Cards Component");
  console.log("=======================================================================");
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  // 1. Delete schema files from disk
  const filesToDelete = [
    path.join(__dirname, "../strapi-cms/src/components/services-overview/service-cards.json"),
    path.join(__dirname, "../strapi-cms/src/components/services-overview/service-item.json")
  ];

  for (const f of filesToDelete) {
    if (fs.existsSync(f)) {
      try {
        fs.unlinkSync(f);
        console.log(`[OK] Deleted schema file: ${path.basename(f)}`);
      } catch (err) {
        console.warn(`[WARN] Failed to delete schema file: ${f}`, err.message);
      }
    } else {
      console.log(`[INFO] Schema file already deleted: ${path.basename(f)}`);
    }
  }

  // 2. Clean Database
  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("\n[OK] Connected to PostgreSQL");

  try {
    await client.query("BEGIN");

    // Clean junction links
    console.log("Cleaning layout links...");
    const cleanLinks = await client.query(
      `DELETE FROM services_overview_cmps WHERE component_type = 'services-overview.service-cards'`
    );
    console.log(`  [OK] Removed ${cleanLinks.rowCount} layout links from services_overview_cmps`);

    // Drop orphaned component tables
    console.log("Dropping components tables...");
    await client.query("DROP TABLE IF EXISTS components_services_overview_service_cards_cmps CASCADE");
    console.log("  [OK] Dropped table components_services_overview_service_cards_cmps");
    
    await client.query("DROP TABLE IF EXISTS components_services_overview_service_cards CASCADE");
    console.log("  [OK] Dropped table components_services_overview_service_cards");
    
    await client.query("DROP TABLE IF EXISTS components_services_overview_service_items CASCADE");
    console.log("  [OK] Dropped table components_services_overview_service_items");

    await client.query("COMMIT");
    console.log("\n[OK] Database transaction committed successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("\n[ERROR] Database migration failed. Transaction rolled back:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run().catch(err => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
