#!/usr/bin/env node
"use strict";
const { Client } = require("pg");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const snippetText = "Dental braces treatment in Ho Chi Minh City typically takes 12 to 24 months. Metal and ceramic braces average 18–24 months; clear aligners average 12–18 months for mild-to-moderate cases. Your orthodontist will provide a personalised timeline after a clinical evaluation.";
const noteText = "Sources: Cleveland Clinic; American Association of Orthodontists; MouthHealthy.org — ADA";

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to database");
  
  try {
    // 1. Add snippet column if it doesn't exist
    await c.query(`
      ALTER TABLE components_dental_braces_durations 
      ADD COLUMN IF NOT EXISTS snippet TEXT;
    `);
    console.log("[OK] Column 'snippet' added or already exists.");

    // 2. Add note column if it doesn't exist
    await c.query(`
      ALTER TABLE components_dental_braces_durations 
      ADD COLUMN IF NOT EXISTS note TEXT;
    `);
    console.log("[OK] Column 'note' added or already exists.");

    // 3. Update all rows with the original data
    const { rowCount } = await c.query(`
      UPDATE components_dental_braces_durations
      SET snippet = $1, note = $2;
    `, [snippetText, noteText]);

    console.log(`[OK] Updated ${rowCount} duration component rows with snippet and note.`);
  } catch (err) {
    console.error("Migration error:", err);
  } finally {
    await c.end();
  }
}

run();
