#!/usr/bin/env node
/**
 * Migration Script 147: Update Dental Crowns Indications Data (Self-Healing & Schema-Safe)
 *
 * Updates components for:
 *  - dental-crowns: seeds the 7 indications from dental-crown.md
 *  - Checks if when-need-crown component is missing and automatically creates & links it in the correct order.
 *  - Uses dynamic schema checks to handle database column mapping variances (e.g. h2 vs h_2).
 *
 * Run:
 *   node migration_scripts/147-update-dental-crowns-data.js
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

const INDICATIONS = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516410.png",
    title: "Extensive tooth decay",
    desc: "When a cavity is too large for a composite or amalgam filling to hold reliably, a crown redistributes bite forces across the entire tooth rather than relying on a small bonded patch.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516441.png",
    title: "After root canal treatment",
    desc: "A tooth that has undergone endodontic therapy loses significant structural integrity because the pulp — which supplies moisture and nutrients — has been removed. A crown protects the remaining brittle dentin from fracture. According to peer-reviewed evidence published in the Journal of Endodontics, posterior teeth treated with root canal therapy are significantly more likely to survive long-term when restored with a crown.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516404.png",
    title: "Cracked or fractured tooth",
    desc: "A crack that extends below the gum line left untreated can propagate further with each bite, eventually requiring extraction. A crown binds the cusps together and halts crack progression.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516398.png",
    title: "Severely worn teeth",
    desc: "Bruxism (tooth grinding) or acid erosion from diet or reflux can wear teeth to a fraction of their original height, compromising function and aesthetics. Crowns rebuild lost tooth structure.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516434.png",
    title: "Large existing fillings",
    desc: "When a filling occupies more than roughly half the tooth's width, the remaining enamel walls are too thin to resist occlusal forces reliably.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516422.png",
    title: "Cosmetic correction",
    desc: "Severely discoloured, malformed, or unusually small teeth can be restored to natural-looking proportions with a crown.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3516/3516383.png",
    title: "As part of a dental bridge or implant restoration",
    desc: "Crowns cap the abutment teeth on either side of a bridge, or sit atop a dental implant fixture to replace a missing tooth entirely.",
  },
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
  console.log("MIGRATION 147: Update Dental Crowns Indications Data (Self-Healing & Schema-Safe)");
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

    // Fetch all dental crowns pages (both Draft and Published)
    const pagesCheck = await client.query("SELECT id, document_id, published_at FROM dental_crowns_pages");
    console.log(`Found ${pagesCheck.rows.length} dental crowns pages to process.`);

    for (const page of pagesCheck.rows) {
      const pageId = page.id;
      const isPublished = page.published_at !== null;
      console.log(`\nProcessing page ID: ${pageId} (${isPublished ? "Published" : "Draft"})`);

      // 1. Check if when-need-crown component is already linked to this page
      const linkRes = await client.query(
        `SELECT cmp_id FROM dental_crowns_pages_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.when-need-crown'`,
        [pageId]
      );

      let parentId;

      if (linkRes.rows.length > 0) {
        parentId = linkRes.rows[0].cmp_id;
        console.log(`  -> Found existing when-need-crown component ID: ${parentId}`);
      } else {
        console.log(`  -> Missing when-need-crown component. Creating new parent component...`);
        
        // Create parent using schema-safe insert function
        parentId = await safeIns(client, "components_dental_crowns_when_need_crowns", {
          badge: "Clinical Indications",
          h2: "When Do You Need a Dental Crown?",
          h_2: "When Do You Need a Dental Crown?",
          subtitle: "A dental crown becomes necessary when a tooth can no longer be adequately restored with a filling alone. According to the American Dental Association's patient resource MouthHealthy.org, crowns are indicated in the following clinical situations"
        });
        console.log(`  -> Created new when-need-crown parent component ID: ${parentId}`);

        // Get current links to reconstruct layout in correct order
        const currentLinks = await client.query(
          `SELECT cmp_id, component_type FROM dental_crowns_pages_cmps 
           WHERE entity_id = $1 ORDER BY "order" ASC`,
          [pageId]
        );

        // Delete all current links to rebuild them in ordered sequence
        await client.query("DELETE FROM dental_crowns_pages_cmps WHERE entity_id = $1", [pageId]);

        const sequence = [
          "dental-crowns.hero",
          "dental-crowns.when-need-crown",
          "dental-crowns.crown-types",
          "dental-crowns.pricing",
          "dental-crowns.journey",
          "dental-crowns.lifespan",
          "dental-crowns.care",
          "dental-crowns.decision-guide",
          "dental-crowns.why-choose",
          "dental-crowns.faq",
          "dental-crowns.cta"
        ];

        const linksMap = {};
        for (const link of currentLinks.rows) {
          linksMap[link.component_type] = link.cmp_id;
        }
        linksMap["dental-crowns.when-need-crown"] = parentId;

        let ord = 1;
        for (const componentType of sequence) {
          const cmpId = linksMap[componentType];
          if (cmpId) {
            await client.query(
              `INSERT INTO dental_crowns_pages_cmps (entity_id, cmp_id, component_type, field, "order") 
               VALUES ($1, $2, $3, 'layout', $4)`,
              [pageId, cmpId, componentType, ord++]
            );
            console.log(`     -> Linked layout component: ${componentType} (Order: ${ord - 1})`);
          }
        }
      }

      // 2. Process indications under this parentId
      console.log(`  -> Updating indications list for parent ID: ${parentId}`);
      
      const itemsRes = await client.query(
        "SELECT cmp_id FROM components_dental_crowns_when_need_crowns_cmps WHERE entity_id = $1",
        [parentId]
      );
      const itemIds = itemsRes.rows.map(r => r.cmp_id);

      if (itemIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_crowns_when_need_crowns_cmps WHERE entity_id = $1",
          [parentId]
        );
        await client.query(
          `DELETE FROM ${relationsTable} WHERE related_type = 'dental-crowns.when-need-crown-item' AND related_id = ANY($1)`,
          [itemIds]
        );
        await client.query(
          "DELETE FROM components_dental_crowns_when_need_crown_items WHERE id = ANY($1)",
          [itemIds]
        );
        console.log(`     Deleted ${itemIds.length} old indication items & links`);
      }

      for (let i = 0; i < INDICATIONS.length; i++) {
        const { icon: iconUrl, title, desc } = INDICATIONS[i];
        
        // Get or create media file for the icon
        const fileId = await getOrCreateFile(client, iconUrl, `icon-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`);
        
        const newItemId = await safeIns(client, "components_dental_crowns_when_need_crown_items", {
          title,
          desc
        });

        await client.query(
          `INSERT INTO components_dental_crowns_when_need_crowns_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, $4, $5)`,
          [parentId, newItemId, "dental-crowns.when-need-crown-item", "items", i + 1]
        );

        if (fileId) {
          await linkMedia(client, relationsTable, fileId, newItemId, "dental-crowns.when-need-crown-item", "icon");
        }
      }
      console.log(`     Successfully inserted ${INDICATIONS.length} new indication items and linked icon media`);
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
