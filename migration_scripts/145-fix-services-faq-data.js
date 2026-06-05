#!/usr/bin/env node
/**
 * Migration Script 145: Fix Services FAQ Data
 *
 * Updates components for:
 *  - dental-braces: seeds the 9 FAQs from original-dental-brases-service.md
 *  - dental-implants: seeds the 5 FAQs from dental-implants.md
 *
 * Run:
 *   node migration_scripts/145-fix-services-faq-data.js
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
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  ssl: false
};

const BRACES_FAQS = [
  {
    q: "What is the best age to get dental braces?",
    a: "The optimal age for orthodontic braces is between 9 and 14, when the jaw is still developing and teeth move more readily. However, adults of any age with healthy teeth and gums are equally eligible for braces treatment. There is no upper age limit for orthodontic care. (Source: MouthHealthy.org — ADA)",
  },
  {
    q: "How long do braces take in Vietnam?",
    a: "Braces treatment in Ho Chi Minh City follows the same clinical timelines as anywhere else: metal and ceramic braces typically take 18 to 24 months; clear aligners take 12 to 18 months for most patients. The exact duration depends on the severity of your case and your compliance with treatment instructions.",
  },
  {
    q: "What types of braces are available in Ho Chi Minh City?",
    a: "SG International Dental offers four types: traditional metal braces, ceramic (clear bracket) braces, self-ligating braces, and removable clear aligners. Each option suits different clinical needs, lifestyle preferences, and budgets. A clinical consultation determines the most appropriate choice for your specific alignment.",
  },
  {
    q: "Do braces hurt?",
    a: "Modern orthodontic materials apply gentle, continuous pressure rather than forceful movement. Most patients experience mild soreness for 2–3 days after brackets are fitted or wires are adjusted — manageable with over-the-counter pain relief. Discomfort typically reduces significantly after the first month of treatment.",
  },
  {
    q: "Can adults get braces in Ho Chi Minh City?",
    a: "Yes. Healthy teeth can be orthodontically treated at any age. Many adults at SG International Dental seek orthodontic treatment to correct long-standing issues or relapse from earlier treatment. Clear aligners are particularly popular among adult patients for professional and social discretion.",
  },
  {
    q: "How often do I need to visit the clinic during braces treatment?",
    a: "With metal or ceramic braces, adjustment visits are scheduled every 4 to 6 weeks. Self-ligating systems require visits every 6 to 8 weeks. For clear aligners, you change trays at home every 1–2 weeks and attend check-ups every 6–8 weeks. All schedules are confirmed at your treatment planning appointment.",
  },
  {
    q: "Are clear aligners as effective as metal braces?",
    a: "Clear aligners are ideal for patients with mild to moderate alignment issues who want a discreet appearance and can commit to wearing the aligners 20–22 hours per day. For severe misalignment or complex bite corrections, fixed braces typically deliver more controlled tooth movement. Your orthodontist will recommend the most clinically appropriate option.",
  },
  {
    q: "What happens after braces are removed?",
    a: "After braces or aligner treatment, a retainer is fitted to hold teeth in their new positions. Without a retainer, teeth gradually migrate back toward their original alignment. Retainers are usually worn actively for 1–2 years, but many orthodontists recommend indefinite night-time wear to maintain long-term results.",
  },
  {
    q: "Is SG International Dental open on weekends?",
    a: "Yes. SG International Dental is open seven days a week, including Saturdays and Sundays, from 8:00 AM to 7:00 PM. This schedule is designed to accommodate working professionals, expats, and international visitors in Ho Chi Minh City.",
  },
];

const IMPLANT_FAQS = [
  {
    q: "Is the procedure painful?",
    a: "The implant procedure is performed under local anesthesia, so you won’t feel pain during treatment. Some mild discomfort may occur afterward, but it is manageable and temporary.",
  },
  {
    q: "How long does treatment take?",
    a: "The full process typically takes 3–6 months, depending on healing time and individual conditions. In some cases, faster protocols may be available.",
  },
  {
    q: "Can I complete treatment in a short visit?",
    a: "The initial phase, including consultation and implant placement, usually takes 3 days. After that, you will need to wait about 3–6 months for healing and osseointegration before returning for the final crown placement, which typically takes 2 days.",
  },
  {
    q: "Is there any warranty?",
    a: "Yes. Implant systems come with warranties that typically range from 8 years to lifetime, depending on the brand:\n- Korean implants (Biotem): 8 years\n- European implants (Straumann): up to lifetime warranty\nWarranty terms may vary based on each case and proper maintenance.",
  },
  {
    q: "How long do dental implants last?",
    a: "With proper care, a dental implant can last 15 to 25 years and in many cases, a lifetime. The titanium or zirconia fixture itself rarely needs replacing. The crown on top typically lasts 15 to 25 years before it may need to be replaced due to normal wear.",
  },
];

async function run() {
  const client = new Client(DB_CONFIG);
  console.log("=".repeat(70));
  console.log("MIGRATION 145: Re-seed Services FAQ Data");
  console.log("=".repeat(70));
  
  try {
    await client.connect();
    console.log("[OK] Connected to PostgreSQL\n");

    await client.query("BEGIN");

    // ── 1. UPDATE DENTAL BRACES ──────────────────────────────────────────────
    console.log(">>> Updating DENTAL BRACES FAQs...");
    const bracesParents = await client.query("SELECT id FROM components_dental_braces_faqs");
    const bracesParentIds = bracesParents.rows.map(r => r.id);
    console.log(`  Found braces FAQ section parent IDs: [${bracesParentIds.join(", ")}]`);

    for (const parentId of bracesParentIds) {
      console.log(`  Processing parent ID: ${parentId}`);
      // Find current items
      const itemsRes = await client.query(
        "SELECT cmp_id FROM components_dental_braces_faqs_cmps WHERE entity_id = $1",
        [parentId]
      );
      const itemIds = itemsRes.rows.map(r => r.cmp_id);
      
      // Delete old links and items
      if (itemIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_braces_faqs_cmps WHERE entity_id = $1",
          [parentId]
        );
        await client.query(
          "DELETE FROM components_dental_braces_faq_items WHERE id = ANY($1)",
          [itemIds]
        );
        console.log(`    Deleted ${itemIds.length} old items & links`);
      }

      // Insert new items and links
      for (let i = 0; i < BRACES_FAQS.length; i++) {
        const { q, a } = BRACES_FAQS[i];
        const insertItem = await client.query(
          "INSERT INTO components_dental_braces_faq_items (q, a) VALUES ($1, $2) RETURNING id",
          [q, a]
        );
        const newItemId = insertItem.rows[0].id;
        
        await client.query(
          `INSERT INTO components_dental_braces_faqs_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, $4, $5)`,
          [parentId, newItemId, "dental-braces.faq-item", "questions", i + 1]
        );
      }
      console.log(`    Successfully inserted ${BRACES_FAQS.length} new items`);
    }

    // ── 2. UPDATE DENTAL IMPLANTS ─────────────────────────────────────────────
    console.log("\n>>> Updating DENTAL IMPLANTS FAQs...");
    const implantsParents = await client.query("SELECT id FROM components_dental_implants_faqs");
    const implantsParentIds = implantsParents.rows.map(r => r.id);
    console.log(`  Found implants FAQ section parent IDs: [${implantsParentIds.join(", ")}]`);

    for (const parentId of implantsParentIds) {
      console.log(`  Processing parent ID: ${parentId}`);
      // Find current items
      const itemsRes = await client.query(
        "SELECT cmp_id FROM components_dental_implants_faqs_cmps WHERE entity_id = $1",
        [parentId]
      );
      const itemIds = itemsRes.rows.map(r => r.cmp_id);

      // Delete old links and items
      if (itemIds.length > 0) {
        await client.query(
          "DELETE FROM components_dental_implants_faqs_cmps WHERE entity_id = $1",
          [parentId]
        );
        await client.query(
          "DELETE FROM components_dental_implants_faq_items WHERE id = ANY($1)",
          [itemIds]
        );
        console.log(`    Deleted ${itemIds.length} old items & links`);
      }

      // Insert new items and links (Note: dynamic zone field name is 'items')
      for (let i = 0; i < IMPLANT_FAQS.length; i++) {
        const { q, a } = IMPLANT_FAQS[i];
        const insertItem = await client.query(
          "INSERT INTO components_dental_implants_faq_items (q, a) VALUES ($1, $2) RETURNING id",
          [q, a]
        );
        const newItemId = insertItem.rows[0].id;

        await client.query(
          `INSERT INTO components_dental_implants_faqs_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, $4, $5)`,
          [parentId, newItemId, "dental-implants.faq-item", "items", i + 1]
        );
      }
      console.log(`    Successfully inserted ${IMPLANT_FAQS.length} new items`);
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
