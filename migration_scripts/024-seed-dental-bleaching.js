#!/usr/bin/env node
/**
 * 024-seed-dental-bleaching.js
 * Seeds the Dental Bleaching service page using data from dental-bleaching.tsx.
 */
"use strict";
const { Client } = require("pg");
const { cloneServicePageDraft } = require("./draft-cloner");
const crypto = require("crypto");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const now = new Date().toISOString();

// Deterministic ID for dental-bleaching
const DOC_ID = crypto
  .createHash("sha256")
  .update("dental-bleaching-v1")
  .digest("hex")
  .slice(0, 24);

async function ins(c, tbl, cols, vals) {
  if (!cols || cols.length === 0) {
    const { rows } = await c.query(
      `INSERT INTO "${tbl}" DEFAULT VALUES RETURNING id`,
    );
    return rows[0].id;
  }
  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO "${tbl}" (${quoted}) VALUES (${ph}) RETURNING id`,
    vals,
  );
  return rows[0].id;
}

async function link(c, tbl, entityId, cmpId, cmpType, field, order) {
  await c.query(
    `INSERT INTO "${tbl}" (entity_id, cmp_id, component_type, field, "order") VALUES ($1,$2,$3,$4,$5)`,
    [entityId, cmpId, cmpType, field, order],
  );
}

const PAGE_DATA = {
  hero: {
    badge: "Clinically Verified · ADA-Aligned Protocols",
    titleHighlight: "Dental Bleaching Professional Teeth Whitening That Lasts",
    subtitle:
      "Discover clinically proven dental bleaching options — in-office, at-home, and combination treatments. Evidence-based care for lasting, brighter results.",
  },
  whatIsBleaching: {
    title: "What Is Dental Bleaching?",
    shortDef:
      "A clinically supervised procedure that uses peroxide to safely lighten both surface and deep-set tooth discoloration.",
    body: "Dental bleaching is a professionally supervised procedure that uses hydrogen peroxide or carbamide peroxide to oxidize organic chromophores embedded in tooth enamel and dentin, lightening intrinsic and extrinsic discoloration. In-office treatments use 25–40% hydrogen peroxide; at-home systems use 10–22% carbamide peroxide. Results are clinically documented to last 6 months to 2 years.",
    readMore: [
      {
        value:
          "Tooth whitening has remained the #1 aesthetic patient request for over a decade — driven by how directly a brighter smile impacts perceived confidence and self-image, according to surveys by the American Academy of Cosmetic Dentistry.",
      },
      {
        value:
          "Hydrogen peroxide whitens teeth by oxidizing organic pigments in enamel and dentin. Active oxygen species permeate enamel prisms and reach the dentin, breaking down pigment molecules into smaller, lighter compounds that reflect significantly less color.",
      },
      {
        value:
          "Dental bleaching is not the same as professional prophylaxis. Polishing and whitening toothpastes act mechanically on extrinsic surface deposits. Bleaching penetrates tooth structure to treat intrinsic discoloration that no toothbrush or polishing cup can reach.",
      },
    ],
    highlights: [
      { label: "In-Office Concentration", value: "25 – 40% Hydrogen Peroxide" },
      { label: "At-Home Concentration", value: "10 – 22% Carbamide Peroxide" },
      { label: "Typical Longevity", value: "6 months – 2 years" },
    ],
    note: "Important: bleaching lightens natural tooth structure only. Crowns, veneers, and composite fillings will not change colour.",
  },
  discolorationTypes: {
    badge: "Types of Tooth Discoloration",
    title: "Understanding Extrinsic vs Intrinsic Stains",
    subtitle:
      "Understanding the type of discoloration guides treatment selection and helps set accurate patient expectations.",
    extrinsic: {
      title: "Extrinsic Stains",
      causes: [
        "Coffee, tea, and red wine",
        "Tobacco and smoking",
        "Chromogenic foods and beverages",
        "Poor oral hygiene",
      ],
      treatment:
        "Extrinsic stains form on the enamel surface and are primarily driven by lifestyle and environmental factors — including tobacco use, exposure to metal salts, or the consumption of highly pigmented foods and beverages such as red wine, coffee, tea, or cola drinks. These stains respond well to both professional prophylaxis and bleaching.",
    },
    intrinsic: {
      title: "Intrinsic Stains",
      causes: [
        "Tetracycline antibiotic use in childhood",
        "Fluorosis (excessive fluoride)",
        "Trauma to the tooth pulp",
        "Ageing and enamel thinning",
      ],
      treatment:
        "Intrinsic stains originate within the enamel or dentin and require chemical bleaching. Causes include systemic or genetic disorders, tetracycline exposure, and dental fluorosis. With age, enamel thins and becomes more translucent — allowing the yellower dentin to show through. Tetracycline stains can be diminished with bleaching, but treatment may require three to four months of nightly use on average.",
    },
    callout:
      "Not sure which type you have? Our dentists assess your stain profile before recommending any treatment.",
    limitation:
      "Only natural teeth can be whitened — tooth-colored restorations including crowns or implants will not be affected by the bleaching agent, and treatment could result in color differences between natural teeth and restorations.",
  },
  treatmentOptions: {
    badge: "Treatment Options",
    title: "Choose the Right Whitening Protocol",
    options: [
      {
        icon: "Zap",
        title: "In-Office Bleaching",
        bestFor:
          "Patients seeking immediate results before an event, or those with significant intrinsic discoloration requiring professional-strength agents.",
        time: "Up to 30 mins (power bleaching) or 1–3 sessions",
        concentration: "18–40% hydrogen peroxide",
        summary: [
          'In-office bleaching delivers the fastest visible results and is performed entirely under clinical supervision. In-office whitening treatment may involve application of a peroxide-containing gel, used with or without a light intended to accelerate and enhance the bleaching process, known as a light-activated system. Another in-office procedure known as "power bleaching" uses concentrated solutions of hydrogen peroxide in water, which may be applied for up to 30 minutes.',
          "Clinical evidence supports the effectiveness of this approach across concentration levels. A randomized double-blind controlled trial published in 2024 (ClinicalTrials.gov registration NCT06700434) evaluated in-office tooth-bleaching procedures using 18%, 25%, and 40% hydrogen peroxide in 54 participants, measuring tooth color with a VITA Easy Shade V spectrophotometer at baseline, after each session, and at a 6-month follow-up. The findings confirm that clinically significant color change is achievable across all three concentration levels, with lower concentrations offering reduced sensitivity.",
        ],
        accentColor: "sky",
      },
      {
        icon: "Droplets",
        title: "At-Home Bleaching with Custom Trays",
        bestFor:
          "Patients who prefer gradual whitening, are managing mild to moderate intrinsic staining, or who want a maintenance protocol.",
        time: "2-10 hours daily, 6-28 days",
        concentration: "10–38% carbamide peroxide",
        summary: [
          "Dentist-supervised at-home bleaching uses custom-fabricated trays to deliver professional-grade bleaching gel precisely and safely. Peroxide concentration in at-home systems typically ranges from 10% to 38% carbamide peroxide, and treatment times are dictated primarily by the concentration used. A systematic review found daily treatment times ranging from 2 to 10 hours for periods of 6 to 28 days.",
          "Custom trays are critical to this method's safety profile: they minimize gingival contact with the gel, reducing the risk of soft-tissue irritation. Over-the-counter tray products lack this precision fit, which is a clinically relevant difference.",
        ],
        accentColor: "indigo",
      },
      {
        icon: "Sparkles",
        title: "Combination Therapy",
        bestFor:
          "Patients with significant discoloration or who prioritize long-term stability.",
        time: "In-office session + at-home maintenance",
        concentration: "Combined protocol",
        summary: [
          "For patients with significant discoloration or who prioritize long-term stability, a combination approach — beginning with in-office bleaching and maintaining results with a custom home-tray kit — is supported by clinical evidence. A comparative study found that an OTC bleaching technique took 16 days to achieve the whitening level of a seven-day at-home tray system and a one-day in-office procedure. Combination therapy maximizes both immediate impact and result longevity.",
        ],
        accentColor: "violet",
      },
      {
        icon: "ShieldCheck",
        title: "Non-Vital (Internal) Bleaching",
        bestFor: "Individual teeth discolored following root canal treatment.",
        time: "Separate clinical evaluation",
        concentration:
          "Carbamide peroxide, hydrogen peroxide, or sodium perborate",
        summary: [
          "For individual teeth discolored following root canal treatment, intracoronal bleaching addresses discoloration from within. Whitening of non-vital discolored teeth may be performed through intracoronal bleaching, a procedure that uses carbamide peroxide, hydrogen peroxide, or sodium perborate to provide adequate internal bleaching. In rare instances, non-vital tooth bleaching has been associated with reports of external cervical resorption, but the overall incidence of this adverse effect is not considered common. This option requires separate clinical evaluation.",
        ],
        accentColor: "emerald",
      },
    ],
    comparisonTable: [
      {
        method: "In-Office",
        agent: "H₂O₂ 18–40%",
        time: "1–2 sessions, 20–60 min each",
        timeline: "Immediate",
        sensitivity: "Mild–Moderate",
      },
      {
        method: "At-Home (Custom Trays)",
        agent: "CP 10–22% / H₂O₂ up to 38%",
        time: "2–10 hrs/day × 6–28 days",
        timeline: "2 – 4 weeks",
        sensitivity: "Mild, transient",
      },
      {
        method: "Combination",
        agent: "Both",
        time: "Varies",
        timeline: "1–4 weeks",
        sensitivity: "Mild",
      },
      {
        method: "Internal (Non-Vital)",
        agent: "CP / H₂O₂ / Sodium Perborate",
        time: "Multiple clinical visits",
        timeline: "2 – 6 weeks",
        sensitivity: "Minimal",
      },
      {
        method: "OTC Strips/Gels",
        agent: "H₂O₂ / CP (low concentration)",
        time: "As directed on label",
        timeline: "4 – 6+ weeks",
        sensitivity: "Mild",
      },
    ],
  },
  safety: {
    badge: "Safety Verified",
    title: "Safety, Side Effects & Contraindications",
    subtitle:
      "Dental bleaching is well-established as safe when performed under professional supervision, but patients benefit from accurate information about documented side effects.",
    reassurance:
      "All side effects discussed here are clinically documented as transient and manageable with proper professional supervision.",
    items: [
      {
        title: "Tooth Sensitivity",
        icon: "Smile",
        content:
          "The most common side effect. Temporary dentinal hypersensitivity occurs due to penetration of bleaching agents through enamel. Typically resolves within 24–72 hours post-treatment. Managed with desensitising toothpastes, fluoride applications, or reduced treatment frequency.",
      },
      {
        title: "Gingival Irritation",
        icon: "Heart",
        content:
          "Soft tissue contact with high-concentration peroxide can cause transient gingival blanching and soreness. Mitigated by precise tray margins, gingival barriers in office treatments, and proper at-home instructions.",
      },
      {
        title: "Carcinogenicity",
        icon: "Shield",
        content:
          "Hydrogen peroxide is classified by IARC as a possible carcinogen (Group 3 — no confirmed human evidence). At concentrations used in dental bleaching, under professional supervision, current evidence does not support a cancer risk. Periodic professional review is standard practice.",
      },
      {
        title: "Effect on Restorations",
        icon: "Palette",
        content:
          "Crowns, veneers, porcelain, and composite restorations are not affected by bleaching agents. Colour mismatching after bleaching is possible if restorations were shade-matched to the pre-bleaching shade. New restorations should ideally be placed 2–4 weeks after bleaching.",
      },
      {
        title: "Principal Contraindications",
        icon: "X",
        content:
          "Pregnancy and lactation; patients under 16 (immature pulp risk); severe tooth sensitivity or active caries; known peroxide allergy; unrealistic patient expectations. Full examination must precede any whitening protocol.",
      },
      {
        title: "OTC and DIY Approaches",
        icon: "AlertTriangle",
        content:
          "Over-the-counter whitening strips and DIY kits lack the custom-fit tray, individualised concentration selection, and pre-treatment examination of professional systems. They carry higher risk of gingival irritation and uneven results with no clinical oversight.",
      },
    ],
  },
  preTreatment: {
    badge: "Pre-Treatment Examination",
    title: "No Bleaching Without a Comprehensive Examination",
    subtitle:
      "A thorough clinical examination is the standard of care before initiating any bleaching protocol. Absence of this step is the single most common reason DIY outcomes fail.",
    steps: [
      {
        num: "01",
        title: "Consultation",
        desc: "Review patient history, medications, allergies, and sensitivity. Assess patient expectations and perception of discoloration.",
      },
      {
        num: "02",
        title: "Oral Health Assessment",
        desc: "Clinical exam with radiographs where appropriate. Identify caries, gingival disease, exposed dentin, or existing restorations that may affect outcomes.",
      },
      {
        num: "03",
        title: "Treatment Planning",
        desc: "Determine stain type, select appropriate bleaching protocol, concentration, and contact time. Identify restorations that will not respond to bleaching.",
      },
      {
        num: "04",
        title: "Procedure",
        desc: "Administer professional bleaching under clinical supervision with ongoing monitoring of soft tissue and sensitivity response.",
      },
    ],
  },
  results: {
    badge: "Results & Longevity",
    title: "What to Expect After Professional Bleaching",
    disclaimer:
      "Results vary. Individual outcomes depend on original shade, stain type, treatment protocol, and post-treatment habits.",
    points: [
      "Professional bleaching produces measurable, clinically significant results.",
      "In-office bleaching delivers instant visible change in a single session.",
      "At-home trays produce visible improvement within 2–4 weeks of daily use.",
      "Coffee, red wine, and tobacco are the major factors accelerating re-staining.",
      "Maintenance trays and periodic top-ups can extend results to 1–2 years.",
      "Overuse or unsupervised bleaching can cause irreversible enamel damage.",
    ],
    timeline: [
      { label: "OTC Strips", shade: 1, weeks: "4–6 weeks", pct: 35 },
      { label: "At-Home Trays", shade: 3, weeks: "2–4 weeks", pct: 62 },
      { label: "In-Office", shade: 5, weeks: "1 session", pct: 85 },
      { label: "Combination", shade: 7, weeks: "Best outcome", pct: 100 },
    ],
  },
  comparison: {
    badge: "Professional vs OTC",
    title: "Why Choose Professional Bleaching?",
    subtitle:
      "The marketplace is saturated with over-the-counter whitening products. The clinical evidence, however, draws a clear distinction between supervised professional bleaching and unsupervised OTC approaches on every meaningful metric.",
    rows: [
      {
        feature: "Concentration & Penetration",
        pro: "In-office agents use hydrogen peroxide at 18–40% — multiples of what OTC products are permitted. Higher concentrations, managed by a trained clinician, achieve deeper penetration and faster, more predictable results.",
        otc: "Low-concentration agents (typically ≤10% HP equivalent) produce slower, less predictable shade change with limited enamel penetration.",
      },
      {
        feature: "Custom-Fit Delivery",
        pro: "Custom trays fabricated by a dental office ensure precise gel placement and minimise peroxide contact with gingival tissue, reducing the primary source of soft-tissue irritation.",
        otc: "Ill-fitting generic trays allow gel leakage onto gingival tissue, increasing irritation risk and reducing uniform contact with all tooth surfaces.",
      },
      {
        feature: "Clinical Oversight",
        pro: "A dentist can identify contraindications, manage sensitivity responses, and adjust the protocol in real time. Pre-treatment examination is standard of care.",
        otc: "No clinical assessment. Contraindications go undetected. Side effects are self-managed with no professional guidance.",
      },
      {
        feature: "Time Efficiency",
        pro: "An in-office procedure achieves in one session what a seven-day at-home tray system or a 16-day OTC technique requires. For patients valuing their time, professional treatment is the practical and clinical advantage.",
        otc: "OTC bleaching techniques took 16 days to achieve the whitening level of a seven-day at-home tray system and a one-day in-office procedure.",
      },
    ],
  },
  faq: [
    {
      q: "What is the best whitening option if I have sensitive teeth?",
      a: "At-home bleaching with custom trays using a lower-concentration carbamide peroxide gel (10–16%) is typically the most appropriate option. Lower concentration means slower results but significantly less sensitivity. Desensitising toothpaste and reduced contact time further help manage discomfort. Inform your dentist of your sensitivity history before starting any protocol.",
    },
    {
      q: "How long does professional bleaching actually last?",
      a: "Results from professional bleaching typically last 6 months to 2 years, depending on your diet, oral hygiene, and lifestyle factors. Coffee, red wine, and tobacco are the primary accelerators of re-staining. Periodic at-home maintenance sessions using your custom trays can significantly extend the outcome.",
    },
    {
      q: "Can I whiten my teeth if I have crowns or fillings?",
      a: "Bleaching agents do not change the colour of crowns, veneers, composite fillings, or other dental restorations. Only natural tooth structure responds. If you have existing restorations in visible positions, your dentist will advise whether replacement after bleaching makes clinical sense, or flag the risk of a colour mismatch.",
    },
    {
      q: "Is professional bleaching safe for my enamel?",
      a: "Yes, when performed under supervision at appropriate concentrations and contact times. Current evidence supports the safety of ADA-recommended protocols. Problems occur with overuse, excessively high concentrations, or lack of prior examination. That is why a pre-treatment assessment by a licensed dentist is non-negotiable.",
    },
    {
      q: "How many in-office sessions will I need?",
      a: "For most patients with extrinsic staining, one to two in-office sessions of 60–90 minutes each achieve satisfactory whitening. Patients with more pronounced intrinsic discoloration or higher shade-change goals may require three sessions, potentially combined with an at-home tray protocol for the best outcome.",
    },
    {
      q: "Can tetracycline-stained teeth be bleached?",
      a: "Tetracycline staining is the most challenging type to treat with bleaching. Mild cases may respond to prolonged at-home protocols over 4–6 months. Moderate and severe tetracycline staining usually does not achieve satisfactory results with bleaching alone — your dentist may discuss alternative approaches such as veneers or crowns.",
    },
  ],
  clinic: {
    badge: "Clinical Standards",
    title: "Clinical Standards You Can Trust",
    subtitle:
      "Our bleaching protocols are developed in alignment with guidelines from the American Dental Association (ADA), the American Academy of Cosmetic Dentistry (AACD), and peer-reviewed literature indexed in PubMed and the Cochrane Database of Systematic Reviews.",
    doctorByline: {
      label: "Written & Reviewed by",
      name: "Our Clinical Dental Team",
      credentials:
        "BDS · AACD-Affiliated · Licensed Dental Practitioners (Vietnam MOH)",
    },
    clinicalDescription: [
      "Our dental bleaching protocols are developed in alignment with clinical guidelines published by the American Dental Association (ADA), the American Academy of Cosmetic Dentistry (AACD), and peer-reviewed literature indexed in PubMed and the Cochrane Database of Systematic Reviews.",
      "Every bleaching case at our clinic begins with a comprehensive pre-treatment examination. Treatment plans are individualized — we do not offer a one-size-fits-all approach.",
      "Our dentists are available to discuss your stain type, existing restorations, sensitivity history, and long-term maintenance goals before any procedure begins.",
    ],
    credentials: [
      "Dentists with advanced training in cosmetic and restorative dentistry",
      "Modern dental technology and light-curing equipment",
      "Patient-centred approach with personalised shade assessment",
      "Transparent pricing — no hidden fees",
      "International patient support and multilingual staff",
      "5-star patient satisfaction rating across 1,000+ bleaching cases",
    ],
    reviews: [
      {
        name: "Sarah M.",
        country: "Australia",
        stars: 5,
        text: "Absolutely worth every dollar. My teeth are three shades lighter and I had zero pain during the procedure.",
      },
      {
        name: "Tom B.",
        country: "United Kingdom",
        stars: 5,
        text: "The pre-treatment exam gave me enormous confidence. They identified a sensitivity issue and adjusted the protocol perfectly.",
      },
      {
        name: "Linh N.",
        country: "Vietnam",
        stars: 5,
        text: "The team explained every step clearly in both English and Vietnamese. Professional and modern equipment.",
      },
    ],
    disclaimer:
      "Content on this page has been reviewed by a licensed dental professional. It is provided for informational purposes and does not substitute for a clinical consultation. Individual results vary.",
  },
  cta: {
    title: "Ready to Start Your Dental Bleaching Journey?",
    trust: "ADA-Aligned · Clinically Verified · Board-Certified Dentists",
  },
};

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[OK] Connected to PostgreSQL");

  await c.query("BEGIN");
  try {
    // Drop incorrect polymorphic foreign key constraint if it exists
    await c.query(
      "ALTER TABLE dental_bleachings_cmps DROP CONSTRAINT IF EXISTS dental_bleachings_cmps_cmp_id_fkey",
    );

    // Drop incorrect unique constraint on document_id if it exists
    await c.query(
      "ALTER TABLE dental_bleachings DROP CONSTRAINT IF EXISTS dental_bleachings_document_id_key",
    );
    await c.query("DROP INDEX IF EXISTS dental_bleachings_document_id_key");

    // Clean existing records
    await c.query("DELETE FROM dental_bleachings");
    await c.query("DELETE FROM dental_bleachings_cmps");

    // Create published row
    const parentId = await ins(
      c,
      "dental_bleachings",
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
        "Dental Bleaching",
        "Dental Bleaching service page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Created published parent row with id", parentId);

    let ord = 1;
    const lnk = (cmpId, type) =>
      link(c, "dental_bleachings_cmps", parentId, cmpId, type, "layout", ord++);

    // 1. HERO
    const heroId = await ins(
      c,
      "components_dental_bleaching_heroes",
      ["badge", "title_highlight", "subtitle"],
      [
        PAGE_DATA.hero.badge,
        PAGE_DATA.hero.titleHighlight,
        PAGE_DATA.hero.subtitle,
      ],
    );
    await lnk(heroId, "dental-bleaching.hero");

    // 2. WHAT IS BLEACHING
    const wavId = await ins(
      c,
      "components_dental_bleaching_what_is_bleachings",
      ["title", "short_def", "body", "note"],
      [
        PAGE_DATA.whatIsBleaching.title,
        PAGE_DATA.whatIsBleaching.shortDef,
        PAGE_DATA.whatIsBleaching.body,
        PAGE_DATA.whatIsBleaching.note,
      ],
    );
    for (let i = 0; i < PAGE_DATA.whatIsBleaching.readMore.length; i++) {
      const rm = PAGE_DATA.whatIsBleaching.readMore[i];
      const rmId = await ins(
        c,
        "components_dental_bleaching_read_more_items",
        ["value"],
        [rm.value],
      );
      await link(
        c,
        "components_dental_bleaching_what_is_bleachings_cmps",
        wavId,
        rmId,
        "dental-bleaching.read-more-item",
        "read_more",
        i + 1,
      );
    }
    for (let i = 0; i < PAGE_DATA.whatIsBleaching.highlights.length; i++) {
      const h = PAGE_DATA.whatIsBleaching.highlights[i];
      const hId = await ins(
        c,
        "components_dental_bleaching_highlight_items",
        ["label", "value"],
        [h.label, h.value],
      );
      await link(
        c,
        "components_dental_bleaching_what_is_bleachings_cmps",
        wavId,
        hId,
        "dental-bleaching.highlight-item",
        "highlights",
        i + 1,
      );
    }
    await lnk(wavId, "dental-bleaching.what-is-bleaching");

    // 3. DISCOLORATION TYPES
    const disId = await ins(
      c,
      "components_dental_bleaching_discoloration_types",
      [
        "badge",
        "title",
        "subtitle",
        "extrinsic_title",
        "extrinsic_causes",
        "extrinsic_treatment",
        "intrinsic_title",
        "intrinsic_causes",
        "intrinsic_treatment",
        "callout",
        "limitation",
      ],
      [
        PAGE_DATA.discolorationTypes.badge,
        PAGE_DATA.discolorationTypes.title,
        PAGE_DATA.discolorationTypes.subtitle,
        PAGE_DATA.discolorationTypes.extrinsic.title,
        JSON.stringify(PAGE_DATA.discolorationTypes.extrinsic.causes),
        PAGE_DATA.discolorationTypes.extrinsic.treatment,
        PAGE_DATA.discolorationTypes.intrinsic.title,
        JSON.stringify(PAGE_DATA.discolorationTypes.intrinsic.causes),
        PAGE_DATA.discolorationTypes.intrinsic.treatment,
        PAGE_DATA.discolorationTypes.callout,
        PAGE_DATA.discolorationTypes.limitation,
      ],
    );
    await lnk(disId, "dental-bleaching.discoloration-types");

    // 4. TREATMENT OPTIONS
    const optId = await ins(
      c,
      "components_dental_bleaching_treatment_options_sections",
      ["badge", "title"],
      [PAGE_DATA.treatmentOptions.badge, PAGE_DATA.treatmentOptions.title],
    );
    for (let i = 0; i < PAGE_DATA.treatmentOptions.options.length; i++) {
      const o = PAGE_DATA.treatmentOptions.options[i];
      const oId = await ins(
        c,
        "components_dental_bleaching_treatment_options",
        [
          "icon",
          "title",
          "best_for",
          "time",
          "concentration",
          "summary",
          "summary_detail",
          "accent_color",
        ],
        [
          o.icon,
          o.title,
          o.bestFor,
          o.time,
          o.concentration,
          o.summary[0],
          o.summary[1] || null,
          o.accentColor,
        ],
      );
      await link(
        c,
        "components_dental_bleaching_treatment_options26999_cmps",
        optId,
        oId,
        "dental-bleaching.treatment-option",
        "options",
        i + 1,
      );
    }
    for (
      let i = 0;
      i < PAGE_DATA.treatmentOptions.comparisonTable.length;
      i++
    ) {
      const r = PAGE_DATA.treatmentOptions.comparisonTable[i];
      const rId = await ins(
        c,
        "components_dental_bleaching_treatment_comparison_rows",
        ["method", "agent", "time", "timeline", "sensitivity"],
        [r.method, r.agent, r.time, r.timeline, r.sensitivity],
      );
      await link(
        c,
        "components_dental_bleaching_treatment_options26999_cmps",
        optId,
        rId,
        "dental-bleaching.treatment-comparison-row",
        "comparison_table",
        i + 1,
      );
    }
    await lnk(optId, "dental-bleaching.treatment-options");

    // 5. SAFETY
    const safeId = await ins(
      c,
      "components_dental_bleaching_safeties",
      ["badge", "title", "subtitle", "reassurance"],
      [
        PAGE_DATA.safety.badge,
        PAGE_DATA.safety.title,
        PAGE_DATA.safety.subtitle,
        PAGE_DATA.safety.reassurance,
      ],
    );
    for (let i = 0; i < PAGE_DATA.safety.items.length; i++) {
      const item = PAGE_DATA.safety.items[i];
      const sId = await ins(
        c,
        "components_dental_bleaching_safety_items",
        ["title", "icon", "content"],
        [item.title, item.icon, item.content],
      );
      await link(
        c,
        "components_dental_bleaching_safeties_cmps",
        safeId,
        sId,
        "dental-bleaching.safety-item",
        "items",
        i + 1,
      );
    }
    await lnk(safeId, "dental-bleaching.safety");

    // 6. PRE TREATMENT
    const preId = await ins(
      c,
      "components_dental_bleaching_pre_treatments",
      ["badge", "title", "subtitle"],
      [
        PAGE_DATA.preTreatment.badge,
        PAGE_DATA.preTreatment.title,
        PAGE_DATA.preTreatment.subtitle,
      ],
    );
    for (let i = 0; i < PAGE_DATA.preTreatment.steps.length; i++) {
      const step = PAGE_DATA.preTreatment.steps[i];
      const stId = await ins(
        c,
        "components_dental_bleaching_process_steps",
        ["num", "title", "desc"],
        [step.num, step.title, step.desc],
      );
      await link(
        c,
        "components_dental_bleaching_pre_treatments_cmps",
        preId,
        stId,
        "dental-bleaching.process-step",
        "steps",
        i + 1,
      );
    }
    await lnk(preId, "dental-bleaching.pre-treatment");

    // 7. RESULTS
    const resId = await ins(
      c,
      "components_dental_bleaching_results",
      ["badge", "title", "disclaimer"],
      [
        PAGE_DATA.results.badge,
        PAGE_DATA.results.title,
        PAGE_DATA.results.disclaimer,
      ],
    );
    for (let i = 0; i < PAGE_DATA.results.points.length; i++) {
      const ptId = await ins(
        c,
        "components_dental_bleaching_results_points",
        ["text"],
        [PAGE_DATA.results.points[i]],
      );
      await link(
        c,
        "components_dental_bleaching_results_cmps",
        resId,
        ptId,
        "dental-bleaching.results-point",
        "points",
        i + 1,
      );
    }
    for (let i = 0; i < PAGE_DATA.results.timeline.length; i++) {
      const tl = PAGE_DATA.results.timeline[i];
      const tlId = await ins(
        c,
        "components_dental_bleaching_results_timeline_items",
        ["label", "shade", "weeks", "pct"],
        [tl.label, tl.shade, tl.weeks, tl.pct],
      );
      await link(
        c,
        "components_dental_bleaching_results_cmps",
        resId,
        tlId,
        "dental-bleaching.results-timeline-item",
        "timeline",
        i + 1,
      );
    }
    await lnk(resId, "dental-bleaching.results");

    // 8. COMPARISON
    const compId = await ins(
      c,
      "components_dental_bleaching_comparisons",
      ["badge", "title", "subtitle"],
      [
        PAGE_DATA.comparison.badge,
        PAGE_DATA.comparison.title,
        PAGE_DATA.comparison.subtitle,
      ],
    );
    for (let i = 0; i < PAGE_DATA.comparison.rows.length; i++) {
      const r = PAGE_DATA.comparison.rows[i];
      const rId = await ins(
        c,
        "components_dental_bleaching_comparison_rows",
        ["feature", "pro", "otc"],
        [r.feature, r.pro, r.otc],
      );
      await link(
        c,
        "components_dental_bleaching_comparisons_cmps",
        compId,
        rId,
        "dental-bleaching.comparison-row",
        "rows",
        i + 1,
      );
    }
    await lnk(compId, "dental-bleaching.comparison");

    // 9. FAQ
    const faqId = await ins(c, "components_dental_bleaching_faqs", [], []);
    for (let i = 0; i < PAGE_DATA.faq.length; i++) {
      const q = PAGE_DATA.faq[i];
      const qId = await ins(
        c,
        "components_dental_bleaching_faq_items",
        ["q", "a"],
        [q.q, q.a],
      );
      await link(
        c,
        "components_dental_bleaching_faqs_cmps",
        faqId,
        qId,
        "dental-bleaching.faq-item",
        "questions",
        i + 1,
      );
    }
    await lnk(faqId, "dental-bleaching.faq");

    // 10. CLINIC STANDARDS
    const clId = await ins(
      c,
      "components_dental_bleaching_clinics",
      [
        "badge",
        "title",
        "subtitle",
        "doctor_byline_label",
        "doctor_byline_name",
        "doctor_byline_credentials",
        "badge_chips",
        "disclaimer",
      ],
      [
        PAGE_DATA.clinic.badge,
        PAGE_DATA.clinic.title,
        PAGE_DATA.clinic.subtitle,
        PAGE_DATA.clinic.doctorByline.label,
        PAGE_DATA.clinic.doctorByline.name,
        PAGE_DATA.clinic.doctorByline.credentials,
        JSON.stringify([
          "ADA-Aligned",
          "AACD-Affiliated",
          "5-Star Rated",
          "1,000+ Cases",
        ]),
        PAGE_DATA.clinic.disclaimer,
      ],
    );
    for (let i = 0; i < PAGE_DATA.clinic.clinicalDescription.length; i++) {
      const textId = await ins(
        c,
        "components_dental_bleaching_clinical_desc_items",
        ["text"],
        [PAGE_DATA.clinic.clinicalDescription[i]],
      );
      await link(
        c,
        "components_dental_bleaching_clinics_cmps",
        clId,
        textId,
        "dental-bleaching.clinical-desc-item",
        "clinical_description",
        i + 1,
      );
    }
    for (let i = 0; i < PAGE_DATA.clinic.credentials.length; i++) {
      const credId = await ins(
        c,
        "components_dental_bleaching_credential_items",
        ["text"],
        [PAGE_DATA.clinic.credentials[i]],
      );
      await link(
        c,
        "components_dental_bleaching_clinics_cmps",
        clId,
        credId,
        "dental-bleaching.credential-item",
        "credentials",
        i + 1,
      );
    }
    for (let i = 0; i < PAGE_DATA.clinic.reviews.length; i++) {
      const r = PAGE_DATA.clinic.reviews[i];
      const rId = await ins(
        c,
        "components_dental_bleaching_review_items",
        ["name", "country", "stars", "text"],
        [r.name, r.country, r.stars, r.text],
      );
      await link(
        c,
        "components_dental_bleaching_clinics_cmps",
        clId,
        rId,
        "dental-bleaching.review-item",
        "reviews",
        i + 1,
      );
    }
    await lnk(clId, "dental-bleaching.clinic");

    // 11. CTA
    const ctaId = await ins(
      c,
      "components_dental_bleaching_ctas",
      ["heading", "highlight_text", "button_link"],
      [PAGE_DATA.cta.title, PAGE_DATA.cta.trust, "/contact"],
    );
    await lnk(ctaId, "dental-bleaching.cta");

    // STRAPI V5: Create companion DRAFT row (published_at = NULL)
    const draftId = await ins(
      c,
      "dental_bleachings",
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
        "Dental Bleaching",
        "Dental Bleaching service page",
        now,
        now,
        null,
      ],
    );
    // Duplicate all cmp links and their components from published row to draft row recursively
    await cloneServicePageDraft(c, parentId, draftId, "dental_bleachings_cmps");
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] dental-bleaching seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}

run();
