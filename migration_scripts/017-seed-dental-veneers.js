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
const DOC_ID = "57594b26ab00209cd0fb9c7d"; // 24-char hex — Strapi v5 compatible

// ─── helpers ────────────────────────────────────────────────────────────────
async function ins(c, tbl, cols, vals) {
  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO ${tbl} (${quoted}) VALUES (${ph}) RETURNING id`,
    vals,
  );
  return rows[0].id;
}
async function link(c, tbl, entityId, cmpId, cmpType, field, order) {
  await c.query(
    `INSERT INTO ${tbl} (entity_id, cmp_id, component_type, field, "order") VALUES ($1,$2,$3,$4,$5)`,
    [entityId, cmpId, cmpType, field, order],
  );
}

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected");
  await c.query("BEGIN");
  try {
    // cleanup
    await c.query("DELETE FROM dental_veneers_pages");
    await c.query("DELETE FROM dental_veneers_pages_cmps");
    console.log("[OK] Cleared old data");

    // Strapi v5 Draft & Publish: insert PUBLISHED row first (published_at set)
    const parentId = await ins(
      c,
      "dental_veneers_pages",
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
        DOC_ID,
        "en",
        "Dental Veneers",
        "Dental Veneers CMS Page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Published row id", parentId);

    let ord = 1;
    const lnk = (cmpId, type) =>
      link(
        c,
        "dental_veneers_pages_cmps",
        parentId,
        cmpId,
        type,
        "layout",
        ord++,
      );

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    const heroId = await ins(
      c,
      "components_dental_veneers_heroes",
      ["h_1", "subtitle"],
      [
        "Dental Veneers in Ho Chi Minh City",
        "Transform your smile with ultra-thin porcelain veneers — flawless aesthetics in as few as two visits at SG International Dental.",
      ],
    );
    await lnk(heroId, "dental-veneers.hero");

    // ── 2. WHAT ARE VENEERS ──────────────────────────────────────────────────
    const wavId = await ins(
      c,
      "components_dental_veneers_what_are_veneers",
      ["badge", "h_2", "body", "callout"],
      [
        "What Are Veneers",
        "What are Dental Veneers?",
        "Dental veneers are ultra-thin, custom-crafted shells of porcelain or composite resin bonded to the front surface of teeth. They correct colour, shape, size, and spacing — creating a natural, picture-perfect smile. Porcelain veneers are the gold standard in cosmetic dentistry, offering superior translucency that mimics natural enamel.",
        "Porcelain veneers are considered the gold standard in cosmetic dentistry. They are stain-resistant, durable, and reflect light similarly to natural tooth enamel — making them virtually indistinguishable from your real teeth.",
      ],
    );
    await lnk(wavId, "dental-veneers.what-are-veneers");

    // ── 3. PROS & CONS ───────────────────────────────────────────────────────
    const pcId = await ins(
      c,
      "components_dental_veneers_pros_cons",
      ["badge", "h_2", "intro"],
      [
        "Benefits & Considerations",
        "Pros & Cons of Dental Veneers",
        "Dental veneers offer compelling benefits but also require careful consideration. Here is an evidence-based comparison.",
      ],
    );
    const pros = [
      [
        "Natural appearance",
        "Porcelain veneers have translucency similar to natural enamel.",
      ],
      [
        "Stain resistant",
        "Porcelain does not stain from coffee, tea, or red wine.",
      ],
      [
        "Minimally invasive",
        "Only 0.3–0.5 mm of enamel removed — far less than crowns.",
      ],
      ["Durable", "Porcelain veneers last 10–20 years with proper care."],
      [
        "Versatile",
        "Corrects chips, cracks, discolouration, gaps, and mild misalignment.",
      ],
    ];
    for (let i = 0; i < pros.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_pros_con_items",
        ["title", "desc"],
        pros[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_pros_cons_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.pros-con-item','pros',$3)`,
        [pcId, id, i + 1],
      );
    }
    const cons = [
      [
        "Irreversible",
        "Enamel removal is permanent — veneers must be replaced when worn.",
      ],
      [
        "Not suitable for severe misalignment",
        "Braces or Invisalign may be needed first.",
      ],
      ["Cost", "Porcelain veneers are a premium cosmetic investment."],
    ];
    for (let i = 0; i < cons.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_pros_con_items",
        ["title", "desc"],
        cons[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_pros_cons_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.pros-con-item','cons',$3)`,
        [pcId, id, i + 1],
      );
    }
    await lnk(pcId, "dental-veneers.pros-cons");

    // ── 4. COMPARISON ────────────────────────────────────────────────────────
    const compId = await ins(
      c,
      "components_dental_veneers_comparisons",
      ["badge", "h_2", "subtitle"],
      [
        "Veneers vs Crowns",
        "Dental Veneers vs Crowns",
        "Understanding the key differences helps you make the right choice.",
      ],
    );
    const compRows = [
      ["Tooth reduction", "0.3–0.5 mm (minimal)", "1.5–2 mm (significant)"],
      ["Indication", "Cosmetic correction", "Structural damage, decay"],
      ["Durability", "10–20 years", "10–15 years"],
      ["Appearance", "Highly aesthetic", "Very good"],
      ["Cost", "$$$", "$$$"],
    ];
    for (let i = 0; i < compRows.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_comparison_rows",
        ["feature", "veneer", "crown"],
        compRows[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_comparisons_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.comparison-row','rows',$3)`,
        [compId, id, i + 1],
      );
    }
    await lnk(compId, "dental-veneers.comparison");

    // ── 5. CANDIDATES ────────────────────────────────────────────────────────
    const candId = await ins(
      c,
      "components_dental_veneers_candidates",
      ["badge", "h_2"],
      ["Am I a Candidate?", "Who Is a Good Candidate for Dental Veneers?"],
    );
    const suitable = [
      ["Teeth Discolouration", "Severe staining unresponsive to whitening."],
      ["Chipped or Cracked Teeth", "Minor chips and cracks can be masked."],
      ["Gaps Between Teeth", "Small diastemas corrected without braces."],
      [
        "Slightly Misaligned Teeth",
        "Mild crowding or tilt corrected cosmetically.",
      ],
    ];
    for (let i = 0; i < suitable.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_candidate_items",
        ["title", "desc"],
        suitable[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_candidates_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.candidate-item','suitable',$3)`,
        [candId, id, i + 1],
      );
    }
    const notSuitable = [
      ["Severe Misalignment", "Orthodontic treatment needed first."],
      ["Insufficient Enamel", "Bonding requires adequate enamel."],
      [
        "Bruxism (Teeth Grinding)",
        "May crack veneers — a night guard is required.",
      ],
    ];
    for (let i = 0; i < notSuitable.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_candidate_items",
        ["title", "desc"],
        notSuitable[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_candidates_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.candidate-item','not_suitable',$3)`,
        [candId, id, i + 1],
      );
    }
    await lnk(candId, "dental-veneers.candidates");

    // ── 6. PROCESS ───────────────────────────────────────────────────────────
    const procId = await ins(
      c,
      "components_dental_veneers_processes",
      ["badge", "h_2", "highlight"],
      [
        "Step-by-Step",
        "The Dental Veneer Procedure",
        "Most patients complete their full smile transformation in just 2–3 appointments.",
      ],
    );
    const steps = [
      [
        "01",
        "Consultation & Smile Design",
        "Digital smile design and shade matching. X-rays and photos taken.",
      ],
      [
        "02",
        "Tooth Preparation",
        "0.3–0.5 mm of enamel gently removed. Impressions taken.",
      ],
      [
        "03",
        "Temporary Veneers",
        "Temporary shells protect teeth while your veneers are crafted.",
      ],
      [
        "04",
        "Bonding",
        "Permanent veneers bonded with dental cement and cured with UV light.",
      ],
    ];
    for (let i = 0; i < steps.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_process_steps",
        ["num", "title", "desc"],
        steps[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_processes_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.process-step','steps',$3)`,
        [procId, id, i + 1],
      );
    }
    await lnk(procId, "dental-veneers.process");

    // ── 7. CARE ──────────────────────────────────────────────────────────────
    const careId = await ins(
      c,
      "components_dental_veneers_cares",
      ["badge", "h_2", "subtitle"],
      [
        "Aftercare",
        "How to Care for Your Veneers",
        "Proper care extends the life of your veneers significantly.",
      ],
    );
    const careItems = [
      [
        "🪥",
        "Brush Twice Daily",
        "Use a non-abrasive toothpaste and soft-bristle brush.",
      ],
      ["🧵", "Floss Daily", "Clean between veneers to prevent gum disease."],
      [
        "☕",
        "Limit Staining Foods",
        "Reduce coffee, red wine, and dark sauces.",
      ],
      [
        "😬",
        "Avoid Biting Hard Objects",
        "Do not bite nails, ice, or hard foods directly.",
      ],
      ["🦷", "Night Guard", "If you grind teeth, wear a custom night guard."],
      ["📅", "Regular Check-ups", "Visit your dentist every 6 months."],
    ];
    for (let i = 0; i < careItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_care_items",
        ["icon", "title", "desc"],
        careItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_cares_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.care-item','items',$3)`,
        [careId, id, i + 1],
      );
    }
    await lnk(careId, "dental-veneers.care");

    // ── 8. PRICING ───────────────────────────────────────────────────────────
    const pricId = await ins(
      c,
      "components_dental_veneers_pricings",
      ["badge", "h_2", "context", "disclaimer"],
      [
        "Transparent Pricing",
        "Dental Veneer Cost in Ho Chi Minh City",
        "Veneer pricing depends on material, number of teeth, and case complexity.",
        "Prices are indicative. Final cost confirmed after clinical examination.",
      ],
    );
    const pricRows = [
      [
        "Composite Veneer",
        "$80–$120",
        "$960–$1,440",
        "Vietnam",
        "1 year",
        false,
      ],
      [
        "Porcelain Veneer (Standard)",
        "$180–$220",
        "$2,160–$2,640",
        "South Korea",
        "5 years",
        false,
      ],
      [
        "Porcelain Veneer (Premium)",
        "$280–$350",
        "$3,360–$4,200",
        "Germany/USA",
        "10 years",
        true,
      ],
      [
        "Emax Veneer",
        "$350–$450",
        "$4,200–$5,400",
        "Switzerland",
        "Lifetime",
        false,
      ],
    ];
    for (let i = 0; i < pricRows.length; i++) {
      const [type, perTooth, pkg, origin, warranty, recommended] = pricRows[i];
      const id = await ins(
        c,
        "components_dental_veneers_pricing_rows",
        ["type", "per_tooth", "package", "origin", "warranty", "recommended"],
        [type, perTooth, pkg, origin, warranty, recommended],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_pricings_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.pricing-row','rows',$3)`,
        [pricId, id, i + 1],
      );
    }
    await lnk(pricId, "dental-veneers.pricing");

    // ── 9. COST FACTORS ──────────────────────────────────────────────────────
    const cfId = await ins(
      c,
      "components_dental_veneers_cost_factors",
      ["badge", "h_2", "subtitle"],
      [
        "Cost Factors",
        "What Affects Veneer Pricing?",
        "Several factors influence the final cost of your veneers.",
      ],
    );
    const cfItems = [
      [
        "💎",
        "Material Quality",
        "Porcelain, Emax, and composite veneers have different price points.",
      ],
      [
        "🔢",
        "Number of Veneers",
        "More veneers = higher total cost; packages available.",
      ],
      [
        "🦷",
        "Case Complexity",
        "Pre-treatment (whitening, gum contouring) may be needed.",
      ],
      [
        "👨‍⚕️",
        "Dentist Expertise",
        "Specialist cosmetic dentists command a premium.",
      ],
    ];
    for (let i = 0; i < cfItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_cost_factor_items",
        ["icon", "title", "desc"],
        cfItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_cost_factors_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.cost-factor-item','items',$3)`,
        [cfId, id, i + 1],
      );
    }
    await lnk(cfId, "dental-veneers.cost-factors");

    // ── 10. WHY VIETNAM ──────────────────────────────────────────────────────
    const wvId = await ins(
      c,
      "components_dental_veneers_why_vietnams",
      ["badge", "h_2", "subtitle"],
      [
        "Why Vietnam",
        "Why Get Veneers in Vietnam?",
        "Vietnam offers world-class cosmetic dentistry at a fraction of Western prices.",
      ],
    );
    const pillars = [
      [
        "💰",
        "Cost Savings",
        "Save 60–70% vs USA/Australia prices without compromising quality.",
      ],
      [
        "🏆",
        "Skilled Specialists",
        "Internationally trained cosmetic dentists with aesthetic expertise.",
      ],
      [
        "🔬",
        "Premium Materials",
        "Same Emax and Cercon materials used in Europe.",
      ],
      [
        "✈️",
        "Dental Tourism",
        "Combine treatment with exploring beautiful Vietnam.",
      ],
    ];
    for (let i = 0; i < pillars.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_pillar_items",
        ["icon", "title", "desc"],
        pillars[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_why_vietnams_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.pillar-item','pillars',$3)`,
        [wvId, id, i + 1],
      );
    }
    const doctors = [
      ["Dr. Nguyễn Hải Bình", "Chief Cosmetic Dentist", "20+"],
      ["Dr. Bùi Huy Chương", "Senior Aesthetic Specialist", "15+"],
    ];
    for (let i = 0; i < doctors.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_doctor_items",
        ["name", "role", "years"],
        doctors[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_why_vietnams_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.doctor-item','doctors',$3)`,
        [wvId, id, i + 1],
      );
    }
    await lnk(wvId, "dental-veneers.why-vietnam");

    // ── 11. TESTIMONIALS ─────────────────────────────────────────────────────
    const testId = await ins(
      c,
      "components_dental_veneers_testimonials_sections",
      ["badge", "h_2"],
      ["Patient Stories", "Real Patient Results"],
    );
    const patients = [
      [
        "Sarah M.",
        "Australia",
        "6 Porcelain Veneers",
        5,
        "My smile has completely transformed. The veneers look so natural — nobody can tell they're not my real teeth!",
      ],
      [
        "James K.",
        "UK",
        "Full Smile Makeover (10 Veneers)",
        5,
        "Incredible results at a fraction of what I would pay back home. The team was professional and made me feel comfortable throughout.",
      ],
      [
        "Linh T.",
        "Vietnam",
        "8 Emax Veneers",
        5,
        "I had severe staining from old antibiotics. The veneers changed my life and my confidence.",
      ],
    ];
    for (let i = 0; i < patients.length; i++) {
      const [name, country, treatment, stars, quote] = patients[i];
      const id = await ins(
        c,
        "components_dental_veneers_testimonial_items",
        ["name", "country", "treatment", "stars", "quote"],
        [name, country, treatment, stars, quote],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_testimonials_sections_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.testimonial-item','patients',$3)`,
        [testId, id, i + 1],
      );
    }
    await lnk(testId, "dental-veneers.testimonials");

    // ── 12. FAQ ──────────────────────────────────────────────────────────────
    const faqId = await ins(
      c,
      "components_dental_veneers_faqs",
      ["badge", "h_2"],
      ["FAQ", "Dental Veneers — Frequently Asked Questions"],
    );
    const faqs = [
      [
        "Are dental veneers permanent?",
        "Veneers are considered irreversible because a thin layer of enamel is removed. However, they can be replaced when they reach end of life (typically 10–20 years).",
      ],
      [
        "Do veneers hurt?",
        "The procedure is performed under local anaesthesia. Most patients experience mild sensitivity for a few days after enamel preparation, which resolves quickly.",
      ],
      [
        "How long do veneers last?",
        "Porcelain veneers last 10–20 years. Composite veneers last 5–7 years. Longevity depends on oral hygiene and lifestyle.",
      ],
      [
        "Can I eat normally with veneers?",
        "Yes, after a short adjustment period. Avoid biting very hard foods (bones, ice) directly with veneers.",
      ],
      [
        "Will my veneers look natural?",
        "Yes. Modern porcelain veneers are designed to match the colour, translucency, and texture of natural teeth — making them virtually undetectable.",
      ],
    ];
    for (let i = 0; i < faqs.length; i++) {
      const id = await ins(
        c,
        "components_dental_veneers_faq_items",
        ["q", "a"],
        faqs[i],
      );
      await c.query(
        `INSERT INTO components_dental_veneers_faqs_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-veneers.faq-item','items',$3)`,
        [faqId, id, i + 1],
      );
    }
    await lnk(faqId, "dental-veneers.faq");

    // ── 13. CTA ──────────────────────────────────────────────────────────────
    const ctaId = await ins(
      c,
      "components_dental_veneers_ctas",
      ["heading", "button_link"],
      ["Ready for Your Dream Smile?", "/contact"],
    );
    await lnk(ctaId, "dental-veneers.cta");

    // ── STRAPI V5: Create companion DRAFT row (published_at = NULL) ───────────
    // Strapi v5 Admin requires BOTH draft and published rows with same document_id
    // Without draft row: Admin throws "fetching draft relations" error
    const draftId = await ins(
      c,
      "dental_veneers_pages",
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
        DOC_ID,
        "en",
        "Dental Veneers",
        "Dental Veneers CMS Page",
        now,
        now,
        null,
      ],
    );
    // Duplicate all cmp links and their components from published row to draft row recursively
    await cloneServicePageDraft(
      c,
      parentId,
      draftId,
      "dental_veneers_pages_cmps",
    );
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] dental-veneers seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}

run();
