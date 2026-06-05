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
    await c.query("DELETE FROM dental_crowns_pages");
    await c.query("DELETE FROM dental_crowns_pages_cmps");

    const parentId = await ins(
      c,
      "dental_crowns_pages",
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
        "cd550a43799f7ec14794b953",
        /* 24-char hex — Strapi v5 compatible */ "en",
        "Dental Crowns",
        "Dental Crowns CMS Page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Parent id", parentId);

    let ord = 1;
    const lnk = (id, type) =>
      link(c, "dental_crowns_pages_cmps", parentId, id, type, ord++);

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    const heroId = await ins(
      c,
      "components_dental_crowns_heroes",
      ["badge", "h_1", "subtitle"],
      [
        "Restorative Dentistry · Dental Crowns",
        "Dental Crowns in Ho Chi Minh City",
        "Zirconia, Emax, and Oro premium crowns — restore damaged, decayed, or broken teeth with clinical-grade materials and aesthetic precision.",
      ],
    );
    await lnk(heroId, "dental-crowns.hero");

    // ── 2. CROWN TYPES ───────────────────────────────────────────────────────
    const ctId = await ins(
      c,
      "components_dental_crowns_crown_types",
      ["badge", "h_2", "subtitle"],
      [
        "Treatment Options",
        "Types of Dental Crowns",
        "Choose the right crown material for your clinical need and aesthetic goal.",
      ],
    );
    const crownTypes = [
      [
        "Zirconia Crown",
        "Full-contour zirconia",
        "10–15 years",
        "Back teeth, high-strength needs",
        JSON.stringify(["Extremely strong", "Metal-free", "Good aesthetics"]),
        JSON.stringify(["Less translucent than Emax"]),
        "$121–$169",
        false,
      ],
      [
        "Emax Crown",
        "Lithium disilicate ceramic",
        "12–20 years",
        "Front teeth, aesthetic cases",
        JSON.stringify([
          "Highest aesthetics",
          "Natural translucency",
          "Biocompatible",
        ]),
        JSON.stringify(["Less suitable for heavy grinders"]),
        "$239",
        false,
      ],
      [
        "Oro Premium Crown (PFM)",
        "Gold-platinum fused to metal",
        "15 years–Lifetime",
        "Full arch, heavy bite forces",
        JSON.stringify([
          "Exceptional durability",
          "Gold alloy biocompatibility",
        ]),
        JSON.stringify(["Less aesthetic than ceramic"]),
        "$369–$881",
        true,
      ],
    ];
    for (let i = 0; i < crownTypes.length; i++) {
      const [
        name,
        material,
        lifespan,
        bestFor,
        pros,
        cons,
        priceRange,
        recommended,
      ] = crownTypes[i];
      const id = await ins(
        c,
        "components_dental_crowns_crown_type_items",
        [
          "name",
          "material",
          "lifespan",
          "best_for",
          "pros",
          "cons",
          "price_range",
          "recommended",
        ],
        [
          name,
          material,
          lifespan,
          bestFor,
          pros,
          cons,
          priceRange,
          recommended,
        ],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_crown_types_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.crown-type-item','items',$3)`,
        [ctId, id, i + 1],
      );
    }
    await lnk(ctId, "dental-crowns.crown-types");

    // ── 3. JOURNEY (PROCEDURE) ───────────────────────────────────────────────
    const jrId = await ins(
      c,
      "components_dental_crowns_journeys",
      ["badge", "h_2", "subtitle"],
      [
        "Procedure",
        "The Dental Crown Procedure: Step by Step",
        "Most patients complete their crown in 2 appointments.",
      ],
    );
    const journeySteps = [
      [
        "01",
        "Examination & X-ray",
        "Comprehensive clinical and radiographic assessment of the tooth.",
      ],
      [
        "02",
        "Tooth Preparation",
        "Crown lengthening if needed. Tooth shaped to receive the crown.",
      ],
      [
        "03",
        "Digital Impression",
        "Intraoral scan taken — no messy impressions.",
      ],
      [
        "04",
        "Temporary Crown",
        "Temporary crown fitted while permanent crown is fabricated.",
      ],
      ["05", "Crown Fitting", "Permanent crown cemented and bite adjusted."],
    ];
    for (let i = 0; i < journeySteps.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_journey_steps",
        ["num", "title", "desc"],
        journeySteps[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_journeys_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.journey-step','steps',$3)`,
        [jrId, id, i + 1],
      );
    }
    await lnk(jrId, "dental-crowns.journey");

    // ── 4. LIFESPAN ──────────────────────────────────────────────────────────
    const lsId = await ins(
      c,
      "components_dental_crowns_lifespans",
      ["badge", "h_2", "subtitle"],
      [
        "Longevity",
        "How Long Do Dental Crowns Last?",
        "Crown longevity depends on material, oral hygiene, and lifestyle.",
      ],
    );
    const lsFactors = [
      [
        "Material Choice",
        "Premium ceramics and gold alloys consistently outlast standard materials.",
        "🏆",
      ],
      [
        "Oral Hygiene",
        "Brushing, flossing, and 6-month cleanings protect the margin.",
        "🪥",
      ],
      [
        "Bite Forces",
        "Heavy grinders benefit from night guards and stronger materials.",
        "😬",
      ],
      [
        "Diet",
        "Avoiding biting hard objects extends crown life significantly.",
        "🥗",
      ],
    ];
    for (let i = 0; i < lsFactors.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_lifespan_factors",
        ["title", "desc", "icon"],
        lsFactors[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_lifespans_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.lifespan-factor','factors',$3)`,
        [lsId, id, i + 1],
      );
    }
    await lnk(lsId, "dental-crowns.lifespan");

    // ── 5. CARE ──────────────────────────────────────────────────────────────
    const careId = await ins(
      c,
      "components_dental_crowns_cares",
      ["badge", "h_2", "subtitle"],
      [
        "Aftercare",
        "Caring for Your Dental Crown",
        "Proper care ensures your crown lasts as long as possible.",
      ],
    );
    const careItems = [
      [
        "🪥",
        "Brush Twice Daily",
        "Use a soft brush at the gumline around the crown margin.",
      ],
      [
        "🧵",
        "Floss Daily",
        "Carefully floss around the crown to prevent margin decay.",
      ],
      [
        "😬",
        "Night Guard if Grinding",
        "Protects crowns from bruxism-related fractures.",
      ],
      [
        "🦷",
        "6-Month Dental Visits",
        "Regular X-rays to monitor the margin and surrounding bone.",
      ],
    ];
    for (let i = 0; i < careItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_care_tip_items",
        ["icon", "title", "desc"],
        careItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_cares_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.care-tip-item','items',$3)`,
        [careId, id, i + 1],
      );
    }
    await lnk(careId, "dental-crowns.care");

    // ── 6. DECISION GUIDE ────────────────────────────────────────────────────
    const dgId = await ins(
      c,
      "components_dental_crowns_decision_guides",
      ["badge", "h_2", "subtitle"],
      [
        "Crown Selector",
        "Which Crown Is Right for You?",
        "Use this guide to understand which material best suits your situation.",
      ],
    );
    const dgRows = [
      ["Visible front tooth, aesthetic priority", "Emax Veneer Crown", "Emax"],
      ["Back molar, high chewing forces", "Full-zirconia crown", "Zirconia"],
      ["Full arch restoration (implant)", "Oro premium PFM", "Oro Premium"],
      ["Budget-conscious, back tooth", "Standard Zirconia", "Zirconia"],
      [
        "Bruxism (teeth grinding)",
        "Oro or high-strength Zirconia",
        "Zirconia / Oro",
      ],
    ];
    for (let i = 0; i < dgRows.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_decision_rows",
        ["situation", "recommendation", "crown_type"],
        dgRows[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_decision_guides_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.decision-row','rows',$3)`,
        [dgId, id, i + 1],
      );
    }
    await lnk(dgId, "dental-crowns.decision-guide");

    // ── 7. WHY CHOOSE US ─────────────────────────────────────────────────────
    const wcId = await ins(
      c,
      "components_dental_crowns_why_chooses",
      ["badge", "h_2", "subtitle"],
      [
        "Why Choose Us",
        "Why Choose SG International Dental for Crowns?",
        "Premium materials, expert craftsmanship, and transparent pricing.",
      ],
    );
    const wcItems = [
      [
        "🏅",
        "15+ Years of Crown Excellence",
        "Over 5,000 crowns placed with outstanding long-term outcomes.",
      ],
      [
        "🔬",
        "In-House Digital Lab",
        "CAD/CAM technology for same-day or next-day crown delivery.",
      ],
      [
        "💎",
        "Certified Premium Materials",
        "Only internationally certified ceramics from Germany, Italy, and Switzerland.",
      ],
      [
        "💰",
        "Transparent Pricing",
        "Full cost confirmation in writing before any procedure begins.",
      ],
    ];
    for (let i = 0; i < wcItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_why_choose_items",
        ["icon", "title", "desc"],
        wcItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_why_chooses_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.why-choose-item','items',$3)`,
        [wcId, id, i + 1],
      );
    }
    await lnk(wcId, "dental-crowns.why-choose");

    // ── 8. FAQ ───────────────────────────────────────────────────────────────
    const faqId = await ins(
      c,
      "components_dental_crowns_faqs",
      ["badge", "h_2"],
      ["FAQ", "Dental Crowns — Frequently Asked Questions"],
    );
    const faqs = [
      [
        "How long does a dental crown procedure take?",
        "A standard crown requires two appointments 1–2 weeks apart. Using our in-house CAD/CAM system, some crowns can be delivered the same day.",
      ],
      [
        "Does getting a crown hurt?",
        "The procedure is performed under local anaesthesia. Post-procedure sensitivity usually resolves within 1–2 weeks.",
      ],
      [
        "How long do dental crowns last?",
        "Zirconia: 10–15 years. Emax: 12–20 years. Oro premium crowns: 15 years to lifetime with proper care.",
      ],
      [
        "Can a crown fall off?",
        "Properly cemented crowns rarely fall off. If this occurs, contact our clinic immediately — we will re-cement it.",
      ],
      [
        "Do I need a root canal before a crown?",
        "Not always. A crown is needed when decay or damage is extensive. A root canal is only required if the pulp is infected.",
      ],
    ];
    for (let i = 0; i < faqs.length; i++) {
      const id = await ins(
        c,
        "components_dental_crowns_faq_items",
        ["q", "a"],
        faqs[i],
      );
      await c.query(
        `INSERT INTO components_dental_crowns_faqs_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-crowns.faq-item','questions',$3)`,
        [faqId, id, i + 1],
      );
    }
    await lnk(faqId, "dental-crowns.faq");

    // ── 9. CTA ───────────────────────────────────────────────────────────────
    const ctaId = await ins(
      c,
      "components_dental_crowns_ctas",
      ["heading", "button_link"],
      ["Restore Your Tooth Today", "/contact"],
    );
    await lnk(ctaId, "dental-crowns.cta");

    const draftId = await ins(
      c,
      "dental_crowns_pages",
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
        "cd550a43799f7ec14794b953",
        "en",
        "Dental Crowns",
        "Dental Crowns CMS Page",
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
      "dental_crowns_pages_cmps",
    );
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] dental-crowns seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}
run();
