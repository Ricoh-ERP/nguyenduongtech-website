#!/usr/bin/env node
/**
 * Migration Script 163: Fix General Dentistry FAQ Data
 *
 * Updates components for:
 *  - general-dentistry: seeds the 5 FAQs from 019-seed-general-dentistry.js
 *
 * Run:
 *   node migration_scripts/163-fix-general-dentistry-faq-data.js
 */

const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const lines = fs.readFileSync(filePath, "utf-8").split("\n");
    for (const line of lines) {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        } else if (value.startsWith("'") && value.endsWith("'")) {
          value = value.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = value;
        }
      }
    }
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
  ssl: false
};

const GD_FAQS = [
  {
    q: "How often should I go for a routine dental checkup?",
    a: "The ADA recommends visiting a dentist at least once or twice a year. Frequency depends on your individual risk profile.",
  },
  {
    q: "What does a general dental exam include?",
    a: "A full inspection of all teeth and gum tissue, bite evaluation, dental X-rays where indicated, oral cancer screening, professional cleaning, and a personalised care plan.",
  },
  {
    q: "Does scaling damage tooth enamel?",
    a: "No. Scaling specifically targets calculus and plaque deposits — it does not remove enamel. Any sensitivity resolves within 24–48 hours.",
  },
  {
    q: "Can I come in if I don't have a toothache?",
    a: "Yes — and you should. Many conditions including early caries and gum disease are clinically silent until advanced.",
  },
  {
    q: "What is the difference between a filling and a root canal?",
    a: "A composite filling treats minor decay in the outer enamel and dentin. A root canal is required when decay or injury reaches the inner pulp tissue.",
  },
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 163: Re-seed General Dentistry FAQ Data");
  console.log("=".repeat(70));
  
  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    console.log(">>> Updating GENERAL DENTISTRY FAQs...");
    const gdParents = await client.query("SELECT id FROM components_general_dentistry_faqs");
    const gdParentIds = gdParents.rows.map(r => r.id);
    console.log(`  Found General Dentistry FAQ section parent IDs: [${gdParentIds.join(", ")}]`);

    for (const parentId of gdParentIds) {
      console.log(`  Processing parent ID: ${parentId}`);
      // Find current items
      const itemsRes = await client.query(
        "SELECT cmp_id FROM components_general_dentistry_faqs_cmps WHERE entity_id = $1",
        [parentId]
      );
      const itemIds = itemsRes.rows.map(r => r.cmp_id);
      
      // Delete old links and items
      if (itemIds.length > 0) {
        await client.query(
          "DELETE FROM components_general_dentistry_faqs_cmps WHERE entity_id = $1",
          [parentId]
        );
        await client.query(
          "DELETE FROM components_general_dentistry_faq_items WHERE id = ANY($1)",
          [itemIds]
        );
        console.log(`    Deleted ${itemIds.length} old items & links`);
      }

      // Insert new items and links
      for (let i = 0; i < GD_FAQS.length; i++) {
        const { q, a } = GD_FAQS[i];
        const insertItem = await client.query(
          "INSERT INTO components_general_dentistry_faq_items (q, a) VALUES ($1, $2) RETURNING id",
          [q, a]
        );
        const newItemId = insertItem.rows[0].id;
        
        await client.query(
          `INSERT INTO components_general_dentistry_faqs_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, $4, $5)`,
          [parentId, newItemId, "general-dentistry.faq-item", "questions", i + 1]
        );
      }
      console.log(`    Successfully inserted ${GD_FAQS.length} new items`);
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
