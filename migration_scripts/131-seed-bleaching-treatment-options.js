#!/usr/bin/env node

/**
 * Migration Script 131: Seed Dental Bleaching Treatment Options and Comparison Rows
 * 
 * Re-creates and seeds the options and comparison table arrays for all entries in
 * 'components_dental_bleaching_treatment_options_sections'.
 * Keeps 'icon' column empty (null) since we updated the schema to single media upload.
 * 
 * Run:
 *   node migration_scripts/131-seed-bleaching-treatment-options.js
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

const OPTIONS = [
  {
    title: "In-Office Bleaching",
    best_for: "Patients seeking immediate results before an event, or those with significant intrinsic discoloration requiring professional-strength agents.",
    time: "Up to 30 mins (power bleaching) or 1–3 sessions",
    concentration: "18–40% hydrogen peroxide",
    summary: "In-office bleaching delivers the fastest visible results and is performed entirely under clinical supervision. In-office whitening treatment may involve application of a peroxide-containing gel, used with or without a light intended to accelerate and enhance the bleaching process, known as a light-activated system. Another in-office procedure known as \"power bleaching\" uses concentrated solutions of hydrogen peroxide in water, which may be applied for up to 30 minutes.",
    summary_detail: "Clinical evidence supports the effectiveness of this approach across concentration levels. A randomized double-blind controlled trial published in 2024 (ClinicalTrials.gov registration NCT06700434) evaluated in-office tooth-bleaching procedures using 18%, 25%, and 40% hydrogen peroxide in 54 participants, measuring tooth color with a VITA Easy Shade V spectrophotometer at baseline, after each session, and at a 6-month follow-up. The findings confirm that clinically significant color change is achievable across all three concentration levels, with lower concentrations offering reduced sensitivity.",
    accent_color: "sky"
  },
  {
    title: "At-Home Bleaching with Custom Trays",
    best_for: "Patients who prefer gradual whitening, are managing mild to moderate intrinsic staining, or who want a maintenance protocol.",
    time: "2-10 hours daily, 6-28 days",
    concentration: "10–38% carbamide peroxide",
    summary: "Dentist-supervised at-home bleaching uses custom-fabricated trays to deliver professional-grade bleaching gel precisely and safely. Peroxide concentration in at-home systems typically ranges from 10% to 38% carbamide peroxide, and treatment times are dictated primarily by the concentration used. A systematic review found daily treatment times ranging from 2 to 10 hours for periods of 6 to 28 days.",
    summary_detail: "Custom trays are critical to this method's safety profile: they minimize gingival contact with the gel, reducing the risk of soft-tissue irritation. Over-the-counter tray products lack this precision fit, which is a clinically relevant difference.",
    accent_color: "indigo"
  },
  {
    title: "Combination Therapy",
    best_for: "Patients with significant discoloration or who prioritize long-term stability.",
    time: "In-office session + at-home maintenance",
    concentration: "Combined protocol",
    summary: "For patients with significant discoloration or who prioritize long-term stability, a combination approach — beginning with in-office bleaching and maintaining results with a custom home-tray kit — is supported by clinical evidence. A comparative study found that an OTC bleaching technique took 16 days to achieve the whitening level of a seven-day at-home tray system and a one-day in-office procedure. Combination therapy maximizes both immediate impact and result longevity.",
    summary_detail: "",
    accent_color: "violet"
  },
  {
    title: "Non-Vital (Internal) Bleaching",
    best_for: "Individual teeth discolored following root canal treatment.",
    time: "Separate clinical evaluation",
    concentration: "Carbamide peroxide, hydrogen peroxide, or sodium perborate",
    summary: "For individual teeth discolored following root canal treatment, intracoronal bleaching addresses discoloration from within. Whitening of non-vital discolored teeth may be performed through intracoronal bleaching, a procedure that uses carbamide peroxide, hydrogen peroxide, or sodium perborate to provide adequate internal bleaching. In rare instances, non-vital tooth bleaching has been associated with reports of external cervical resorption, but the overall incidence of this adverse effect is not considered common. This option requires separate clinical evaluation.",
    summary_detail: "",
    accent_color: "emerald"
  }
];

const COMPARISON_ROWS = [
  {
    method: "In-Office",
    agent: "H₂O₂ 18–40%",
    time: "1–2 sessions, 20–60 min each",
    timeline: "Immediate",
    sensitivity: "Mild–Moderate"
  },
  {
    method: "At-Home (Custom Trays)",
    agent: "CP 10–22% / H₂O₂ up to 38%",
    time: "2–10 hrs/day × 6–28 days",
    timeline: "2 – 4 weeks",
    sensitivity: "Mild, transient"
  },
  {
    method: "Combination",
    agent: "Both",
    time: "Varies",
    timeline: "1–4 weeks",
    sensitivity: "Mild"
  },
  {
    method: "Internal (Non-Vital)",
    agent: "CP / H₂O₂ / Sodium Perborate",
    time: "Multiple clinical visits",
    timeline: "2 – 6 weeks",
    sensitivity: "Minimal"
  },
  {
    method: "OTC Strips/Gels",
    agent: "H₂O₂ / CP (low concentration)",
    time: "As directed on label",
    timeline: "4 – 6+ weeks",
    sensitivity: "Mild"
  }
];

async function run() {
  const client = new Client(DB_CONFIG);

  console.log("=".repeat(70));
  console.log("MIGRATION 131: Seed Bleaching Treatment Options");
  console.log("=".repeat(70));
  console.log(`Database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    // Fetch all treatment options sections
    const sectionsRes = await client.query(
      `SELECT * FROM components_dental_bleaching_treatment_options_sections;`
    );
    console.log(`Found ${sectionsRes.rows.length} sections to seed.\n`);

    for (const section of sectionsRes.rows) {
      const secId = section.id;
      console.log(`Processing Section ID: ${secId} ("${section.title}")...`);

      // 1. Get existing relations from junction table
      const relationsRes = await client.query(
        `SELECT cmp_id, component_type 
         FROM components_dental_bleaching_treatment_options26999_cmps 
         WHERE entity_id = $1;`,
        [secId]
      );

      const optionIds = relationsRes.rows
        .filter(r => r.component_type === 'dental-bleaching.treatment-option')
        .map(r => r.cmp_id);

      const comparisonRowIds = relationsRes.rows
        .filter(r => r.component_type === 'dental-bleaching.treatment-comparison-row')
        .map(r => r.cmp_id);

      // 2. Delete junction relations
      await client.query(
        `DELETE FROM components_dental_bleaching_treatment_options26999_cmps WHERE entity_id = $1;`,
        [secId]
      );
      console.log(`  Deleted existing junction entries for section ${secId}.`);

      // 3. Delete old child components
      if (optionIds.length > 0) {
        await client.query(
          `DELETE FROM components_dental_bleaching_treatment_options WHERE id = ANY($1::int[]);`,
          [optionIds]
        );
        console.log(`  Deleted ${optionIds.length} old options from components_dental_bleaching_treatment_options.`);
      }

      if (comparisonRowIds.length > 0) {
        await client.query(
          `DELETE FROM components_dental_bleaching_treatment_comparison_rows WHERE id = ANY($1::int[]);`,
          [comparisonRowIds]
        );
        console.log(`  Deleted ${comparisonRowIds.length} old comparison rows from components_dental_bleaching_treatment_comparison_rows.`);
      }

      // Check if 'icon' column exists in components_dental_bleaching_treatment_options table
      const iconColCheck = await client.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = 'components_dental_bleaching_treatment_options' 
        AND column_name = 'icon';
      `);
      const hasIconCol = iconColCheck.rows.length > 0;

      // 4. Insert new options
      console.log(`  Inserting ${OPTIONS.length} new options...`);
      let orderIdx = 1;
      for (const opt of OPTIONS) {
        let optId;
        if (hasIconCol) {
          const insertRes = await client.query(
            `INSERT INTO components_dental_bleaching_treatment_options 
             (title, best_for, time, concentration, summary, summary_detail, accent_color, icon) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, NULL) RETURNING id;`,
            [opt.title, opt.best_for, opt.time, opt.concentration, opt.summary, opt.summary_detail, opt.accent_color]
          );
          optId = insertRes.rows[0].id;
        } else {
          const insertRes = await client.query(
            `INSERT INTO components_dental_bleaching_treatment_options 
             (title, best_for, time, concentration, summary, summary_detail, accent_color) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id;`,
            [opt.title, opt.best_for, opt.time, opt.concentration, opt.summary, opt.summary_detail, opt.accent_color]
          );
          optId = insertRes.rows[0].id;
        }

        // Insert into junction table
        await client.query(
          `INSERT INTO components_dental_bleaching_treatment_options26999_cmps 
           (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-bleaching.treatment-option', 'options', $3);`,
          [secId, optId, orderIdx++]
        );
      }

      // 5. Insert new comparison rows
      console.log(`  Inserting ${COMPARISON_ROWS.length} new comparison rows...`);
      orderIdx = 1;
      for (const row of COMPARISON_ROWS) {
        const insertRes = await client.query(
          `INSERT INTO components_dental_bleaching_treatment_comparison_rows 
           (method, agent, time, timeline, sensitivity) 
           VALUES ($1, $2, $3, $4, $5) RETURNING id;`,
          [row.method, row.agent, row.time, row.timeline, row.sensitivity]
        );
        const rowId = insertRes.rows[0].id;

        // Insert into junction table
        await client.query(
          `INSERT INTO components_dental_bleaching_treatment_options26999_cmps 
           (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-bleaching.treatment-comparison-row', 'comparison_table', $3);`,
          [secId, rowId, orderIdx++]
        );
      }

      console.log(`[OK] Successfully seeded Section ID ${secId}.\n`);
    }

    console.log("=".repeat(70));
    console.log("MIGRATION 131 COMPLETED SUCCESSFULLY");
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
