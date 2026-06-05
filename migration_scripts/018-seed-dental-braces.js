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
const DOC_ID = "3af65ebaccfc7aa5172856e9"; // 24-char hex — Strapi v5 compatible;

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
    await c.query("DELETE FROM dental_braces_pages");
    await c.query("DELETE FROM dental_braces_pages_cmps");

    const parentId = await ins(
      c,
      "dental_braces_pages",
      [
        "document_id",
        "locale",
        "title",
        "description",
        "created_at",
        "updated_at",
        "published_at",
      ],
      [DOC_ID, "en", "Dental Braces", "Dental Braces CMS Page", now, now, now],
    );
    console.log("[OK] Parent id", parentId);

    let ord = 1;
    const lnk = (id, type) =>
      link(c, "dental_braces_pages_cmps", parentId, id, type, ord++);

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    const heroId = await ins(
      c,
      "components_dental_braces_heroes",
      ["badge", "h_1", "subtitle"],
      [
        "Orthodontics · Smile Alignment",
        "Dental Braces in Ho Chi Minh City",
        "Metal, ceramic, self-ligating, and clear aligner options — expertly fitted by our orthodontic specialists.",
      ],
    );
    await lnk(heroId, "dental-braces.hero");

    // ── 2. WHAT ARE BRACES ───────────────────────────────────────────────────
    const wabId = await ins(
      c,
      "components_dental_braces_what_are_braces",
      ["badge", "h_2", "body"],
      [
        "Orthodontics",
        "What Are Dental Braces?",
        "Dental braces are orthodontic devices that gradually straighten and align teeth by applying continuous pressure over time. They correct misalignment, overcrowding, underbites, overbites, and crossbites — improving both function and aesthetics. Modern braces are more comfortable and discreet than ever.",
      ],
    );
    await lnk(wabId, "dental-braces.what-are-braces");

    // ── 3. BRACES TYPES ──────────────────────────────────────────────────────
    const btId = await ins(
      c,
      "components_dental_braces_braces_types",
      ["badge", "h_2", "subtitle"],
      [
        "Treatment Options",
        "Types of Dental Braces",
        "Choosing the right type depends on your case complexity, lifestyle, and budget.",
      ],
    );
    const types = [
      [
        "🔩",
        "Metal Braces",
        "Traditional & Effective",
        "The most common type — highly effective for all case severities.",
        JSON.stringify([
          "Most affordable",
          "Fastest treatment",
          "Handles complex cases",
        ]),
        JSON.stringify(["Visible", "Some discomfort"]),
        "$800–$1,500",
        "12–24 months",
        "sky",
      ],
      [
        "🪨",
        "Ceramic Braces",
        "Aesthetic & Powerful",
        "Tooth-coloured brackets that blend with natural teeth.",
        JSON.stringify(["Less visible", "Same effectiveness as metal"]),
        JSON.stringify(["Slightly more expensive", "Can stain"]),
        "$1,200–$2,000",
        "12–24 months",
        "amber",
      ],
      [
        "⚙️",
        "Self-Ligating",
        "Faster & Comfortable",
        "No elastic ties — special clips reduce friction.",
        JSON.stringify([
          "Fewer adjustments",
          "Faster treatment",
          "More hygienic",
        ]),
        JSON.stringify(["Higher cost"]),
        "$1,500–$2,500",
        "10–20 months",
        "violet",
      ],
      [
        "💎",
        "Clear Aligners",
        "Invisible & Removable",
        "Custom clear trays that are virtually invisible.",
        JSON.stringify([
          "Virtually invisible",
          "Removable for eating",
          "Most comfortable",
        ]),
        JSON.stringify([
          "Not suitable for complex cases",
          "Requires discipline",
        ]),
        "$2,000–$4,000",
        "12–18 months",
        "emerald",
      ],
    ];
    for (let i = 0; i < types.length; i++) {
      const [
        icon,
        title,
        subtitle,
        desc,
        pros,
        cons,
        priceRange,
        duration,
        accentColor,
      ] = types[i];
      const id = await ins(
        c,
        "components_dental_braces_brace_type_items",
        [
          "icon",
          "title",
          "subtitle",
          "desc",
          "pros",
          "cons",
          "price_range",
          "duration",
          "accent_color",
        ],
        [
          icon,
          title,
          subtitle,
          desc,
          pros,
          cons,
          priceRange,
          duration,
          accentColor,
        ],
      );
      await c.query(
        `INSERT INTO components_dental_braces_braces_types_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.brace-type-item','items',$3)`,
        [btId, id, i + 1],
      );
    }
    await lnk(btId, "dental-braces.braces-types");

    // ── 4. CONDITIONS ────────────────────────────────────────────────────────
    const condId = await ins(
      c,
      "components_dental_braces_conditions",
      ["badge", "h_2", "subtitle"],
      [
        "Indications",
        "Conditions Braces Can Treat",
        "Braces address a wide range of orthodontic problems.",
      ],
    );
    const conditions = [
      ["Crowded Teeth", "When teeth overlap or are too close together."],
      [
        "Gapped Teeth",
        "Spaces between teeth due to missing teeth or jaw size.",
      ],
      ["Overbite", "Upper front teeth excessively overlap the lower teeth."],
      ["Underbite", "Lower teeth protrude in front of upper teeth."],
      ["Crossbite", "Upper and lower teeth don't align properly side to side."],
      ["Open Bite", "Upper and lower front teeth don't meet when biting."],
    ];
    for (let i = 0; i < conditions.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_condition_items",
        ["title", "desc"],
        conditions[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_conditions_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.condition-item','items',$3)`,
        [condId, id, i + 1],
      );
    }
    await lnk(condId, "dental-braces.conditions");

    // ── 5. PROCESS ───────────────────────────────────────────────────────────
    const procId = await ins(
      c,
      "components_dental_braces_processes",
      ["badge", "h_2", "subtitle"],
      [
        "Treatment Journey",
        "The Braces Treatment Process",
        "What to expect from consultation to your final result.",
      ],
    );
    const steps = [
      [
        "01",
        "Initial Consultation",
        "X-rays, photos, and impressions taken. Treatment plan discussed.",
      ],
      [
        "02",
        "Braces Fitting",
        "Brackets bonded to teeth. Wires threaded and secured.",
      ],
      [
        "03",
        "Regular Adjustments",
        "Monthly visits to tighten wires and monitor progress.",
      ],
      [
        "04",
        "Removal & Retainers",
        "Braces removed, retainers fitted to maintain alignment.",
      ],
    ];
    for (let i = 0; i < steps.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_process_steps",
        ["num", "title", "desc"],
        steps[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_processes_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.process-step','steps',$3)`,
        [procId, id, i + 1],
      );
    }
    await lnk(procId, "dental-braces.process");

    // ── 6. DURATION ──────────────────────────────────────────────────────────
    const durId = await ins(
      c,
      "components_dental_braces_durations",
      ["badge", "h_2", "subtitle"],
      [
        "Treatment Timeline",
        "How Long Do Braces Take?",
        "Treatment duration varies by case complexity and type.",
      ],
    );
    const durRows = [
      ["Mild Cases", "6–12 months", "Minor crowding or spacing issues."],
      [
        "Moderate Cases",
        "12–18 months",
        "Multiple teeth requiring realignment.",
      ],
      [
        "Complex Cases",
        "18–30 months",
        "Severe bite issues requiring comprehensive treatment.",
      ],
    ];
    for (let i = 0; i < durRows.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_duration_rows",
        ["type", "duration", "factors"],
        durRows[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_durations_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.duration-row','rows',$3)`,
        [durId, id, i + 1],
      );
    }
    await lnk(durId, "dental-braces.duration");

    // ── 7. WHY US ────────────────────────────────────────────────────────────
    const wuId = await ins(
      c,
      "components_dental_braces_why_us",
      ["badge", "h_2", "subtitle"],
      [
        "Why Choose Us",
        "Why Choose SG International Dental for Braces?",
        "Expert care, modern technology, and transparent pricing.",
      ],
    );
    const wuItems = [
      [
        "🎓",
        "Board-Certified Orthodontists",
        "Internationally trained specialists with 15+ years experience.",
      ],
      [
        "📱",
        "Digital Treatment Planning",
        "3D scanning and digital simulation before treatment begins.",
      ],
      [
        "💰",
        "Transparent Pricing",
        "All costs disclosed upfront — no hidden fees.",
      ],
      [
        "🌍",
        "English-Speaking Team",
        "Comfortable treatment for international patients.",
      ],
    ];
    for (let i = 0; i < wuItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_why_us_items",
        ["icon", "title", "desc"],
        wuItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_why_us_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.why-us-item','items',$3)`,
        [wuId, id, i + 1],
      );
    }
    await lnk(wuId, "dental-braces.why-us");

    // ── 8. CARE ──────────────────────────────────────────────────────────────
    const careId = await ins(
      c,
      "components_dental_braces_cares",
      ["badge", "h_2", "subtitle"],
      [
        "Oral Care",
        "Caring for Your Braces",
        "Good hygiene is essential during orthodontic treatment.",
      ],
    );
    const careItems = [
      [
        "🪥",
        "Brush After Every Meal",
        "Use a soft brush and clean around each bracket.",
      ],
      [
        "🧵",
        "Floss Daily",
        "Use a floss threader or water flosser to clean under wires.",
      ],
      [
        "🍬",
        "Avoid Sticky Foods",
        "Caramel, gum, and hard candy can break brackets.",
      ],
      [
        "💧",
        "Rinse with Fluoride Mouthwash",
        "Strengthens enamel during treatment.",
      ],
    ];
    for (let i = 0; i < careItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_care_tip_items",
        ["icon", "title", "desc"],
        careItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_cares_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.care-tip-item','items',$3)`,
        [careId, id, i + 1],
      );
    }
    await lnk(careId, "dental-braces.care");

    // ── 9. FAQ ───────────────────────────────────────────────────────────────
    const faqId = await ins(
      c,
      "components_dental_braces_faqs",
      ["badge", "h_2"],
      ["FAQ", "Braces FAQ"],
    );
    const faqs = [
      [
        "Are braces painful?",
        "There is some discomfort for 2–3 days after each adjustment, but it is manageable with over-the-counter pain relievers.",
      ],
      [
        "Can adults get braces?",
        "Absolutely. Orthodontic treatment is effective at any age. Many adults choose clear aligners for discretion.",
      ],
      [
        "How much do braces cost in Vietnam?",
        "Depending on type: metal braces $800–$1,500, ceramic $1,200–$2,000, clear aligners $2,000–$4,000.",
      ],
      [
        "Do I need to wear retainers after?",
        "Yes. Retainers are essential to maintain your results. Most patients wear them nightly long-term.",
      ],
    ];
    for (let i = 0; i < faqs.length; i++) {
      const id = await ins(
        c,
        "components_dental_braces_faq_items",
        ["q", "a"],
        faqs[i],
      );
      await c.query(
        `INSERT INTO components_dental_braces_faqs_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-braces.faq-item','questions',$3)`,
        [faqId, id, i + 1],
      );
    }
    await lnk(faqId, "dental-braces.faq");

    // ── 10. CTA ──────────────────────────────────────────────────────────────
    const ctaId = await ins(
      c,
      "components_dental_braces_ctas",
      ["heading", "button_link"],
      ["Start Your Smile Journey Today", "/contact"],
    );
    await lnk(ctaId, "dental-braces.cta");

    const draftId = await ins(
      c,
      "dental_braces_pages",
      [
        "document_id",
        "locale",
        "title",
        "description",
        "created_at",
        "updated_at",
        "published_at",
      ],
      [DOC_ID, "en", "Dental Braces", "Dental Braces CMS Page", now, now, null],
    );
    // Duplicate all cmp links and their components recursively
    await cloneServicePageDraft(
      c,
      parentId,
      draftId,
      "dental_braces_pages_cmps",
    );
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] dental-braces seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}
run();
