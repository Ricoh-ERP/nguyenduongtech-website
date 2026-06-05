#!/usr/bin/env node
/**
 * Migration Script 164: Seed Material Lifespan items to the Lifespan component of Dental Crowns page.
 *
 * This script updates:
 *  - components_dental_crowns_lifespans: adds the repeatable components for materials
 *  - components_dental_crowns_material_lifespan_items: inserts the material items
 *  - files / files_related_mph: downloads/registers and links the respective icons
 *
 * Run:
 *   node migration_scripts/164-update-lifespan-materials.js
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

const MATERIALS = [
  {
    name: "Zirconia Crowns",
    years: "15–20+ years",
    description: "Posterior teeth (premolars and molars) subject to heavy chewing forces; patients who grind their teeth (bruxism); patients with metal allergies.",
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516441.png"
  },
  {
    name: "Lithium Disilicate Crowns (e.max)",
    years: "10–15 years",
    description: "Front teeth and visible premolars; patients who prioritise the most natural-looking result.",
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516422.png"
  },
  {
    name: "Porcelain-Fused-to-Metal (PFM) Crowns",
    years: "10–15 years",
    description: "Patients seeking a cost-effective, durable solution for any tooth position; patients whose budget constrains the use of all-ceramic options.",
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516392.png"
  }
];

async function getTableColumns(c, tableName) {
  const { rows } = await c.query(
    `SELECT column_name FROM information_schema.columns 
     WHERE table_schema = 'public' AND table_name = $1`,
    [tableName]
  );
  return rows.map(r => r.column_name);
}

async function safeIns(c, tbl, data) {
  const dbCols = await getTableColumns(c, tbl);
  const cols = Object.keys(data).filter(k => dbCols.includes(k));
  const vals = cols.map(k => data[k]);
  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO "${tbl}" (${quoted}) VALUES (${ph}) RETURNING id`,
    vals
  );
  return rows[0].id;
}

async function getOrCreateFile(c, url, name) {
  if (!url) return null;
  const { rows } = await c.query(
    `SELECT id FROM files WHERE url = $1 OR name = $2 LIMIT 1`,
    [url, name]
  );
  if (rows.length > 0) {
    return rows[0].id;
  }
  
  const docId = require("crypto").randomBytes(12).toString("hex");
  const ext = url.split("?")[0].split(".").pop() || "png";
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  const size = 100.00;
  const now = new Date();
  
  const cols = [
    "document_id", "name", "url", "ext", "mime", "size", 
    "provider", "created_at", "updated_at", "published_at"
  ];
  const vals = [
    docId, name, url, `.${ext}`, mime, size,
    "unsplash", now, now, now
  ];
  
  const { rows: insRows } = await c.query(
    `INSERT INTO files (${cols.map(col => `"${col}"`).join(", ")}) 
     VALUES (${vals.map((_, i) => `$${i + 1}`).join(", ")}) 
     RETURNING id`,
    vals
  );
  return insRows[0].id;
}

async function linkMedia(client, relationsTable, fileId, relatedId, relatedType, fieldName, order = 1) {
  if (!fileId) return;
  await client.query(
    `INSERT INTO ${relationsTable} (file_id, related_id, related_type, field, "order") 
     VALUES ($1, $2, $3, $4, $5)`,
    [fileId, relatedId, relatedType, fieldName, order]
  );
}

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 164: Seed Dental Crowns Material Lifespan Data");
  console.log("=".repeat(70));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`);

  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    // Determine the actual polymorph relationship table name
    let relationsTable = "files_related_morphs";
    const checkTable = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_name = 'files_related_mph'
      ) AS exists_mph
    `);
    if (checkTable.rows[0].exists_mph) {
      relationsTable = "files_related_mph";
    }
    console.log(`[INFO] Using media relationship table: ${relationsTable}\n`);

    // Fetch all dental crowns pages
    const pagesCheck = await client.query("SELECT id FROM dental_crowns_pages");
    console.log(`Found ${pagesCheck.rows.length} dental crowns pages.`);

    for (const page of pagesCheck.rows) {
      const pageId = page.id;
      
      // Find the lifespan component linked to this page
      const linkRes = await client.query(
        `SELECT cmp_id FROM dental_crowns_pages_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.lifespan'`,
        [pageId]
      );

      if (linkRes.rows.length === 0) {
        console.log(`[WARN] Page ID ${pageId} does not have a linked lifespan component. Skipping.`);
        continue;
      }

      const lifespanCmpId = linkRes.rows[0].cmp_id;
      console.log(`Processing lifespan component ID: ${lifespanCmpId} on page ID ${pageId}`);

      // 1. Clean up existing material items under this lifespan component
      const currentMaterialsRes = await client.query(
        `SELECT cmp_id FROM components_dental_crowns_lifespans_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.material-lifespan-item' AND field = 'materials'`,
        [lifespanCmpId]
      );
      const materialItemIds = currentMaterialsRes.rows.map(r => r.cmp_id);

      if (materialItemIds.length > 0) {
        // Delete links from components mapping table
        await client.query(
          `DELETE FROM components_dental_crowns_lifespans_cmps 
           WHERE entity_id = $1 AND component_type = 'dental-crowns.material-lifespan-item' AND field = 'materials'`,
          [lifespanCmpId]
        );
        // Delete media links
        await client.query(
          `DELETE FROM ${relationsTable} 
           WHERE related_type = 'dental-crowns.material-lifespan-item' AND related_id = ANY($1)`,
          [materialItemIds]
        );
        // Delete material lifespan items
        await client.query(
          `DELETE FROM components_dental_crowns_material_lifespan_items 
           WHERE id = ANY($1)`,
          [materialItemIds]
        );
        console.log(`  -> Cleaned up ${materialItemIds.length} old material lifespan items`);
      }

      // 2. Insert new material lifespan items and link them
      for (let i = 0; i < MATERIALS.length; i++) {
        const item = MATERIALS[i];
        
        // Get or create media file for the icon
        const fileId = await getOrCreateFile(
          client, 
          item.icon, 
          `icon-material-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`
        );

        // Insert components_dental_crowns_material_lifespan_items
        const newItemId = await safeIns(client, "components_dental_crowns_material_lifespan_items", {
          name: item.name,
          years: item.years,
          description: item.description
        });

        // Link in components_dental_crowns_lifespans_cmps under field 'materials'
        await client.query(
          `INSERT INTO components_dental_crowns_lifespans_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, $4, $5)`,
          [lifespanCmpId, newItemId, "dental-crowns.material-lifespan-item", "materials", i + 1]
        );

        // Link media file
        if (fileId) {
          await linkMedia(client, relationsTable, fileId, newItemId, "dental-crowns.material-lifespan-item", "icon");
        }
      }
      console.log(`  -> Successfully seeded ${MATERIALS.length} material lifespan items for component ID ${lifespanCmpId}`);
    }

    await client.query("COMMIT");
    console.log("\n[OK] Transaction committed successfully!");

  } catch (e) {
    console.error("\n[ERROR] Migration failed. Rolling back transaction:", e.message);
    await client.query("ROLLBACK");
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
