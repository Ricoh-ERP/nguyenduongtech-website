#!/usr/bin/env node
/**
 * Migration Script 162: Seed Dental Crowns Detailed Comparison Matrix (CMS-Driven)
 *
 * Seeds the detailed comparison rows from the fallback data into the PostgreSQL database.
 */

"use strict";
const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    content.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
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

// Load env from strapi-cms directory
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

const COMPARISON_ROWS = [
  {
    feature: "Aesthetics",
    zirconia: "Very good",
    emax: "Excellent",
    pfm: "Good"
  },
  {
    feature: "Strength (MPa)",
    zirconia: "900 – 1,200",
    emax: "360 – 400",
    pfm: "400 – 600"
  },
  {
    feature: "Best position",
    zirconia: "Posterior",
    emax: "Anterior / premolar",
    pfm: "Any"
  },
  {
    feature: "Metal-free",
    zirconia: "✓",
    emax: "✓",
    pfm: "✗"
  },
  {
    feature: "Lifespan",
    zirconia: "15 – 20+ yrs",
    emax: "10 – 15 yrs",
    pfm: "10 – 15 yrs"
  },
  {
    feature: "Bruxism suitability",
    zirconia: "✓✓",
    emax: "✗",
    pfm: "✓"
  },
  {
    feature: "Estimated cost",
    zirconia: "●●●●",
    emax: "●●●●",
    pfm: "●●●"
  }
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 162: Seed Dental Crowns Detailed Comparison Matrix");
  console.log("=".repeat(70));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    // Get the decision guide entries
    const guidesRes = await client.query("SELECT id FROM components_dental_crowns_decision_guides");
    if (guidesRes.rows.length === 0) {
      console.log("[WARN] No decision guides found in components_dental_crowns_decision_guides table!");
      await client.query("ROLLBACK");
      process.exit(0);
    }

    console.log(`Found ${guidesRes.rows.length} decision guide entries.`);

    for (const guide of guidesRes.rows) {
      const guideId = guide.id;

      // Clear existing comparison rows and links
      const oldRowsRes = await client.query(
        "SELECT cmp_id FROM components_dental_crowns_decision_guides_cmps WHERE entity_id = $1 AND field = 'comparison_rows'",
        [guideId]
      );
      const oldRowIds = oldRowsRes.rows.map(r => r.cmp_id);

      if (oldRowIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_crowns_decision_guides_cmps WHERE entity_id = $1 AND field = 'comparison_rows'",
          [guideId]
        );
        await client.query(
          "DELETE FROM components_dental_crowns_comparison_rows WHERE id = ANY($1)",
          [oldRowIds]
        );
      }

      // Seed new detailed comparison rows
      for (let i = 0; i < COMPARISON_ROWS.length; i++) {
        const row = COMPARISON_ROWS[i];
        const { rows } = await client.query(
          `INSERT INTO components_dental_crowns_comparison_rows (feature, zirconia, emax, pfm)
           VALUES ($1, $2, $3, $4) RETURNING id`,
          [row.feature, row.zirconia, row.emax, row.pfm]
        );
        const rowId = rows[0].id;

        await client.query(
          `INSERT INTO components_dental_crowns_decision_guides_cmps (entity_id, cmp_id, component_type, field, "order")
           VALUES ($1, $2, 'dental-crowns.comparison-row', 'comparison_rows', $3)`,
          [guideId, rowId, i + 1]
        );
      }
      console.log(`  [OK] Seeded ${COMPARISON_ROWS.length} comparison rows for decision guide ID: ${guideId}`);
    }

    await client.query("COMMIT");
    console.log("\n[OK] Migration completed successfully!");

  } catch (e) {
    console.error("\n[ERROR] Migration failed. Rolling back:", e.message);
    await client.query("ROLLBACK");
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] DB connection closed.");
  }
}

run();
