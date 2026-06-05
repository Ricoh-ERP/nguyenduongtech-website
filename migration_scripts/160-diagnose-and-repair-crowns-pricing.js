#!/usr/bin/env node
/**
 * Migration Script 160: Diagnose & Repair Dental Crowns Pricing Section
 *
 * Problem: The Pricing table rows are empty in the frontend despite the
 *          payment methods section (Cash, Bank Cards) showing correctly.
 *
 * Root causes investigated:
 *   1. `r.crownPricing = []` override in crown-types case of queries.ts (FIXED in code)
 *   2. Missing pricing_rows data in `components_dental_crowns_pricing_rows`
 *   3. Missing junction links in `components_dental_crowns_pricings_cmps`
 *   4. dental-crowns page not published
 *
 * This script:
 *   - Verifies publish status of the dental-crowns page
 *   - Checks the pricing component and its pricing_rows
 *   - Re-seeds pricing rows if missing
 *
 * Run:
 *   node migration_scripts/160-diagnose-and-repair-crowns-pricing.js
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

// Full 11-material pricing data from dental-crown.md
const PRICING_ROWS = [
  { material: "Zirconia",       origin: "Germany / USA",   warranty: "10 Years",  single: "$121", full: "$1,936" },
  { material: "Nobilcam",       origin: "USA",             warranty: "10 Years",  single: "$139", full: "$2,224" },
  { material: "DD Bio",         origin: "Germany",         warranty: "10 Years",  single: "$151", full: "$2,416" },
  { material: "Cercon",         origin: "Germany",         warranty: "10 Years",  single: "$169", full: "$2,704" },
  { material: "Cercon HT",      origin: "Germany",         warranty: "15 Years",  single: "$189", full: "$3,024" },
  { material: "Ceramill / Lava",origin: "Germany / USA",   warranty: "15 Years",  single: "$201", full: "$3,216" },
  { material: "Emax",           origin: "Liechtenstein",   warranty: "15 Years",  single: "$239", full: "$3,824" },
  { material: "Lava Plus",      origin: "USA (3M)",        warranty: "15 Years",  single: "$261", full: "$4,176" },
  { material: "Lava Esthetic",  origin: "USA (3M)",        warranty: "15 Years",  single: "$299", full: "$4,784" },
  { material: "Oro WM",         origin: "Premium Europe",  warranty: "Lifetime",  single: "$369", full: "$5,904" },
  { material: "Oro Bleach",     origin: "Premium Europe",  warranty: "Lifetime",  single: "$421", full: "$6,736" },
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 160: Diagnose & Repair Dental Crowns Pricing");
  console.log("=".repeat(70));
  console.log(`Target: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    // ─── STEP 1: Check publish status ───────────────────────────────────────
    console.log("STEP 1: Check dental-crowns page publish status");
    const pageRes = await client.query(
      `SELECT id, document_id, title, published_at
       FROM dental_crowns_pages
       ORDER BY id ASC`
    );
    if (pageRes.rows.length === 0) {
      console.log("  [ERROR] No rows found in dental_crowns_pages table!");
    } else {
      pageRes.rows.forEach((r) => {
        const pub = r.published_at ? `✓ Published at ${r.published_at}` : "✗ DRAFT (not published)";
        console.log(`  ID: ${r.id} | title: ${r.title} | ${pub}`);
      });
    }

    // ─── STEP 2: Check pricing components exist ──────────────────────────────
    console.log("\nSTEP 2: Check pricing components");
    const pricingCompsRes = await client.query(
      `SELECT id, title, description FROM components_dental_crowns_pricings ORDER BY id`
    );
    console.log(`  Found ${pricingCompsRes.rows.length} pricing component(s):`);
    pricingCompsRes.rows.forEach((r) => {
      console.log(`    ID: ${r.id} | title: ${r.title || "(no title)"}`);
    });

    if (pricingCompsRes.rows.length === 0) {
      console.log("  [WARNING] No pricing components found — the pricing section may not be in the CMS layout.");
      return;
    }

    // ─── STEP 3: Check pricing_rows linked to each pricing component ─────────
    console.log("\nSTEP 3: Check pricing_rows junction links");
    for (const pricingComp of pricingCompsRes.rows) {
      const linksRes = await client.query(
        `SELECT cl.entity_id, cl.cmp_id, cl.field, cl.order,
                pr.material, pr.origin, pr.warranty, pr.single, pr.full
         FROM components_dental_crowns_pricings_cmps cl
         LEFT JOIN components_dental_crowns_pricing_rows pr ON pr.id = cl.cmp_id
         WHERE cl.entity_id = $1 AND cl.field = 'pricing_rows'
         ORDER BY cl.order`,
        [pricingComp.id]
      );
      console.log(`  Pricing component ID ${pricingComp.id}: ${linksRes.rows.length} pricing row(s) linked`);
      if (linksRes.rows.length > 0) {
        console.table(
          linksRes.rows.map((r) => ({
            Order: r.order,
            CmpID: r.cmp_id,
            Material: r.material,
            Origin: r.origin,
            Single: r.single,
            Full: r.full,
          }))
        );
      }
    }

    // ─── STEP 4: Repair — re-seed pricing rows if missing ───────────────────
    const needsRepair = [];
    for (const pricingComp of pricingCompsRes.rows) {
      const count = await client.query(
        `SELECT COUNT(*) FROM components_dental_crowns_pricings_cmps
         WHERE entity_id = $1 AND field = 'pricing_rows'`,
        [pricingComp.id]
      );
      if (parseInt(count.rows[0].count) === 0) {
        needsRepair.push(pricingComp.id);
      }
    }

    if (needsRepair.length === 0) {
      console.log("\n[OK] All pricing components have linked rows. No repair needed.");
      console.log("    If pricing still doesn't show, the issue was likely the queries.ts code bug");
      console.log("    (r.crownPricing = [] in the crown-types case). That has been fixed in the code.");
      console.log("    Restart the Next.js dev server to pick up the fix.\n");
    } else {
      console.log(`\n[REPAIR] ${needsRepair.length} pricing component(s) have no pricing_rows. Re-seeding...`);
      await client.query("BEGIN");

      // Ensure table exists
      await client.query(`
        CREATE TABLE IF NOT EXISTS "components_dental_crowns_pricing_rows" (
          "id" SERIAL PRIMARY KEY,
          "material" VARCHAR(255),
          "origin"   VARCHAR(255),
          "warranty" VARCHAR(255),
          "single"   VARCHAR(255),
          "full"     VARCHAR(255)
        )
      `);

      for (const pricingId of needsRepair) {
        let ord = 1;
        for (const row of PRICING_ROWS) {
          const ins = await client.query(
            `INSERT INTO components_dental_crowns_pricing_rows
               (material, origin, warranty, single, "full")
             VALUES ($1, $2, $3, $4, $5) RETURNING id`,
            [row.material, row.origin, row.warranty, row.single, row.full]
          );
          const rowId = ins.rows[0].id;
          await client.query(
            `INSERT INTO components_dental_crowns_pricings_cmps
               (entity_id, cmp_id, component_type, field, "order")
             VALUES ($1, $2, 'dental-crowns.pricing-row', 'pricing_rows', $3)`,
            [pricingId, rowId, ord++]
          );
        }
        console.log(`  [OK] Seeded ${PRICING_ROWS.length} rows for pricing component ID: ${pricingId}`);
      }

      await client.query("COMMIT");
      console.log("\n[OK] Repair committed successfully!");
    }

    // ─── STEP 5: Verify page is published — auto-fix if draft ───────────────
    console.log("\nSTEP 5: Ensure dental-crowns page is published");
    const unpublished = pageRes.rows.filter((r) => !r.published_at);
    if (unpublished.length > 0) {
      console.log(`  [REPAIR] Publishing ${unpublished.length} draft row(s)...`);
      for (const row of unpublished) {
        await client.query(
          `UPDATE dental_crowns_pages SET published_at = NOW(), updated_at = NOW() WHERE id = $1`,
          [row.id]
        );
        console.log(`    Published row ID: ${row.id}`);
      }
    } else {
      console.log("  [OK] Page is already published.");
    }

    console.log("\n" + "=".repeat(70));
    console.log("DONE. Next steps:");
    console.log("  1. Restart Next.js dev server: npm run dev");
    console.log("  2. Verify at: http://localhost:3000/services/dental-crowns");
    console.log("  3. The pricing table should now show 11 material rows.");
    console.log("=".repeat(70) + "\n");

  } catch (err) {
    console.error("\n[ERROR] Script failed:", err.message);
    try { await client.query("ROLLBACK"); } catch (_) { /* ignore */ }
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] DB connection closed.");
  }
}

run();
