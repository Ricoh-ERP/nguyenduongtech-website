#!/usr/bin/env node

/**
 * Migration Script 132: Update Icons to Media Upload
 * 
 * Drops the old string-based 'icon' columns from the component tables in the
 * PostgreSQL database. This allows Strapi to properly handle the field as a
 * media relation (polymorphic morph relation) without any database type conflicts.
 * 
 * Run:
 *   node migration_scripts/132-update-icons-to-media.js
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

const TABLES = [
  "components_dental_braces_brace_type_items",
  "components_dental_crowns_why_choose_items",
  "components_dental_crowns_care_tip_items",
  "components_dental_crowns_lifespan_factors",
  "components_dental_implants_why_us_items",
  "components_dental_implants_benefit_items",
  "components_dental_veneers_cost_factor_items",
  "components_dental_veneers_pillar_items",
  "components_general_dentistry_why_us_items",
  "components_general_dentistry_service_items",
  "components_general_dentistry_importance_items"
];

async function run() {
  const client = new Client(DB_CONFIG);

  console.log("=".repeat(70));
  console.log("MIGRATION 132: Drop old string-based icon columns");
  console.log("=".repeat(70));
  console.log(`Database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    for (const tbl of TABLES) {
      console.log(`Checking table: ${tbl}...`);
      
      const checkCol = await client.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = $1 AND column_name = 'icon';
      `, [tbl]);

      if (checkCol.rows.length > 0) {
        console.log(`  Dropping 'icon' column from ${tbl}...`);
        await client.query(`
          ALTER TABLE ${tbl} DROP COLUMN icon;
        `);
        console.log(`  [OK] Dropped column 'icon' successfully.`);
      } else {
        console.log(`  [SKIP] 'icon' column does not exist in ${tbl}.`);
      }
      console.log();
    }

    console.log("=".repeat(70));
    console.log("MIGRATION 132 COMPLETED SUCCESSFULLY");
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
