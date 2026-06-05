#!/usr/bin/env node

/**
 * Migration Script 142: Migrate Contact Hero background_image to background_desktop and background_mobile
 *
 * This script connects to the PostgreSQL database and duplicates the existing background_image relations
 * for 'contact.hero' components in the files relationship mapping table (e.g. files_related_mph / files_related_morphs)
 * into 'background_desktop' and 'background_mobile' fields.
 *
 * Run:
 *   node strapi-cms/migration_scripts/142-migrate-contact-hero-background-image.js
 */

const { Client } = require("pg");

const DB_CONFIG = {
  host: process.env.DATABASE_HOST || "100.68.50.41",
  port: parseInt(process.env.DATABASE_PORT || "5437"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "postgres",
};

async function run() {
  const client = new Client(DB_CONFIG);

  console.log("=".repeat(80));
  console.log("MIGRATION 142: Migrate Contact Hero Background Image Relations");
  console.log("=".repeat(80));
  console.log(`Database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    // 1. Determine actual table name (files_related_morphs or files_related_mph)
    let tableName = "files_related_morphs";
    const checkTable = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_name = 'files_related_mph'
      ) AS exists_mph
    `);
    
    if (checkTable.rows[0].exists_mph) {
      tableName = "files_related_mph";
    }
    console.log(`[INFO] Using relationship table: ${tableName}\n`);

    // 2. Fetch existing background_image links
    const existing = await client.query(`
      SELECT file_id, related_id, related_type
      FROM ${tableName}
      WHERE related_type = 'contact.hero' AND field = 'background_image'
    `);

    console.log(`[INFO] Found ${existing.rowCount} existing 'background_image' relations.\n`);

    if (existing.rowCount === 0) {
      console.log("[WARN] No existing 'background_image' relations found to migrate. Skipping inserts.");
    } else {
      // 3. Insert desktop and mobile background links for each entry
      for (const row of existing.rows) {
        console.log(`Processing relation: related_id=${row.related_id}, file_id=${row.file_id}`);

        // Check and insert for background_desktop
        const checkDesktop = await client.query(`
          SELECT 1 FROM ${tableName}
          WHERE related_id = $1 AND related_type = $2 AND field = 'background_desktop'
        `, [row.related_id, row.related_type]);

        if (checkDesktop.rowCount === 0) {
          // Get next id sequence if needed (usually auto-incremented, but let's insert normally)
          await client.query(`
            INSERT INTO ${tableName} (file_id, related_id, related_type, field)
            VALUES ($1, $2, $3, 'background_desktop')
          `, [row.file_id, row.related_id, row.related_type]);
          console.log(`  -> Inserted 'background_desktop' relationship.`);
        } else {
          console.log(`  -> 'background_desktop' already exists. Skipping.`);
        }

        // Check and insert for background_mobile
        const checkMobile = await client.query(`
          SELECT 1 FROM ${tableName}
          WHERE related_id = $1 AND related_type = $2 AND field = 'background_mobile'
        `, [row.related_id, row.related_type]);

        if (checkMobile.rowCount === 0) {
          await client.query(`
            INSERT INTO ${tableName} (file_id, related_id, related_type, field)
            VALUES ($1, $2, $3, 'background_mobile')
          `, [row.file_id, row.related_id, row.related_type]);
          console.log(`  -> Inserted 'background_mobile' relationship.`);
        } else {
          console.log(`  -> 'background_mobile' already exists. Skipping.`);
        }
      }
    }

    console.log("\n" + "=".repeat(80));
    console.log("MIGRATION 142 COMPLETED SUCCESSFULLY");
    console.log("=".repeat(80));

  } catch (err) {
    console.error("\n[ERROR]", err.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
