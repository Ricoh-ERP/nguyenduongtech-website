#!/usr/bin/env node
"use strict";
const { Client } = require("pg");
const { cloneServicePageDraft } = require("./draft-cloner");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const now = new Date().toISOString();

async function ins(c, tbl, cols, vals) {
  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO ${tbl} (${quoted}) VALUES (${ph}) RETURNING id`,
    vals,
  );
  return rows[0].id;
}
async function link(c, tbl, entityId, cmpId, cmpType, order) {
  await c.query(
    `INSERT INTO ${tbl} (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,$3,'layout',$4)`,
    [entityId, cmpId, cmpType, order],
  );
}

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected");
  await c.query("BEGIN");
  try {
    await c.query("DELETE FROM general_dentistry_pages");
    await c.query("DELETE FROM general_dentistry_pages_cmps");

    const parentId = await ins(
      c,
      "general_dentistry_pages",
      [
        "document_id",
        "locale",
        "title",
        "description",
        "created_at",
        "updated_at",
        "published_at",
      ],
      [
        "25a9e64905ddbd5a037d8f03",
        /* 24-char hex — Strapi v5 compatible */ "en",
        "General Dentistry",
        "General Dentistry CMS Page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Parent id", parentId);

    let ord = 1;
    const lnk = (id, type) =>
      link(c, "general_dentistry_pages_cmps", parentId, id, type, ord++);

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    const heroId = await ins(
      c,
      "components_general_dentistry_heroes",
      ["badge", "h_1", "subtitle"],
      [
        "General Dentistry · Preventive Care",
        "What is general dentistry?",
        "Routine exams, professional cleaning, fillings, root canals, extractions and more — evidence-based general dentistry at SG International Dental.",
      ],
    );
    await lnk(heroId, "general-dentistry.hero");

    // ── 2. IMPORTANCE ────────────────────────────────────────────────────────
    const impId = await ins(
      c,
      "components_general_dentistry_importances",
      ["badge", "h_2", "subtitle"],
      [
        "Why It Matters",
        "Why are routine dental exams essential?",
        "Oral health is inseparable from overall physical health. Routine checkups can prevent most dental diseases.",
      ],
    );
    const impItems = [
      [
        "❤️",
        "Cardiovascular Disease",
        "Gum inflammation is linked to increased cardiovascular risk.",
      ],
      [
        "🩺",
        "Diabetes",
        "Periodontal disease worsens blood sugar control in diabetic patients.",
      ],
      [
        "🫁",
        "Respiratory Infections",
        "Oral bacteria can be inhaled, increasing pulmonary infection risk.",
      ],
    ];
    for (let i = 0; i < impItems.length; i++) {
      const id = await ins(
        c,
        "components_general_dentistry_importance_items",
        ["icon", "title", "desc"],
        impItems[i],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_importances_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.importance-item','items',$3)`,
        [impId, id, i + 1],
      );
    }
    await lnk(impId, "general-dentistry.importance");

    // ── 3. SERVICES ──────────────────────────────────────────────────────────
    const srvId = await ins(
      c,
      "components_general_dentistry_services_sections",
      ["badge", "h_2", "subtitle"],
      [
        "Included Services",
        "What does general dentistry include?",
        "Comprehensive general dentistry services including professional cleaning, X-rays, fillings, root canals, extractions, and more.",
      ],
    );
    const services = [
      [
        "😁",
        "Professional Oral Hygiene",
        "Scaling and polishing to remove plaque and tartar.",
        "Every 6 months",
      ],
      [
        "📋",
        "Dental Exams & Screening",
        "Full oral examination including bite, restorations, and cancer screening.",
        "Every 6–12 months",
      ],
      [
        "⚡",
        "Composite Fillings",
        "Tooth-coloured resin fillings that blend with natural enamel.",
        "As needed",
      ],
      [
        "🔬",
        "Root Canal Treatment",
        "Removal of infected pulp to save the natural tooth.",
        "As needed",
      ],
      [
        "🦷",
        "Tooth Extractions",
        "Simple, surgical, and impacted wisdom tooth extractions.",
        "As needed",
      ],
      [
        "🦴",
        "Removable Dentures",
        "Acrylic and flexible nylon dentures for missing teeth.",
        "As needed",
      ],
    ];
    for (let i = 0; i < services.length; i++) {
      const [icon, title, desc, frequency] = services[i];
      const id = await ins(
        c,
        "components_general_dentistry_service_items",
        ["icon", "title", "desc", "frequency"],
        [icon, title, desc, frequency],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_services_sections_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.service-item','items',$3)`,
        [srvId, id, i + 1],
      );
    }
    await lnk(srvId, "general-dentistry.services");

    // ── 4. PROCESS ───────────────────────────────────────────────────────────
    const procId = await ins(
      c,
      "components_general_dentistry_processes",
      ["badge", "h_2", "subtitle"],
      [
        "Step-by-Step",
        "What happens during a general dentistry appointment?",
        "A clear, predictable process from start to finish.",
      ],
    );
    const steps = [
      [
        "01",
        "Comprehensive Oral Exam",
        "Medical history review, tooth and gum inspection, bite assessment.",
      ],
      [
        "02",
        "Professional Cleaning",
        "Scaling, hand scaling of interdental spaces, and polishing.",
      ],
      [
        "03",
        "Treatment (if needed)",
        "Decay, infection, or other issues treated with full cost disclosure upfront.",
      ],
      [
        "04",
        "At-Home Care & Follow-Up",
        "Personalised hygiene guidance and 6-month recall scheduled.",
      ],
    ];
    for (let i = 0; i < steps.length; i++) {
      const id = await ins(
        c,
        "components_general_dentistry_process_steps",
        ["num", "title", "desc"],
        steps[i],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_processes_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.process-step','steps',$3)`,
        [procId, id, i + 1],
      );
    }
    await lnk(procId, "general-dentistry.process");

    // ── 5. PRICING ───────────────────────────────────────────────────────────
    const pricId = await ins(
      c,
      "components_general_dentistry_pricings",
      ["badge", "h_2", "subtitle", "disclaimer"],
      [
        "Transparent Pricing",
        "General Dentistry Services — Pricing",
        "Reference pricing in VND — confirmed at consultation.",
        "Prices are for reference only. No hidden fees.",
      ],
    );
    const pricRows = [
      ["Teeth Scaling — mild plaque", "300,000 ₫", "Per visit"],
      ["Teeth Scaling — heavy tartar", "500,000 ₫", "Per visit"],
      ["Composite Filling — small cavity", "300,000 ₫", "Per tooth"],
      ["Composite Filling — large cavity", "500,000 ₫", "Per tooth"],
      ["Root Canal — 1–3 canals (high-tech)", "1,000,000 ₫", "Per tooth"],
      ["Root Canal — retreatment / complex", "2,000,000 ₫", "Per tooth"],
      ["Root Canal — MTA (1–4 canals)", "3,000,000 ₫", "Per tooth"],
      ["Simple Extraction (1–2 roots)", "390,000 – 690,000 ₫", "Per tooth"],
      ["Surgical Extraction (molar 6, 7)", "1,100,000 ₫", "Per tooth"],
      ["Wisdom Tooth Extraction — simple", "1,500,000 ₫", "Per tooth"],
      [
        "Wisdom Tooth Extraction — complex impacted",
        "4,000,000 ₫",
        "Per tooth",
      ],
    ];
    for (let i = 0; i < pricRows.length; i++) {
      const [service, price, note] = pricRows[i];
      const id = await ins(
        c,
        "components_general_dentistry_pricing_rows",
        ["service", "price", "note"],
        [service, price, note],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_pricings_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.pricing-row','rows',$3)`,
        [pricId, id, i + 1],
      );
    }
    await lnk(pricId, "general-dentistry.pricing");

    // ── 6. WHY US ────────────────────────────────────────────────────────────
    const wuId = await ins(
      c,
      "components_general_dentistry_why_us",
      ["badge", "h_2", "subtitle"],
      [
        "Why Choose Us",
        "Why Do Patients Choose SG International Dental?",
        "Evidence-based care with modern technology and transparent pricing.",
      ],
    );
    const wuItems = [
      [
        "🏅",
        "Highly Qualified Team",
        "Dr. Binh has 15+ years of clinical experience in periodontics and prosthodontics.",
      ],
      [
        "🔬",
        "Modern Diagnostic Technology",
        "Digital X-rays, ultrasonic scalers, and rotary endodontic systems.",
      ],
      [
        "💰",
        "Transparent Pricing",
        "All costs fully disclosed before any procedure begins — no hidden fees.",
      ],
      [
        "🧪",
        "Certified Dental Materials",
        "Materials sourced from internationally certified manufacturers in South Korea, USA, Germany, and Switzerland.",
      ],
    ];
    for (let i = 0; i < wuItems.length; i++) {
      const id = await ins(
        c,
        "components_general_dentistry_why_us_items",
        ["icon", "title", "desc"],
        wuItems[i],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_why_us_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.why-us-item','items',$3)`,
        [wuId, id, i + 1],
      );
    }
    await lnk(wuId, "general-dentistry.why-us");

    // ── 7. FAQ ───────────────────────────────────────────────────────────────
    const faqId = await ins(
      c,
      "components_general_dentistry_faqs",
      ["badge", "h_2"],
      ["FAQ", "General Dentistry FAQs"],
    );
    const faqs = [
      [
        "How often should I go for a routine dental checkup?",
        "The ADA recommends visiting a dentist at least once or twice a year. Frequency depends on your individual risk profile.",
      ],
      [
        "What does a general dental exam include?",
        "A full inspection of all teeth and gum tissue, bite evaluation, dental X-rays where indicated, oral cancer screening, professional cleaning, and a personalised care plan.",
      ],
      [
        "Does scaling damage tooth enamel?",
        "No. Scaling specifically targets calculus and plaque deposits — it does not remove enamel. Any sensitivity resolves within 24–48 hours.",
      ],
      [
        "Can I come in if I don't have a toothache?",
        "Yes — and you should. Many conditions including early caries and gum disease are clinically silent until advanced.",
      ],
      [
        "What is the difference between a filling and a root canal?",
        "A filling treats decay that has not reached the dental pulp. A root canal is required when the pulp becomes infected, removing it to preserve the natural tooth.",
      ],
    ];
    for (let i = 0; i < faqs.length; i++) {
      const id = await ins(
        c,
        "components_general_dentistry_faq_items",
        ["q", "a"],
        faqs[i],
      );
      await c.query(
        `INSERT INTO components_general_dentistry_faqs_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'general-dentistry.faq-item','questions',$3)`,
        [faqId, id, i + 1],
      );
    }
    await lnk(faqId, "general-dentistry.faq");

    // ── 8. CTA ───────────────────────────────────────────────────────────────
    const ctaId = await ins(
      c,
      "components_general_dentistry_ctas",
      ["heading", "button_link"],
      ["Book Your General Dentistry Appointment", "/contact"],
    );
    await lnk(ctaId, "general-dentistry.cta");

    const draftId = await ins(
      c,
      "general_dentistry_pages",
      [
        "document_id",
        "locale",
        "title",
        "description",
        "created_at",
        "updated_at",
        "published_at",
      ],
      [
        "25a9e64905ddbd5a037d8f03",
        "en",
        "General Dentistry",
        "General Dentistry CMS Page",
        now,
        now,
        null,
      ],
    );
    // Duplicate all cmp links and components recursively
    await cloneServicePageDraft(
      c,
      parentId,
      draftId,
      "general_dentistry_pages_cmps",
    );
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] general-dentistry seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}
run();
