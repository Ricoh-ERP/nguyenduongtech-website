#!/usr/bin/env node
/**
 * Migration Script 165: Update Dental Crowns Decision Guide Content (CMS-Driven)
 *
 * Injects the detailed clinical text and clinical recommendations comparison rows
 * from dental-crown.md into the components_dental_crowns_decision_guides table.
 *
 * Run:
 *   node migration_scripts/165-update-crowns-decision-guide-content.js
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

const DECISION_GUIDE_DATA = {
  h2: "Crown vs Veneer vs Implant: Which Is Right for You?",
  subtitle: "The choice between a crown, a veneer, and an implant depends on the structural condition of the existing tooth, the nature of the clinical problem, and long-term treatment goals.",
  crown_title: "Crown (Cap)",
  crown_description: "Indicated when a tooth is structurally compromised — by deep decay, fracture, prior root canal, or large existing restoration — but the root is sound and the periodontal (gum and bone) support is adequate. As noted by the Cleveland Clinic, the defining distinction from a veneer is that a crown encloses the entire tooth, providing circumferential protection and mechanical reinforcement, whereas a veneer covers only the labial (front) surface for cosmetic improvement. (Source: Cleveland Clinic, \"Veneers vs Crowns\")",
  veneer_title: "Veneer",
  veneer_description: "Appropriate when the tooth is structurally sound but has cosmetic imperfections — discolouration unresponsive to whitening, mild chips, or minor shape irregularities. Because only a thin layer of enamel (0.3–0.7 mm) is removed, the procedure is significantly less invasive than crown preparation. Veneers are not suitable for teeth that are heavily filled, cracked, or have undergone root canal treatment.",
  implant_title: "Implant",
  implant_description: "Recommended when a tooth is non-restorable — meaning the remaining structure is insufficient to support a crown, or the tooth has already been extracted. An implant replaces both the root and the crown, preserving jawbone volume that would otherwise resorb following extraction. It does not involve alteration of adjacent teeth, unlike a traditional three-unit bridge. The decision between preserving a tooth with a crown versus extracting and placing an implant requires careful clinical and radiographic assessment."
};

const CLINICAL_ROWS = [
  {
    situation: "Tooth present, structurally sound, cosmetic issue only",
    recommendation: "Veneer",
    crown_type: "Veneer"
  },
  {
    situation: "Tooth present, structurally compromised",
    recommendation: "Crown",
    crown_type: "Crown"
  },
  {
    situation: "Tooth present, heavily damaged / non-restorable",
    recommendation: "Extraction + Implant",
    crown_type: "Extraction + Implant"
  },
  {
    situation: "Tooth missing",
    recommendation: "Implant (preferred) or Bridge",
    crown_type: "Implant (preferred) or Bridge"
  }
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 165: Update Dental Crowns Decision Guide Content (CMS-Driven)");
  console.log("=".repeat(70));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    // Get all decision guide entries
    const guidesRes = await client.query("SELECT id FROM components_dental_crowns_decision_guides");
    console.log(`Found ${guidesRes.rows.length} decision guide entries in database.`);

    if (guidesRes.rows.length === 0) {
      console.log("[WARN] No decision guide records found to update!");
      await client.query("COMMIT");
      return;
    }

    // Detect if column is 'h2' or 'h_2'
    const colCheck = await client.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'components_dental_crowns_decision_guides' 
        AND column_name IN ('h2', 'h_2')
    `);
    const h2ColumnName = colCheck.rows.length > 0 ? colCheck.rows[0].column_name : 'h2';
    console.log(`Detected title column name: ${h2ColumnName}`);

    // 1. Update text content for each decision guide
    for (const guide of guidesRes.rows) {
      const guideId = guide.id;
      
      console.log(`\nUpdating decision guide ID: ${guideId}...`);
      await client.query(
        `UPDATE components_dental_crowns_decision_guides
         SET 
           ${h2ColumnName} = $1,
           subtitle = $2,
           crown_title = $3,
           crown_description = $4,
           veneer_title = $5,
           veneer_description = $6,
           implant_title = $7,
           implant_description = $8
         WHERE id = $9`,
        [
          DECISION_GUIDE_DATA.h2,
          DECISION_GUIDE_DATA.subtitle,
          DECISION_GUIDE_DATA.crown_title,
          DECISION_GUIDE_DATA.crown_description,
          DECISION_GUIDE_DATA.veneer_title,
          DECISION_GUIDE_DATA.veneer_description,
          DECISION_GUIDE_DATA.implant_title,
          DECISION_GUIDE_DATA.implant_description,
          guideId
        ]
      );
      console.log(`  [OK] Updated text fields.`);

      // 2. Clear old clinical rows links and rows
      const oldRowsRes = await client.query(
        "SELECT cmp_id FROM components_dental_crowns_decision_guides_cmps WHERE entity_id = $1 AND field = 'rows'",
        [guideId]
      );
      const oldRowIds = oldRowsRes.rows.map(r => r.cmp_id);

      if (oldRowIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_crowns_decision_guides_cmps WHERE entity_id = $1 AND field = 'rows'",
          [guideId]
        );
        await client.query(
          "DELETE FROM components_dental_crowns_decision_rows WHERE id = ANY($1)",
          [oldRowIds]
        );
        console.log(`  [OK] Cleared ${oldRowIds.length} old clinical recommendation rows.`);
      }

      // 3. Seed new clinical recommendation rows
      for (let i = 0; i < CLINICAL_ROWS.length; i++) {
        const row = CLINICAL_ROWS[i];
        const { rows } = await client.query(
          `INSERT INTO components_dental_crowns_decision_rows (situation, recommendation, crown_type)
           VALUES ($1, $2, $3) RETURNING id`,
          [row.situation, row.recommendation, row.crown_type]
        );
        const rowId = rows[0].id;

        await client.query(
          `INSERT INTO components_dental_crowns_decision_guides_cmps (entity_id, cmp_id, component_type, field, "order")
           VALUES ($1, $2, 'dental-crowns.decision-row', 'rows', $3)`,
          [guideId, rowId, i + 1]
        );
      }
      console.log(`  [OK] Seeded ${CLINICAL_ROWS.length} clinical recommendation rows.`);
    }

    await client.query("COMMIT");
    console.log("\n[SUCCESS] Migration 165 executed successfully! 🎉");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("\n[FATAL ERROR] Migration failed:", err.message);
  } finally {
    await client.end();
  }
}

run();
