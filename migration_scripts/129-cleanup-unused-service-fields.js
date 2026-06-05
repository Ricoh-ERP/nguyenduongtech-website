#!/usr/bin/env node

/**
 * Migration Script 129: Clean up unused service fields from Database
 *
 * Changes:
 *  1. Remove 'badge' column from component hero tables of braces, general dentistry, implants, crowns, and veneers
 *  2. Remove 'parts' and 'image' columns from component structure table of implants
 *
 * Run:
 *   node migration_scripts/129-cleanup-unused-service-fields.js
 */

const { Client } = require("pg");

const DB_CONFIG = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
};

async function run() {
  const client = new Client(DB_CONFIG);

  console.log("=".repeat(70));
  console.log("MIGRATION 129: Clean up Unused Service Fields from Database");
  console.log("=".repeat(70));
  console.log(
    `\nDatabase: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`,
  );

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    // List of hero tables and their columns to check and drop
    const heroTables = [
      'components_dental_braces_heroes',
      'components_general_dentistry_heroes',
      'components_dental_implants_heroes',
      'components_dental_crowns_heroes',
      'components_dental_veneers_heroes'
    ];

    for (const tableName of heroTables) {
      console.log(`Checking table: ${tableName}...`);
      const columnCheck = await client.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = '${tableName}'
        AND column_name = 'badge';
      `);

      if (columnCheck.rows.length > 0) {
        console.log(`  Removing 'badge' column from ${tableName}...`);
        await client.query(`
          ALTER TABLE ${tableName} 
          DROP COLUMN IF EXISTS badge CASCADE;
        `);
        console.log(`  [OK] Removed column 'badge' from ${tableName}`);
      } else {
        console.log(`  [SKIP] 'badge' column does not exist in ${tableName}`);
      }
      console.log();
    }

    // Checking structure table of implants for parts/image columns
    const structureTable = 'components_dental_implants_structures';
    console.log(`Checking structure table: ${structureTable}...`);
    
    const structureColumns = ['parts', 'image'];
    for (const columnName of structureColumns) {
      const columnCheck = await client.query(`
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = '${structureTable}'
        AND column_name = '${columnName}';
      `);

      if (columnCheck.rows.length > 0) {
        console.log(`  Removing '${columnName}' column from ${structureTable}...`);
        await client.query(`
          ALTER TABLE ${structureTable} 
          DROP COLUMN IF EXISTS ${columnName} CASCADE;
        `);
        console.log(`  [OK] Removed column '${columnName}' from ${structureTable}`);
      } else {
        console.log(`  [SKIP] '${columnName}' column does not exist in ${structureTable}`);
      }
    }
    console.log();

    console.log("\n" + "=".repeat(70));
    console.log("MIGRATION 129 COMPLETED SUCCESSFULLY");
    console.log("=".repeat(70));
    console.log("\nNext steps:");
    console.log("  1. Restart Strapi to pick up schema changes\n");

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
