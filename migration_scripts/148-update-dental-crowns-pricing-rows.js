#!/usr/bin/env node
/**
 * Migration Script 148: Seed Dental Crowns Detailed Pricing Rows
 *
 * Populates components_dental_crowns_pricing_rows with the 11 materials
 * from dental-crown.md and links them to the pricing components.
 *
 * Run:
 *   node migration_scripts/148-update-dental-crowns-pricing-rows.js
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

const PRICING_ROWS = [
  {
    material: "Zirconia",
    origin: "Germany / USA",
    warranty: "10 Years",
    single: "$121",
    full: "$1,936",
  },
  {
    material: "Nobilcam",
    origin: "USA",
    warranty: "10 Years",
    single: "$139",
    full: "$2,224",
  },
  {
    material: "DD Bio",
    origin: "Germany",
    warranty: "10 Years",
    single: "$151",
    full: "$2,416",
  },
  {
    material: "Cercon",
    origin: "Germany",
    warranty: "10 Years",
    single: "$169",
    full: "$2,704",
  },
  {
    material: "Cercon HT",
    origin: "Germany",
    warranty: "15 Years",
    single: "$189",
    full: "$3,024",
  },
  {
    material: "Ceramill / Lava",
    origin: "Germany / USA",
    warranty: "15 Years",
    single: "$201",
    full: "$3,216",
  },
  {
    material: "Emax",
    origin: "Liechtenstein",
    warranty: "15 Years",
    single: "$239",
    full: "$3,824",
  },
  {
    material: "Lava Plus",
    origin: "USA (3M)",
    warranty: "15 Years",
    single: "$261",
    full: "$4,176",
  },
  {
    material: "Lava Esthetic",
    origin: "USA (3M)",
    warranty: "15 Years",
    single: "$299",
    full: "$4,784",
  },
  {
    material: "Oro WM",
    origin: "Premium Europe",
    warranty: "Lifetime",
    single: "$369",
    full: "$5,904",
  },
  {
    material: "Oro Bleach",
    origin: "Premium Europe",
    warranty: "Lifetime",
    single: "$421",
    full: "$6,736",
  },
];

async function run() {
  console.log("======================================================================");
  console.log("MIGRATION 148: Seed Dental Crowns Detailed Pricing Rows");
  console.log("======================================================================");
  console.log("Target database:", `${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  const client = new Client(DB_CONFIG);
  await client.connect();
  console.log("[OK] Connected to PostgreSQL");

  await client.query("BEGIN");

  try {
    // 1. Ensure components_dental_crowns_pricing_rows table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_pricing_rows" (
        "id" SERIAL PRIMARY KEY,
        "material" VARCHAR(255),
        "origin" VARCHAR(255),
        "warranty" VARCHAR(255),
        "single" VARCHAR(255),
        "full" VARCHAR(255)
      )
    `);
    console.log("  Table 'components_dental_crowns_pricing_rows' verified/created.");

    // 2. Fetch all dental crown pricing components
    const pricingRes = await client.query("SELECT id FROM components_dental_crowns_pricings");
    const pricingIds = pricingRes.rows.map(r => r.id);
    console.log(`  Found ${pricingIds.length} dental crown pricing components in database.`);

    for (const pricingId of pricingIds) {
      console.log(`  Processing pricing component ID: ${pricingId}`);

      // Delete old pricing rows links for this component
      await client.query(
        `DELETE FROM components_dental_crowns_pricings_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.pricing-row' AND field = 'pricing_rows'`,
        [pricingId]
      );

      // Insert new rows and link them
      let ord = 1;
      for (const rowData of PRICING_ROWS) {
        const insRes = await client.query(
          `INSERT INTO components_dental_crowns_pricing_rows (material, origin, warranty, single, "full") 
           VALUES ($1, $2, $3, $4, $5) RETURNING id`,
          [rowData.material, rowData.origin, rowData.warranty, rowData.single, rowData.full]
        );
        const rowId = insRes.rows[0].id;

        await client.query(
          `INSERT INTO components_dental_crowns_pricings_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-crowns.pricing-row', 'pricing_rows', $3)`,
          [pricingId, rowId, ord++]
        );
      }
      console.log(`    Successfully inserted and linked ${PRICING_ROWS.length} pricing rows.`);
    }

    await client.query("COMMIT");
    console.log("\n[OK] Transaction committed successfully!");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("\n[ERROR] Migration failed. Rolling back transaction:", error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
