#!/usr/bin/env node

/**
 * Migration Script 130: Update dental-veneers columns in Database
 * 
 * Changes:
 *  1. Rename 'intro' to 'subtitle' in 'components_dental_veneers_pros_cons'
 *  2. Rename 'highlight' to 'subtitle' in 'components_dental_veneers_processes'
 *
 * Run:
 *   node migration_scripts/130-update-veneers-fields.js
 */

const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

// Load and parse env variables from strapi-cms/.env
const envPath = path.join(__dirname, "../strapi-cms/.env");
const envConfig = {};

if (fs.existsSync(envPath)) {
  console.log(`[INFO] Reading environment from: ${envPath}`);
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
      const parts = trimmed.split("=");
      const key = parts[0].trim();
      const val = parts.slice(1).join("=").trim().replace(/^['"]|['"]$/g, "");
      envConfig[key] = val;
    }
  });
} else {
  console.log(`[WARN] .env file not found at ${envPath}, using fallback credentials.`);
}

const DB_CONFIG = {
  host: envConfig.DATABASE_HOST || "194.127.192.146",
  port: parseInt(envConfig.DATABASE_PORT || "5432"),
  database: envConfig.DATABASE_NAME || "dental_cms_strapi",
  user: envConfig.DATABASE_USERNAME || "postgres",
  password: envConfig.DATABASE_PASSWORD || "killallwogs123132",
};

async function run() {
  const client = new Client(DB_CONFIG);

  console.log("=".repeat(70));
  console.log("MIGRATION 130: Update dental-veneers fields");
  console.log("=".repeat(70));
  console.log(
    `\nDatabase: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`,
  );

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    // 1. Rename 'intro' -> 'subtitle' on 'components_dental_veneers_pros_cons'
    const prosConsTable = "components_dental_veneers_pros_cons";
    console.log(`Checking table: ${prosConsTable}...`);
    const checkIntro = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = '${prosConsTable}'
      AND column_name = 'intro';
    `);

    if (checkIntro.rows.length > 0) {
      console.log(`  Renaming 'intro' to 'subtitle' in ${prosConsTable}...`);
      await client.query(`
        ALTER TABLE ${prosConsTable} 
        RENAME COLUMN intro TO subtitle;
      `);
      console.log(`  [OK] Renamed 'intro' to 'subtitle'`);
    } else {
      console.log(`  [SKIP] 'intro' column does not exist in ${prosConsTable}`);
    }
    console.log();

    // 2. Rename 'highlight' -> 'subtitle' on 'components_dental_veneers_processes'
    const processTable = "components_dental_veneers_processes";
    console.log(`Checking table: ${processTable}...`);
    const checkHighlight = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = '${processTable}'
      AND column_name = 'highlight';
    `);

    if (checkHighlight.rows.length > 0) {
      console.log(`  Renaming 'highlight' to 'subtitle' in ${processTable}...`);
      await client.query(`
        ALTER TABLE ${processTable} 
        RENAME COLUMN highlight TO subtitle;
      `);
      console.log(`  [OK] Renamed 'highlight' to 'subtitle'`);
    } else {
      console.log(`  [SKIP] 'highlight' column does not exist in ${processTable}`);
    }
    console.log();

    console.log("=".repeat(70));
    console.log("MIGRATION 130 COMPLETED SUCCESSFULLY");
    console.log("=".repeat(70));

  } catch (err) {
    console.error("\n[ERROR]", err.message);
    if (err.stack) console.error(err.stack);
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
