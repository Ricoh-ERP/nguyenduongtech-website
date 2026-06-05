#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

function loadEnv() {
  try {
    const envPath = path.resolve(__dirname, "../.env");
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf8");
      content.split("\n").forEach(line => {
        const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1];
          let value = match[2] || "";
          if (value.startsWith("\"") && value.endsWith("\"")) {
            value = value.substring(1, value.length - 1);
          } else if (value.startsWith("'") && value.endsWith("'")) {
            value = value.substring(1, value.length - 1);
          }
          process.env[key] = value.trim();
        }
      });
    }
  } catch (e) {
    console.error("Error loading .env file:", e);
  }
}

loadEnv();

const DB = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  ssl: process.env.DATABASE_SSL === "true",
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
  const ext = url.split("?")[0].split(".").pop() || "png";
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
  // Clean up any existing file links for this field on this entity to avoid duplicates
  await c.query(
    `DELETE FROM files_related_mph 
     WHERE related_id = $1 AND related_type = $2 AND field = $3`,
    [relatedId, relatedType, field]
  );

  await c.query(
    `INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
     VALUES ($1, $2, $3, $4, $5)`,
    [fileId, relatedId, relatedType, field, order]
  );
}

async function run() {
  if (!DB.host || !DB.password) {
    console.error("[ERROR] Database credentials not found in environment or .env file.");
    process.exit(1);
  }

  const c = new Client(DB);
  await c.connect();
  console.log("[INFO] Connected to PostgreSQL database.");

  await c.query("BEGIN");
  try {
    // 1. Ensure component tables exist
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_pricings" (
        "id" SERIAL PRIMARY KEY,
        "title" VARCHAR(255),
        "description" TEXT,
        "payment_subtitle" TEXT
      );
    `);
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_payment_methods" (
        "id" SERIAL PRIMARY KEY,
        "label" VARCHAR(255),
        "detail" VARCHAR(255),
        "color" VARCHAR(255)
      );
    `);
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_pricings_cmps" (
        "id" SERIAL PRIMARY KEY,
        "entity_id" INT,
        "cmp_id" INT,
        "component_type" VARCHAR(255),
        "field" VARCHAR(255),
        "order" DOUBLE PRECISION
      );
    `);

    // 2. Fetch parent pages
    const { rows: pages } = await c.query("SELECT id FROM dental_crowns_pages");
    console.log(`[INFO] Found ${pages.length} parent page rows in dental_crowns_pages.`);

    // 3. Prepare background images
    const desktopBgUrl = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1920";
    const mobileBgUrl = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=640";
    const desktopBgId = await getOrCreateFile(c, desktopBgUrl, "payment_backdrop_desktop.jpg");
    const mobileBgId = await getOrCreateFile(c, mobileBgUrl, "payment_backdrop_mobile.jpg");

    // 4. Prepare payment method icons
    const cashIconUrl = "https://cdn-icons-png.flaticon.com/512/2460/2460298.png";
    const cardIconUrl = "https://cdn-icons-png.flaticon.com/512/633/633611.png";
    const instalmentIconUrl = "https://cdn-icons-png.flaticon.com/512/1001/1001371.png";
    
    const cashIconId = await getOrCreateFile(c, cashIconUrl, "payment_cash_icon.png");
    const cardIconId = await getOrCreateFile(c, cardIconUrl, "payment_card_icon.png");
    const instalmentIconId = await getOrCreateFile(c, instalmentIconUrl, "payment_instalment_icon.png");

    for (const page of pages) {
      const pageId = page.id;
      console.log(`[INFO] Seeding pricing component for parent page ID ${pageId}...`);

      // Delete any existing pricing component linked to this page layout
      const { rows: oldPricings } = await c.query(
        `SELECT cmp_id FROM dental_crowns_pages_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.pricing'`,
        [pageId]
      );
      for (const op of oldPricings) {
        // Delete payment method items and their associations
        const { rows: opCmps } = await c.query(
          `SELECT cmp_id FROM components_dental_crowns_pricings_cmps WHERE entity_id = $1`,
          [op.cmp_id]
        );
        for (const opc of opCmps) {
          await c.query(`DELETE FROM components_dental_crowns_payment_methods WHERE id = $1`, [opc.cmp_id]);
          await c.query(`DELETE FROM files_related_mph WHERE related_id = $1 AND related_type = 'dental-crowns.payment-method'`, [opc.cmp_id]);
        }
        await c.query(`DELETE FROM components_dental_crowns_pricings_cmps WHERE entity_id = $1`, [op.cmp_id]);
        await c.query(`DELETE FROM components_dental_crowns_pricings WHERE id = $1`, [op.cmp_id]);
        await c.query(`DELETE FROM files_related_mph WHERE related_id = $1 AND related_type = 'dental-crowns.pricing'`, [op.cmp_id]);
      }
      await c.query(
        `DELETE FROM dental_crowns_pages_cmps 
         WHERE entity_id = $1 AND component_type = 'dental-crowns.pricing'`,
        [pageId]
      );

      // Create new pricing component
      const { rows: pricingIns } = await c.query(
        `INSERT INTO components_dental_crowns_pricings (title, description, payment_subtitle)
         VALUES ($1, $2, $3) RETURNING id`,
        [
          "Dental Crown Cost in Ho Chi Minh City",
          "All treatment fees at SG International Dental Clinic are confirmed in writing at your consultation following clinical examination. The ranges below represent general market guidance in Ho Chi Minh City and are subject to the complexity of your individual case, the condition of the tooth, and whether prerequisite treatments are required.",
          "SG International Dental accepts cash (VND and USD), major bank cards, and can advise on instalment options. Contact the clinic directly for current payment terms."
        ]
      );
      const pricingId = pricingIns[0].id;

      // Link background images
      if (desktopBgId) {
        await linkFile(c, desktopBgId, pricingId, "dental-crowns.pricing", "bg_desktop", 1);
      }
      if (mobileBgId) {
        await linkFile(c, mobileBgId, pricingId, "dental-crowns.pricing", "bg_mobile", 1);
      }

      // Create and link payment methods
      const methods = [
        {
          label: "Cash",
          detail: "VND & USD accepted",
          color: "from-amber-400 to-amber-600",
          iconId: cashIconId
        },
        {
          label: "Bank Cards",
          detail: "Visa · Mastercard · JCB",
          color: "from-blue-400 to-blue-600",
          iconId: cardIconId
        },
        {
          label: "Instalments",
          detail: "Consultation required",
          color: "from-emerald-400 to-emerald-600",
          iconId: instalmentIconId
        }
      ];

      for (let i = 0; i < methods.length; i++) {
        const m = methods[i];
        const { rows: mIns } = await c.query(
          `INSERT INTO components_dental_crowns_payment_methods (label, detail, color)
           VALUES ($1, $2, $3) RETURNING id`,
          [m.label, m.detail, m.color]
        );
        const mId = mIns[0].id;

        if (m.iconId) {
          await linkFile(c, m.iconId, mId, "dental-crowns.payment-method", "icon", 1);
        }

        // Link payment method to pricing component
        await c.query(
          `INSERT INTO components_dental_crowns_pricings_cmps (entity_id, cmp_id, component_type, field, "order")
           VALUES ($1, $2, 'dental-crowns.payment-method', 'payment_methods', $3)`,
          [pricingId, mId, i + 1]
        );
      }

      // Re-order and link layout components in page
      // 1. Get all current links for the page (excluding pricing since it is not linked yet)
      const { rows: links } = await c.query(
        `SELECT cmp_id, component_type FROM dental_crowns_pages_cmps
         WHERE entity_id = $1 ORDER BY "order" ASC`,
        [pageId]
      );

      // 2. Clean out links
      await c.query(`DELETE FROM dental_crowns_pages_cmps WHERE entity_id = $1`, [pageId]);

      // 3. Re-insert layout links in frontend-aligned order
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

      // Recreate links map
      const linksMap = {};
      for (const link of links) {
        linksMap[link.component_type] = link.cmp_id;
      }
      linksMap["dental-crowns.pricing"] = pricingId;

      let ord = 1;
      for (const componentType of sequence) {
        const cmpId = linksMap[componentType];
        if (cmpId) {
          await c.query(
            `INSERT INTO dental_crowns_pages_cmps (entity_id, cmp_id, component_type, field, "order")
             VALUES ($1, $2, $3, 'layout', $4)`,
            [pageId, cmpId, componentType, ord++]
          );
          console.log(`  -> Linked layout component: ${componentType} (Order: ${ord - 1})`);
        }
      }
    }

    await c.query("COMMIT");
    console.log("[SUCCESS] Migration completed successfully.");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR] Migration failed:", err);
  } finally {
    await c.end();
    console.log("[INFO] Database connection closed.");
  }
}

run();
