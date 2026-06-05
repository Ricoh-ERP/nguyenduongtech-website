#!/usr/bin/env node
/**
 * Migration Script 159: Update Dental Crowns Comparison and Care (CMS-Driven)
 *
 * Updates:
 *  1. Alters components_dental_crowns_decision_guides to add treatments & comparison fields.
 *  2. Creates components_dental_crowns_comparison_rows table.
 *  3. Creates components_dental_crowns_decision_guides_cmps link table.
 *  4. Creates components_dental_crowns_cares_cmps link table.
 *  5. Seeds/updates the comparison rows for Zirconia vs Emax vs PFM.
 *  6. Seeds/updates the daily habits and things to avoid care tips.
 *
 * Run:
 *   node migration_scripts/159-update-crowns-comparison-and-care.js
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
    feature: "Aesthetic Realism",
    zirconia: "High (Natural looking)",
    emax: "Excellent (Translucent)",
    pfm: "Moderate (Metal edge may show)"
  },
  {
    feature: "Structural Strength",
    zirconia: "Maximum (1200+ MPa)",
    emax: "High (400 MPa)",
    pfm: "High (Substructure strength)"
  },
  {
    feature: "Ideal Application",
    zirconia: "Molars & posterior bridges",
    emax: "Front teeth & premolars",
    pfm: "Molars & long-span bridges"
  },
  {
    feature: "Average Lifespan",
    zirconia: "15 - 20+ Years",
    emax: "10 - 15 Years",
    pfm: "10 - 15 Years"
  }
];

const DAILY_HABITS = [
  {
    title: "Daily cleaning",
    desc: "Brush at least twice daily with a soft-bristled toothbrush and non-abrasive fluoride toothpaste, paying close attention to the margin where the crown meets the gumline."
  },
  {
    title: "Flossing",
    desc: "Do not pull floss vertically from between crowned teeth, as this can catch on margins and dislodge the crown. Always release one end and pull the floss out horizontally."
  },
  {
    title: "Interdental brushes or water flossers",
    desc: "For patients with bridges or adjacent implants, interdental brushes or an oral irrigator (water flosser) can clean areas that floss reaches with difficulty."
  },
  {
    title: "Night guard for bruxers",
    desc: "Patients diagnosed with bruxism should wear a custom-fabricated occlusal splint to distribute nocturnal grinding forces and protect both the crown and the opposing natural teeth."
  },
  {
    title: "Professional maintenance",
    desc: "Schedule a check-up every six months. Your dentist will assess the crown margin, probe gingival health, and polish surfaces to remove stain. Routine professional cleaning also prevents the subgingival bacterial accumulation that compromises the crown's long-term stability."
  }
];

const THINGS_TO_AVOID = [
  {
    title: "Avoid excessive force",
    desc: "Dental crowns, including zirconia, can fracture under extreme lateral forces such as those produced by habitual ice-chewing, nail-biting, or opening packaging with teeth. These habits should be discontinued."
  },
  {
    title: "Hard biting habits",
    desc: "Do not use crowned teeth to bite very hard objects or apply extreme lateral force that exceeds normal occlusal loading."
  },
  {
    title: "Sensitivity post-cementation",
    desc: "Mild temperature sensitivity is normal for 1–4 weeks after crown placement, particularly if the tooth has a vital (living) pulp. If sensitivity persists beyond four weeks or is accompanied by spontaneous pain, contact your dentist — this may indicate inflammation of the pulp requiring review."
  }
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 159: Update Dental Crowns Comparison and Care (CMS-Driven)");
  console.log("=".repeat(70));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    // ─── 1. Alter components_dental_crowns_decision_guides ───
    console.log("Altering components_dental_crowns_decision_guides table...");
    await client.query(`
      ALTER TABLE components_dental_crowns_decision_guides
      ADD COLUMN IF NOT EXISTS crown_title VARCHAR(255),
      ADD COLUMN IF NOT EXISTS crown_description TEXT,
      ADD COLUMN IF NOT EXISTS veneer_title VARCHAR(255),
      ADD COLUMN IF NOT EXISTS veneer_description TEXT,
      ADD COLUMN IF NOT EXISTS implant_title VARCHAR(255),
      ADD COLUMN IF NOT EXISTS implant_description TEXT,
      ADD COLUMN IF NOT EXISTS comparison_title VARCHAR(255),
      ADD COLUMN IF NOT EXISTS comparison_footnote TEXT
    `);
    console.log("  -> Altered parent table successfully.");

    // Update existing decision guide components with standard clinical data
    await client.query(`
      UPDATE components_dental_crowns_decision_guides
      SET 
        crown_title = COALESCE(crown_title, 'Dental Crown'),
        crown_description = COALESCE(crown_description, 'Fully caps a severely damaged, decayed, or root-canal treated tooth to restore functionality and strength.'),
        veneer_title = COALESCE(veneer_title, 'Porcelain Veneer'),
        veneer_description = COALESCE(veneer_description, 'A thin ceramic shell bonded to the front surface of a tooth, ideal for cosmetic chips, gaps, or staining.'),
        implant_title = COALESCE(implant_title, 'Dental Implant'),
        implant_description = COALESCE(implant_description, 'An artificial tooth root placed in the jawbone to replace a completely missing tooth from root to crown.'),
        comparison_title = COALESCE(comparison_title, 'Detailed Treatment Comparison'),
        comparison_footnote = COALESCE(comparison_footnote, 'Prices and outcomes vary based on individual cases. Consult our dental specialists for advice.')
    `);
    console.log("  -> Seeded treatments content & comparison title/footnote.");

    // ─── 2. Create crown comparison tables ───
    console.log("Ensuring comparison table structures exist...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS components_dental_crowns_comparison_rows (
        id SERIAL PRIMARY KEY,
        feature VARCHAR(255) NOT NULL,
        zirconia TEXT,
        emax TEXT,
        pfm TEXT
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS components_dental_crowns_decision_guides_cmps (
        id SERIAL PRIMARY KEY,
        entity_id INTEGER NOT NULL,
        cmp_id INTEGER NOT NULL,
        component_type VARCHAR(255) NOT NULL,
        field VARCHAR(255) NOT NULL,
        "order" DOUBLE PRECISION NOT NULL
      )
    `);
    console.log("  -> Checked/created comparison rows & cmps link tables.");

    // ─── 3. Create care tip tables ───
    console.log("Ensuring care tip table structures exist...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS components_dental_crowns_cares_cmps (
        id SERIAL PRIMARY KEY,
        entity_id INTEGER NOT NULL,
        cmp_id INTEGER NOT NULL,
        component_type VARCHAR(255) NOT NULL,
        field VARCHAR(255) NOT NULL,
        "order" DOUBLE PRECISION NOT NULL
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS components_dental_crowns_care_tip_items (
        id SERIAL PRIMARY KEY,
        icon_id INTEGER,
        title VARCHAR(255) NOT NULL,
        desc TEXT
      )
    `);
    console.log("  -> Checked/created care tip & link tables.");

    // ─── 4. Re-seed Comparison Rows for Decision Guides ───
    const guidesRes = await client.query("SELECT id FROM components_dental_crowns_decision_guides");
    console.log(`\nRe-seeding comparison rows for ${guidesRes.rows.length} decision guide entries...`);
    
    for (const guide of guidesRes.rows) {
      const guideId = guide.id;
      
      // Clear old comparison rows links for this decision guide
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

      // Seed new comparison rows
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
      console.log(`  [OK] Seeded 4 comparison rows for decision guide ID: ${guideId}`);
    }

    // ─── 5. Re-seed Care Guide tips for Cares ───
    const caresRes = await client.query("SELECT id FROM components_dental_crowns_cares");
    console.log(`\nRe-seeding care tips for ${caresRes.rows.length} care guide entries...`);
    
    for (const care of caresRes.rows) {
      const careId = care.id;

      // Clear old care tips links
      const oldTipsRes = await client.query(
        "SELECT cmp_id FROM components_dental_crowns_cares_cmps WHERE entity_id = $1",
        [careId]
      );
      const oldTipIds = oldTipsRes.rows.map(r => r.cmp_id);

      if (oldTipIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_crowns_cares_cmps WHERE entity_id = $1",
          [careId]
        );
        await client.query(
          "DELETE FROM components_dental_crowns_care_tip_items WHERE id = ANY($1)",
          [oldTipIds]
        );
      }

      // Seed Daily Habits
      for (let i = 0; i < DAILY_HABITS.length; i++) {
        const tip = DAILY_HABITS[i];
        const { rows } = await client.query(
          `INSERT INTO components_dental_crowns_care_tip_items (title, desc)
           VALUES ($1, $2) RETURNING id`,
          [tip.title, tip.desc]
        );
        const tipId = rows[0].id;

        await client.query(
          `INSERT INTO components_dental_crowns_cares_cmps (entity_id, cmp_id, component_type, field, "order")
           VALUES ($1, $2, 'dental-crowns.care-tip-item', 'daily_habits', $3)`,
          [careId, tipId, i + 1]
        );
      }

      // Seed Things to Avoid
      for (let i = 0; i < THINGS_TO_AVOID.length; i++) {
        const tip = THINGS_TO_AVOID[i];
        const { rows } = await client.query(
          `INSERT INTO components_dental_crowns_care_tip_items (title, desc)
           VALUES ($1, $2) RETURNING id`,
          [tip.title, tip.desc]
        );
        const tipId = rows[0].id;

        await client.query(
          `INSERT INTO components_dental_crowns_cares_cmps (entity_id, cmp_id, component_type, field, "order")
           VALUES ($1, $2, 'dental-crowns.care-tip-item', 'things_to_avoid', $3)`,
          [careId, tipId, i + 1]
        );
      }

      console.log(`  [OK] Seeded 5 habits & 3 avoids for care ID: ${careId}`);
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
