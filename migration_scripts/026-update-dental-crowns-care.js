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

const now = new Date().toISOString();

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
  const ext = url.split("?")[0].split(".").pop() || "jpg";
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  const size = 100.00;
  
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

async function linkFile(c, fileId, relatedId, relatedType, field, order = 1) {
  if (!fileId) return;
  // Check if relation already exists
  const { rows } = await c.query(
    `SELECT id FROM files_related_mph 
     WHERE file_id = $1 AND related_id = $2 AND related_type = $3 AND field = $4 LIMIT 1`,
    [fileId, relatedId, relatedType, field]
  );
  if (rows.length > 0) return;

  await c.query(
    `INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
     VALUES ($1, $2, $3, $4, $5)`,
    [fileId, relatedId, relatedType, field, order]
  );
}

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[INFO] Connected to PostgreSQL database.");

  try {
    // 1. Fetch all cares
    const { rows: cares } = await c.query(
      `SELECT id, h_2 FROM components_dental_crowns_cares`
    );
    console.log(`[INFO] Found ${cares.length} care sections.`);

    for (const care of cares) {
      const careId = care.id;
      console.log(`[INFO] Processing care section ID ${careId} (${care.h_2})...`);

      // 2. Fetch all linked items
      const { rows: links } = await c.query(
        `SELECT id, cmp_id, field FROM components_dental_crowns_cares_cmps 
         WHERE entity_id = $1`,
        [careId]
      );

      let dailyCount = 0;
      let avoidCount = 0;

      for (const link of links) {
        // Fetch details of care tip item
        const { rows: items } = await c.query(
          `SELECT title, "desc" FROM components_dental_crowns_care_tip_items 
           WHERE id = $1`,
          [link.cmp_id]
        );

        if (items.length === 0) continue;
        const item = items[0];
        const titleLower = (item.title || "").toLowerCase();
        const descLower = (item.desc || "").toLowerCase();

        // Classification logic:
        const isAvoid = 
          titleLower.includes("avoid excessive force") ||
          titleLower.includes("hard biting") ||
          titleLower.includes("sensitivity post-cementation");

        const targetField = isAvoid ? "things_to_avoid" : "daily_habits";
        const order = isAvoid ? ++avoidCount : ++dailyCount;

        // Update the field and order in junction table
        await c.query(
          `UPDATE components_dental_crowns_cares_cmps 
           SET field = $1, "order" = $2 
           WHERE id = $3`,
          [targetField, order, link.id]
        );

        console.log(`  -> Classifying "${item.title}" as [${targetField}] (Order: ${order})`);
      }

      // 3. Insert and link avoid image
      const avoidImageUrl = "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=600";
      const fileId = await getOrCreateFile(c, avoidImageUrl, "preventive_care_avoid.jpg");
      if (fileId) {
        // First delete any old media links for avoid_image on this care entity to avoid duplicate keys
        await c.query(
          `DELETE FROM files_related_mph 
           WHERE related_id = $1 AND related_type = 'dental-crowns.care' AND field = 'avoid_image'`,
          [careId]
        );
        await linkFile(c, fileId, careId, "dental-crowns.care", "avoid_image", 1);
        console.log(`  -> Attached avoid_image (file ID ${fileId}) to care section.`);
      }
    }

    console.log("[SUCCESS] Migration executed successfully.");
  } catch (err) {
    console.error("[ERROR] Migration failed:", err);
  } finally {
    await c.end();
    console.log("[INFO] Database connection closed.");
  }
}

run();
