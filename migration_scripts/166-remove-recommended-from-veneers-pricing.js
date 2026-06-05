#!/usr/bin/env node
/**
 * Migration Script 166: Remove recommended column from veneers pricing rows
 *
 * Purpose: Drops the "recommended" column from the components_dental_veneers_pricing_rows table
 *          as it is no longer needed or defined in the Strapi component schema.
 *
 * Run:
 *   node migration_scripts/166-remove-recommended-from-veneers-pricing.js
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
  console.log("======================================================================");
  console.log("MIGRATION 166: Remove recommended column from veneers pricing rows");
  console.log("======================================================================");
  console.log("Target database:", `${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("[OK] Connected to PostgreSQL");

  await client.query("BEGIN");

  try {
    // 1. Check if components_dental_veneers_pricing_rows table exists
    const checkTable = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
        AND table_name = 'components_dental_veneers_pricing_rows'
    `);

    if (checkTable.rows.length === 0) {
      console.log("⚠️ Table 'components_dental_veneers_pricing_rows' does not exist in database. Skipping.");
      await client.query("ROLLBACK");
      return;
    }

    // 2. Check if recommended column exists
    const checkColumn = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'components_dental_veneers_pricing_rows' 
        AND column_name = 'recommended'
    `);

    if (checkColumn.rows.length === 0) {
      console.log("ℹ️ Column 'recommended' does not exist in components_dental_veneers_pricing_rows. Skipping.");
      await client.query("ROLLBACK");
      return;
    }

    // 3. Drop the column
    console.log("🔄 Dropping column 'recommended' from table components_dental_veneers_pricing_rows...");
    await client.query(`
      ALTER TABLE components_dental_veneers_pricing_rows
      DROP COLUMN IF EXISTS recommended
    `);

    await client.query("COMMIT");
    console.log("[OK] Column 'recommended' successfully dropped and transaction committed!");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("[ERROR] Migration failed. Rolling back transaction:", error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
