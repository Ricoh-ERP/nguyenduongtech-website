#!/usr/bin/env node
/**
 * Migration Script 150: Update Dental Veneers Page Data (Self-Healing & Morph-Safe)
 *
 * Updates components for:
 *  - dental-veneers: updates all content sections based on dental-veneers.md
 *  - Preserves existing media file IDs from the database polymorphic relationship table (files_related_morphs) to avoid breaking CMS uploads.
 *
 * Run:
 *   node migration_scripts/150-update-dental-veneers-data.js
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
  
  const mappedData = {};
  for (const [key, value] of Object.entries(data)) {
    if (dbCols.includes(key)) {
      mappedData[key] = value;
    } else {
      // Check for snake case conversions e.g. h2 -> h_2, perTooth -> per_tooth
      const snakeKey = key.replace(/([0-9]+)/g, "_$1").replace(/([A-Z])/g, "_$1").toLowerCase();
      if (dbCols.includes(snakeKey)) {
        mappedData[snakeKey] = value;
      }
    }
  }

  const cols = Object.keys(mappedData);
  const vals = Object.values(mappedData);
  if (cols.length === 0) return null;

  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO "${tbl}" (${quoted}) VALUES (${ph}) RETURNING id`,
    vals
  );
  return rows[0].id;
}

async function getExistingMedia(client, pageId, relationsTable) {
  const mediaMap = {
    heroImage: null,
    whatAreVeneersImage: null,
    whyVietnamImage: null,
    doctorsAvatars: {}, // doctor_name -> file_id
    testimonialsBefore: {}, // testimonial_name -> file_id
    testimonialsAfter: {}, // testimonial_name -> file_id
  };

  try {
    // 1. Get hero image file_id
    const heroRes = await client.query(
      `SELECT m.file_id FROM ${relationsTable} m
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = m.related_id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.hero' 
         AND m.related_type = 'dental-veneers.hero' AND m.field = 'image'`,
      [pageId]
    );
    if (heroRes.rows.length > 0) mediaMap.heroImage = heroRes.rows[0].file_id;

    // 2. Get what are veneers image file_id
    const wavRes = await client.query(
      `SELECT m.file_id FROM ${relationsTable} m
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = m.related_id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.what-are-veneers' 
         AND m.related_type = 'dental-veneers.what-are-veneers' AND m.field = 'image'`,
      [pageId]
    );
    if (wavRes.rows.length > 0) mediaMap.whatAreVeneersImage = wavRes.rows[0].file_id;

    // 3. Get why vietnam image file_id
    const wvRes = await client.query(
      `SELECT m.file_id FROM ${relationsTable} m
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = m.related_id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.why-vietnam' 
         AND m.related_type = 'dental-veneers.why-vietnam' AND m.field = 'image'`,
      [pageId]
    );
    if (wvRes.rows.length > 0) mediaMap.whyVietnamImage = wvRes.rows[0].file_id;

    // 4. Get doctors avatars
    const docRes = await client.query(
      `SELECT d.name, m.file_id FROM components_dental_veneers_doctor_items d
       JOIN components_dental_veneers_why_vietnams_cmps link ON link.cmp_id = d.id
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = link.entity_id
       JOIN ${relationsTable} m ON m.related_id = d.id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.why-vietnam'
         AND m.related_type = 'dental-veneers.doctor-item' AND m.field = 'avatar'`,
      [pageId]
    );
    for (const r of docRes.rows) {
      if (r.name && r.file_id) mediaMap.doctorsAvatars[r.name] = r.file_id;
    }

    // 5. Get testimonials before/after
    const testResBefore = await client.query(
      `SELECT t.name, m.file_id FROM components_dental_veneers_testimonial_items t
       JOIN components_dental_veneers_testimonials_sections_cmps link ON link.cmp_id = t.id
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = link.entity_id
       JOIN ${relationsTable} m ON m.related_id = t.id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.testimonials'
         AND m.related_type = 'dental-veneers.testimonial-item' AND m.field = 'before'`,
      [pageId]
    );
    for (const r of testResBefore.rows) {
      if (r.name && r.file_id) mediaMap.testimonialsBefore[r.name] = r.file_id;
    }

    const testResAfter = await client.query(
      `SELECT t.name, m.file_id FROM components_dental_veneers_testimonial_items t
       JOIN components_dental_veneers_testimonials_sections_cmps link ON link.cmp_id = t.id
       JOIN dental_veneers_pages_cmps l ON l.cmp_id = link.entity_id
       JOIN ${relationsTable} m ON m.related_id = t.id
       WHERE l.entity_id = $1 AND l.component_type = 'dental-veneers.testimonials'
         AND m.related_type = 'dental-veneers.testimonial-item' AND m.field = 'after'`,
      [pageId]
    );
    for (const r of testResAfter.rows) {
      if (r.name && r.file_id) mediaMap.testimonialsAfter[r.name] = r.file_id;
    }
  } catch (e) {
    console.log("  [WARN] Failed to retrieve some existing media IDs:", e.message);
  }

  return mediaMap;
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
  console.log("=".repeat(75));
  console.log("MIGRATION 150: Update Dental Veneers Page Data (Self-Healing)");
  console.log("=".repeat(75));
  console.log(`Target database: ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}\n`);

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

    // Fetch all dental veneers pages
    const pagesCheck = await client.query(
      "SELECT id, document_id, published_at FROM dental_veneers_pages WHERE locale = 'en'"
    );
    console.log(`Found ${pagesCheck.rows.length} dental veneers pages to process.`);

    for (const page of pagesCheck.rows) {
      const pageId = page.id;
      const isPublished = page.published_at !== null;
      console.log(`\nProcessing page ID: ${pageId} (${isPublished ? "Published" : "Draft"})`);

      // Preserve existing media
      const mediaMap = await getExistingMedia(client, pageId, relationsTable);
      console.log(`  -> Preserving existing media (Hero: ${mediaMap.heroImage}, WhatAreVeneers: ${mediaMap.whatAreVeneersImage}, WhyVietnam: ${mediaMap.whyVietnamImage})`);

      // Update main page metadata
      await client.query(
        `UPDATE dental_veneers_pages SET 
           title = 'Dental Veneers Cost in Vietnam for International Patients',
           description = 'Explore dental veneer cost in Vietnam, compare veneers vs crowns, meet our certified dentists, and see real patient results for natural-looking smiles.'
         WHERE id = $1`,
        [pageId]
      );

      // Clean old page layouts links
      await client.query(
        "DELETE FROM dental_veneers_pages_cmps WHERE entity_id = $1",
        [pageId]
      );

      let orderIndex = 1;
      const linkComponent = async (cmpId, compType) => {
        await client.query(
          `INSERT INTO dental_veneers_pages_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, $3, 'layout', $4)`,
          [pageId, cmpId, compType, orderIndex++]
        );
      };

      // ── 1. HERO ──
      const heroId = await safeIns(client, "components_dental_veneers_heroes", {
        h1: "Dental Veneers Cost in Vietnam for International Patients",
        subtitle: "Premium porcelain veneers crafted by internationally trained dentists — at a fraction of Western prices. Achieve your perfect smile in 24 hours."
      });
      await linkComponent(heroId, "dental-veneers.hero");
      await linkMedia(client, relationsTable, mediaMap.heroImage, heroId, "dental-veneers.hero", "image");
      console.log(`  [OK] Hero created & linked (ID: ${heroId})`);

      // ── 2. WHAT ARE VENEERS ──
      const wavId = await safeIns(client, "components_dental_veneers_what_are_veneers", {
        badge: "What Are Veneers?",
        h2: "What Exactly Are Dental Veneers?",
        body: "Dental veneers are thin, custom-made shells placed on the front surface of your teeth to improve their appearance. They are commonly used to fix chipped, discolored, uneven, or slightly misaligned teeth, creating a natural and aesthetically pleasing smile.",
        callout: "Veneers are ultra-thin (typically 0.5mm) — preserving maximum natural tooth structure while transforming your smile."
      });
      await linkComponent(wavId, "dental-veneers.what-are-veneers");
      await linkMedia(client, relationsTable, mediaMap.whatAreVeneersImage, wavId, "dental-veneers.what-are-veneers", "image");
      console.log(`  [OK] What Are Veneers created & linked (ID: ${wavId})`);

      // ── 3. PROS & CONS ──
      const pcId = await safeIns(client, "components_dental_veneers_pros_cons", {
        badge: "Pros & Cons",
        h2: "Pros and Cons of Dental Veneers",
        intro: "Understanding the advantages and limitations of dental veneers helps you make an informed decision before starting treatment."
      });
      await linkComponent(pcId, "dental-veneers.pros-cons");

      const pros = [
        { title: "Instant aesthetic improvement", desc: "Corrects discoloration, chips, gaps, and minor misalignments immediately after placement." },
        { title: "Natural appearance", desc: "Custom-crafted porcelain reflects light almost identically to natural tooth enamel." },
        { title: "Long-lasting durability", desc: "With proper care, porcelain veneers can consistently last between 10 to 20 years." },
        { title: "Stain-resistant surface", desc: "Premium materials resist stains from coffee, tea, and red wine better than natural teeth." },
        { title: "Minimally invasive", desc: "Requires significantly less enamel removal compared to comprehensive dental crowns." }
      ];
      for (let i = 0; i < pros.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_pros_con_items", pros[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_pros_cons_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.pros-con-item', 'pros', $3)`,
          [pcId, itemId, i + 1]
        );
      }

      const cons = [
        { title: "Higher upfront cost", desc: "Requires a larger initial investment compared to direct composite bonding options." },
        { title: "Irreversible procedure", desc: "Because a thin layer of enamel is removed, the treated teeth will always require coverage." },
        { title: "Clinical limitations", desc: "Not suitable for patients with severe tooth decay, active gum disease, or severe bruxism." },
        { title: "Ongoing maintenance", desc: "Requires dedicated oral hygiene and regular professional check-ups to maintain edge integrity." }
      ];
      for (let i = 0; i < cons.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_pros_con_items", cons[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_pros_cons_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.pros-con-item', 'cons', $3)`,
          [pcId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Pros & Cons created & linked (ID: ${pcId})`);

      // ── 4. COMPARISON ──
      const compId = await safeIns(client, "components_dental_veneers_comparisons", {
        badge: "Veneers vs Crowns",
        h2: "Veneers vs Dental Crowns",
        subtitle: "Choosing the right restoration depends on your clinical situation. Here is a direct comparison to guide your decision."
      });
      await linkComponent(compId, "dental-veneers.comparison");

      const compRows = [
        { feature: "Coverage", veneer: "Front surface of the tooth", crown: "Entire tooth" },
        { feature: "Tooth Reduction", veneer: "Minimal", crown: "More extensive" },
        { feature: "Main Purpose", veneer: "Aesthetic improvement", crown: "Restore strength and function" },
        { feature: "Indications", veneer: "Discoloration, gaps, minor misalignment", crown: "Broken, weak, heavily damaged teeth" },
        { feature: "Durability", veneer: "10–15 years", crown: "10–20 years or longer (depending on material)" },
        { feature: "Invasiveness", veneer: "Less invasive", crown: "More invasive" },
        { feature: "Aesthetics", veneer: "Very natural and translucent", crown: "Natural, but slightly less translucent" },
        { feature: "Cost", veneer: "Usually higher per tooth", crown: "Varies depending on material" }
      ];
      for (let i = 0; i < compRows.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_comparison_rows", compRows[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_comparisons_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.comparison-row', 'rows', $3)`,
          [compId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Comparison table created & linked (ID: ${compId})`);

      // ── 5. CANDIDATES ──
      const candId = await safeIns(client, "components_dental_veneers_candidates", {
        badge: "Is It Right for You?",
        h2: "Who Should Consider Dental Veneers?"
      });
      await linkComponent(candId, "dental-veneers.candidates");

      const suitable = [
        { title: "Discolored or stained teeth", desc: "Especially when whitening treatments are not effective" },
        { title: "Chipped or worn-down teeth", desc: "Restores shape and improves overall appearance" },
        { title: "Gaps between teeth", desc: "Helps close small spaces without orthodontic treatment" },
        { title: "Slightly misaligned or uneven teeth", desc: "Creates a more balanced and uniform smile" },
        { title: "Desire for a smile makeover", desc: "Achieves a brighter, more harmonious look" }
      ];
      for (let i = 0; i < suitable.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_candidate_items", suitable[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_candidates_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.candidate-item', 'suitable', $3)`,
          [candId, itemId, i + 1]
        );
      }

      const notSuitable = [
        { title: "Severely damaged teeth", desc: "Teeth that are heavily decayed or structurally weakened require crowns instead." },
        { title: "Significant misalignment", desc: "Severe bite issues usually require orthodontic treatment before cosmetic work." },
        { title: "Untreated gum disease", desc: "Active periodontal disease must be treated and stabilized first." }
      ];
      for (let i = 0; i < notSuitable.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_candidate_items", notSuitable[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_candidates_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.candidate-item', 'not_suitable', $3)`,
          [candId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Candidates section created & linked (ID: ${candId})`);

      // ── 6. PROCESS ──
      const procId = await safeIns(client, "components_dental_veneers_processes", {
        badge: "Veneer Process",
        h2: "Dental Veneer Process – Completed Within 24 Hours",
        highlight: "At our clinic, the veneer process is streamlined to deliver fast, high-quality results without compromising precision or aesthetics. With advanced technology and an experienced dental team, patients can achieve a new smile in just one day."
      });
      await linkComponent(procId, "dental-veneers.process");

      const steps = [
        { num: "01", title: "Consultation & Smile Design", desc: "Your journey begins with a comprehensive dental examination and smile analysis. The dentist evaluates your oral condition, discusses your goals, and helps you choose the ideal tooth shape and shade. Digital smile design may be used to preview your expected results before treatment." },
        { num: "02", title: "Tooth Preparation & Digital Scanning", desc: "If necessary, minimal tooth preparation is performed to ensure a proper fit. Digital scanning technology is then used to capture highly accurate impressions, eliminating the need for traditional molds and improving overall precision." },
        { num: "03", title: "Fast Veneer Fabrication (Within 24 Hours)", desc: "Using advanced lab systems and modern equipment, your veneers are designed and crafted within 24 hours. This fast-track process ensures both efficiency and high-quality outcomes." },
        { num: "04", title: "Final Placement & Adjustment", desc: "Once ready, the veneers are carefully bonded to your teeth. The dentist makes final adjustments to ensure proper fit, bite alignment, and a natural appearance, giving you a confident and long-lasting smile." }
      ];
      for (let i = 0; i < steps.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_process_steps", steps[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_processes_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.process-step', 'steps', $3)`,
          [procId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Process steps created & linked (ID: ${procId})`);

      // ── 7. CARE ──
      const careId = await safeIns(client, "components_dental_veneers_cares", {
        badge: "Aftercare",
        h2: "Caring for Dental Veneers",
        subtitle: "Proper care is essential to maintain the appearance and longevity of your veneers. With good oral hygiene and regular dental visits, veneers can stay beautiful and functional for many years."
      });
      await linkComponent(careId, "dental-veneers.care");

      const careItems = [
        { icon: "Smile", title: "Maintain Good Oral Hygiene", desc: "Brush twice daily with a non-abrasive toothpaste. Soft-bristled toothbrush recommended." },
        { icon: "Activity", title: "Floss and Use Mouthwash Daily", desc: "Prevents plaque accumulation at the veneer margin and keeps gums healthy." },
        { icon: "Shield", title: "Schedule Regular Check-ups", desc: "Visit your dentist every 6 months for professional cleaning and veneer inspection." },
        { icon: "AlertTriangle", title: "Mindful of Staining Substances", desc: "Limit coffee, red wine, and dark sauces. Rinse with water after consumption." },
        { icon: "X", title: "Avoid Smoking", desc: "Tobacco accelerates staining and compromises gum health around veneer margins." }
      ];
      for (let i = 0; i < careItems.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_care_items", careItems[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_cares_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.care-item', 'items', $3)`,
          [careId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Care instructions created & linked (ID: ${careId})`);

      // ── 8. PRICING ──
      const pricingId = await safeIns(client, "components_dental_veneers_pricings", {
        badge: "Vietnam Pricing",
        h2: "How Much Do Veneers Cost in Vietnam?",
        context: "The cost of dental veneers in Vietnam is significantly more affordable compared to countries like the US, UK, or Australia.",
        disclaimer: "Prices are per tooth and include all clinical stages. Final pricing confirmed at consultation."
      });
      await linkComponent(pricingId, "dental-veneers.pricing");

      const pricingRows = [
        { type: "Veneer Zirconia", perTooth: "$121", package: "$1,936", origin: "Germany", warranty: "3 years", recommended: false },
        { type: "Veneer Emax", perTooth: "$239", package: "$3,824", origin: "Switzerland", warranty: "12 years", recommended: true },
        { type: "Veneer Lava Plus", perTooth: "$261", package: "$4,176", origin: "USA", warranty: "15 years", recommended: false }
      ];
      for (let i = 0; i < pricingRows.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_pricing_rows", pricingRows[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_pricings_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.pricing-row', 'rows', $3)`,
          [pricingId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Pricing rows created & linked (ID: ${pricingId})`);

      // ── 9. COST FACTORS ──
      const cfId = await safeIns(client, "components_dental_veneers_cost_factors", {
        badge: "Cost Factors",
        h2: "Factors That Affect Veneer Cost",
        subtitle: "The cost of dental veneers can vary depending on several key factors. Understanding these elements helps you plan your treatment and budget more effectively."
      });
      await linkComponent(cfId, "dental-veneers.cost-factors");

      const cfItems = [
        { icon: "Sparkles", title: " Type of Material Used", desc: "The material plays a major role in pricing. Porcelain veneers are typically more expensive due to their durability and natural appearance, while composite veneers are more affordable but have a shorter lifespan." },
        { icon: "Smile", title: "Number of Veneers Needed", desc: "The total cost increases with the number of teeth treated. A full smile makeover ( 10–20 veneers) will cost more than treating just a few teeth." },
        { icon: "Shield", title: "Dentist's Expertise", desc: "Highly experienced cosmetic dentists may charge higher fees due to their skill, precision, and ability to deliver more natural-looking results." },
        { icon: "Zap", title: "Complexity of Smile Design", desc: "Cases that require detailed customization such as correcting alignment, proportions, or bite often involve more planning and design work, which can affect the cost." },
        { icon: "Activity", title: "Additional Treatments", desc: "Some patients may need extra procedures before veneers, such as gum contouring, teeth whitening, or minor orthodontic adjustments, which can increase the overall cost." }
      ];
      for (let i = 0; i < cfItems.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_cost_factor_items", cfItems[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_cost_factors_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.cost-factor-item', 'items', $3)`,
          [cfId, itemId, i + 1]
        );
      }
      console.log(`  [OK] Cost factors created & linked (ID: ${cfId})`);

      // ── 10. WHY VIETNAM ──
      const wvId = await safeIns(client, "components_dental_veneers_why_vietnams", {
        badge: "Why Vietnam?",
        h2: "Why Choose Vietnam for Dental Veneers?",
        subtitle: "Vietnam has become a popular destination for dental veneers, especially among international patients seeking high-quality care at a more affordable cost."
      });
      await linkComponent(wvId, "dental-veneers.why-vietnam");
      await linkMedia(client, relationsTable, mediaMap.whyVietnamImage, wvId, "dental-veneers.why-vietnam", "image");

      const pillars = [
        { icon: "Star", title: "High-Quality at Affordable Prices", desc: "Patients can access advanced dental care at significantly lower costs compared to countries like the US, UK, or Australia without compromising on quality." },
        { icon: "Shield", title: "Experienced, Internationally Trained Dentists", desc: "The clinic’s dentists, such as Dr. CKI Nguyen Hai Binh and Dr. Bui Huy Chuong, have received professional recognition and bring over 10 years of hands-on experience. Both doctors graduated from top medical universities in Vietnam and regularly participate in international training programs and conferences to stay updated with the latest advancements in veneer techniques." },
        { icon: "Globe", title: "English-Speaking Dentists and Staff", desc: "Clear communication is essential. English-speaking teams help international patients feel more comfortable and well-informed throughout the treatment process." },
        { icon: "Zap", title: " Modern Technology & Smile Design Techniques", desc: "Clinics are equipped with advanced technology such as digital scanning, 3D imaging, and smile design systems to ensure precision and natural-looking results." },
        { icon: "Heart", title: "Convenient Support for International Patients", desc: "Many clinics offer free airport pick-up and hotel assistance, making the entire experience smooth, convenient, and stress-free." }
      ];
      for (let i = 0; i < pillars.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_pillar_items", pillars[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_why_vietnams_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.pillar-item', 'pillars', $3)`,
          [wvId, itemId, i + 1]
        );
      }

      const doctors = [
        { name: "Dr. CKI Nguyen Hai Binh", role: "Lead Specialist · Periodontics & Cosmetic Dentistry", years: "15+ years clinical experience" },
        { name: "Dr. Bui Huy Chuong", role: "Specialist · Restorative & Implant Dentistry", years: "Advanced international training" },
        { name: "Dr. Nguyen Hai Nam", role: "Specialist · Aesthetic & Maxillofacial Surgery", years: "12+ years clinical experience" }
      ];
      for (let i = 0; i < doctors.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_doctor_items", doctors[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_why_vietnams_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.doctor-item', 'doctors', $3)`,
          [wvId, itemId, i + 1]
        );
        const preservedAvatar = mediaMap.doctorsAvatars[doctors[i].name] || null;
        if (preservedAvatar) {
          await linkMedia(client, relationsTable, preservedAvatar, itemId, "dental-veneers.doctor-item", "avatar");
        }
      }
      console.log(`  [OK] Why Vietnam created & linked (ID: ${wvId})`);

      // ── 11. TESTIMONIALS ──
      const testId = await safeIns(client, "components_dental_veneers_testimonials_sections", {
        badge: "Real Patient Results",
        h2: "Real Patient Results: Before & After Veneers"
      });
      await linkComponent(testId, "dental-veneers.testimonials");

      const testimonials = [
        { name: "Sarah L.", country: "Australia", treatment: "Emax Veneers Makeover", stars: 5, quote: "I’m really happy with my new smile. The veneers look very natural, not too white, and perfectly match my face." },
        { name: "Michael T.", country: "United Kingdom", treatment: "Full Arch Ceramic Design", stars: 5, quote: "Great experience from start to finish. My veneers look beautiful and feel just like real teeth." },
        { name: "Michael A.", country: "USA", treatment: "Full Arch Ceramic Design", stars: 5, quote: "The dentists were very professional. My veneers look balanced, bright, and very natural." }
      ];
      for (let i = 0; i < testimonials.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_testimonial_items", testimonials[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_testimonials_sections_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.testimonial-item', 'patients', $3)`,
          [testId, itemId, i + 1]
        );
        const beforeImg = mediaMap.testimonialsBefore[testimonials[i].name] || null;
        if (beforeImg) {
          await linkMedia(client, relationsTable, beforeImg, itemId, "dental-veneers.testimonial-item", "before");
        }
        const afterImg = mediaMap.testimonialsAfter[testimonials[i].name] || null;
        if (afterImg) {
          await linkMedia(client, relationsTable, afterImg, itemId, "dental-veneers.testimonial-item", "after");
        }
      }
      console.log(`  [OK] Testimonials created & linked (ID: ${testId})`);

      // ── 12. FAQ ──
      const faqId = await safeIns(client, "components_dental_veneers_faqs", {
        badge: "FAQ",
        h2: "Frequently Asked Questions About Veneers"
      });
      await linkComponent(faqId, "dental-veneers.faq");

      const faqs = [
        { q: "How much is a full set of porcelain veneers?", a: "The cost varies depending on the number of teeth, material, and case complexity. A full set (typically 16–20 veneers) usually ranges from $1,900 to $4,000.\n\nFor example:\n• E.max veneers (16 teeth): price $3,824\n• Zirconia veneers (16 teeth): price $1,936" },
        { q: "How long do veneers last?", a: "Porcelain veneers can last 10–15 years or longer with proper care." },
        { q: "How many veneers do I need?", a: "It depends on your smile, commonly 6–20 veneers for a full smile makeover." },
        { q: "Do veneers require tooth reduction?", a: "Yes, in most cases a thin layer of enamel is gently removed. However, some ultra-thin veneers may require minimal or no preparation." },
        { q: "Should I choose veneers or crowns?", a: "It depends on your dental condition. If you have mild issues such as slightly spaced, chipped, or discolored teeth, veneers are a great choice to enhance your smile with minimal tooth reduction. However, if your teeth are severely decayed, broken, or structurally weak, crowns are recommended to fully restore strength, function, and durability." }
      ];
      for (let i = 0; i < faqs.length; i++) {
        const itemId = await safeIns(client, "components_dental_veneers_faq_items", faqs[i]);
        await client.query(
          `INSERT INTO components_dental_veneers_faqs_cmps (entity_id, cmp_id, component_type, field, "order") 
           VALUES ($1, $2, 'dental-veneers.faq-item', 'items', $3)`,
          [faqId, itemId, i + 1]
        );
      }
      console.log(`  [OK] FAQs created & linked (ID: ${faqId})`);

      // ── 13. CTA ──
      const ctaId = await safeIns(client, "components_dental_veneers_ctas", {
        heading: "Ready for Your Dream Smile?",
        button_link: "/contact"
      });
      await linkComponent(ctaId, "dental-veneers.cta");
      console.log(`  [OK] CTA created & linked (ID: ${ctaId})`);
    }

    await client.query("COMMIT");
    console.log("\n[OK] Transaction committed successfully!");

  } catch (err) {
    console.error("\n[ERROR] Migration failed. Rolling back transaction:", err.message);
    await client.query("ROLLBACK");
    process.exit(1);
  } finally {
    await client.end();
    console.log("[OK] Connection closed");
  }
}

run();
