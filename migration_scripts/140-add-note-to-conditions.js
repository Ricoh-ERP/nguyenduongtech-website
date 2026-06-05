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

const noteText = "Not correcting an abnormal bite can result in further oral health problems over time. Early intervention produces better outcomes in growing patients, though healthy teeth can be orthodontically treated at any age — adult orthodontics is equally effective.";

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to database");
  
  try {
    // 1. Add the column if it doesn't exist
    await c.query(`
      ALTER TABLE components_dental_braces_conditions 
      ADD COLUMN IF NOT EXISTS note TEXT;
    `);
    console.log("[OK] Column 'note' added or already exists.");

    // 2. Update the note text for all rows
    const { rowCount } = await c.query(`
      UPDATE components_dental_braces_conditions
      SET note = $1;
    `, [noteText]);

    console.log(`[OK] Updated ${rowCount} conditions component rows with note text.`);
  } catch (err) {
    console.error("Migration error:", err);
  } finally {
    await c.end();
  }
}

run();
