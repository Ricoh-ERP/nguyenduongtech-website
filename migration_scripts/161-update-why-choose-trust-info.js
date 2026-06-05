#!/usr/bin/env node
/**
 * Migration Script 161: Update Why Choose Us Trust Info field in Database
 *
 * This script connects to the PostgreSQL database and populates the newly
 * defined `trust_info` field for components_dental_crowns_why_chooses.
 *
 * Run:
 *   node migration_scripts/161-update-why-choose-trust-info.js
 */

"use strict";
const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    content.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?[\s]*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
        else if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
        if (!process.env[key]) process.env[key] = value.trim();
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
  ssl: false,
};

async function run() {
  const client = new Client(DB_CONFIG);
  try {
    await client.connect();
    console.log("[OK] Connected to database.");

    // Check if column exists, if not, wait for Strapi to auto-migrate or create it.
    const checkColRes = await client.query(`
      SELECT column_name FROM information_schema.columns 
      WHERE table_name = 'components_dental_crowns_why_chooses' AND column_name = 'trust_info';
    `);

    if (checkColRes.rows.length === 0) {
      console.log("[INFO] Column 'trust_info' does not exist yet. Creating it manually...");
      await client.query(`
        ALTER TABLE components_dental_crowns_why_chooses ADD COLUMN IF NOT EXISTS trust_info VARCHAR(255);
      `);
      console.log("[OK] Column 'trust_info' added to components_dental_crowns_why_chooses.");
    }

    const updateRes = await client.query(`
      UPDATE components_dental_crowns_why_chooses
      SET trust_info = 'Trusted by local and international patients seeking high-quality dental care.'
      WHERE trust_info IS NULL OR trust_info = '';
    `);

    console.log(`[SUCCESS] Updated ${updateRes.rowCount} rows in components_dental_crowns_why_chooses table!`);
  } catch (err) {
    console.error("[ERROR] Migration failed:", err.message);
  } finally {
    await client.end();
  }
}

run();
