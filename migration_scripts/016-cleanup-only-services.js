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

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to database.");

  await c.query("BEGIN");
  try {
    const prefixes = [
      "components_dental_veneers_",
      "components_dental_braces_",
      "components_general_dentistry_",
      "components_dental_implants_",
      "components_dental_crowns_",
      "components_dental_bleaching_",
    ];

    console.log("1. Querying all service component tables...");
    const tablesRes = await c.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

    const tablesToTruncate = tablesRes.rows
      .map((r) => r.table_name)
      .filter((name) => prefixes.some((pref) => name.startsWith(pref)));

    console.log(
      `Found ${tablesToTruncate.length} component tables to truncate.`,
    );
    for (const tbl of tablesToTruncate) {
      console.log(`  - Truncating table: ${tbl}`);
      await c.query(`TRUNCATE TABLE "${tbl}" CASCADE`);
    }

    console.log(
      "2. Cleaning up files_related_mph media relations for services...",
    );
    const mediaTypes = [
      "dental-veneers.%",
      "dental-braces.%",
      "general-dentistry.%",
      "dental-implants.%",
      "dental-crowns.%",
      "dental-bleaching.%",
    ];
    for (const mt of mediaTypes) {
      const res = await c.query(
        "DELETE FROM files_related_mph WHERE related_type LIKE $1",
        [mt],
      );
      console.log(`  - Deleted ${res.rowCount} media rows matching ${mt}`);
    }

    console.log("3. Cleaning up baseline page records...");
    const pageTables = [
      "dental_veneers_pages",
      "dental_braces_pages",
      "general_dentistry_pages",
      "dental_implants_pages",
      "dental_crowns_pages",
      "dental_bleachings",
    ];
    for (const pt of pageTables) {
      await c.query(`DELETE FROM "${pt}"`);
      await c.query(`DELETE FROM "${pt}_cmps"`);
      console.log(`  - Cleared baseline table: ${pt}`);
    }

    console.log(
      "4. Dropping removed columns from hero and cta component tables...",
    );
    const dropQueries = [
      "ALTER TABLE components_dental_veneers_heroes DROP COLUMN IF EXISTS cta_1_label, DROP COLUMN IF EXISTS cta_2_label, DROP COLUMN IF EXISTS badges, DROP COLUMN IF EXISTS eyebrow",
      "ALTER TABLE components_dental_braces_heroes DROP COLUMN IF EXISTS cta_1_label, DROP COLUMN IF EXISTS cta_2_label",
      "ALTER TABLE components_general_dentistry_heroes DROP COLUMN IF EXISTS cta_1_label",
      "ALTER TABLE components_dental_implants_heroes DROP COLUMN IF EXISTS cta_1_label",
      "ALTER TABLE components_dental_crowns_heroes DROP COLUMN IF EXISTS cta_1_label",
      "ALTER TABLE components_dental_bleaching_heroes DROP COLUMN IF EXISTS cta_1_label, DROP COLUMN IF EXISTS cta_2_label, DROP COLUMN IF EXISTS badges",
      "ALTER TABLE components_dental_veneers_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE components_dental_braces_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE components_general_dentistry_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE components_dental_implants_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE components_dental_crowns_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE components_dental_bleaching_ctas DROP COLUMN IF EXISTS button_label",
      "ALTER TABLE dental_bleachings_cmps DROP CONSTRAINT IF EXISTS dental_bleachings_cmps_cmp_id_fkey",
      "ALTER TABLE dental_bleachings DROP CONSTRAINT IF EXISTS dental_bleachings_document_id_key",
      "DROP INDEX IF EXISTS dental_bleachings_document_id_key",
    ];
    for (const q of dropQueries) {
      try {
        await c.query(q);
      } catch (e) {
        console.log(`  - Info: Column drop query failed/skipped: ${e.message}`);
      }
    }

    await c.query("COMMIT");
    console.log("[DONE] Cleanup of service tables completed successfully. ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR] Cleanup failed:", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}

run();
