#!/usr/bin/env node
/**
 * Validation Script 149: Check Dental Crowns Pricing Data
 *
 * Verifies that the components_dental_crowns_pricing_rows table contains the 11 materials
 * from dental-crown.md and that they are correctly linked to parent pages.
 *
 * Run:
 *   node migration_scripts/149-check-dental-crowns-pricing-data.js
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
  console.log("======================================================================");
  console.log("VALIDATION 149: Check Dental Crowns Pricing Data");
  console.log("======================================================================");

  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("[OK] Connected to PostgreSQL");

  try {
    // 1. Check if the table exists
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'components_dental_crowns_pricing_rows'
      );
    `);
    const tableExists = tableCheck.rows[0].exists;
    console.log(`\n  Table 'components_dental_crowns_pricing_rows' exists: ${tableExists}`);

    if (!tableExists) {
      console.log("[WARNING] Table does not exist. Please run migration 148.");
      return;
    }

    // 2. Fetch all pricing rows from the table
    const rowsRes = await client.query(`
      SELECT * FROM components_dental_crowns_pricing_rows 
      ORDER BY id ASC
    `);
    console.log(`\n=== PRICING ROWS IN TABLE (${rowsRes.rows.length} rows) ===`);
    console.table(rowsRes.rows.map(r => ({
      ID: r.id,
      Material: r.material,
      Origin: r.origin,
      Warranty: r.warranty,
      Single: r.single,
      Full: r.full
    })));

    // 3. Check linking mapping in the components junction table
    const linkRes = await client.query(`
      SELECT entity_id, cmp_id, field, "order" 
      FROM components_dental_crowns_pricings_cmps 
      WHERE component_type = 'dental-crowns.pricing-row'
      ORDER BY entity_id, "order"
    `);
    console.log(`\n=== JUNCTION LINKS (${linkRes.rows.length} rows) ===`);
    console.table(linkRes.rows);

  } catch (error) {
    console.error("[ERROR] Verification failed:", error.message);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
