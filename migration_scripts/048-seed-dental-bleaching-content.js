#!/usr/bin/env node
/**
 * Migration 048: Seed Dental Bleaching Page Content (Component-Based)
 *
 * Seeds the full page content into the Strapi dental-bleaching Single Type
 * via the REST API using the dynamic zone layout structure.
 *
 * This replaces the previous `content: json` approach with properly structured
 * Strapi components — one per UI section — for independent CMS control.
 *
 * Usage:
 *   node migration_scripts/048-seed-dental-bleaching-content.js
 *
 * With custom Strapi URL/token:
 *   STRAPI_URL=https://your-strapi.com STRAPI_API_TOKEN=xxx node migration_scripts/048-seed-dental-bleaching-content.js
 *
 * Force overwrite existing content:
 *   node migration_scripts/048-seed-dental-bleaching-content.js --force
 */

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";

// ─── Layout: 11 components in dynamic zone order ─────────────────────────────
const LAYOUT = [
  // ── 1. Hero ────────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.hero",
    badge: "Clinically Verified · ADA-Aligned Protocols",
    title_highlight:
      "Dental Bleaching Professional Teeth Whitening That Lasts",
    subtitle:
      "Discover clinically proven dental bleaching options — in-office, at-home, and combination treatments. Evidence-based care for lasting, brighter results.",
  },

  // ── 2. What Is Bleaching ───────────────────────────────────────────────────
  {
    __component: "dental-bleaching.what-is-bleaching",
    title: "What Is Dental Bleaching?",
    short_def:
      "A clinically supervised procedure that uses peroxide to safely lighten both surface and deep-set tooth discoloration.",
    body: "Dental bleaching is a professionally supervised procedure that uses hydrogen peroxide or carbamide peroxide to oxidize organic chromophores embedded in tooth enamel and dentin, lightening intrinsic and extrinsic discoloration. In-office treatments use 25–40% hydrogen peroxide; at-home systems use 10–22% carbamide peroxide. Results are clinically documented to last 6 months to 2 years.",
    read_more: [
      {
        label: "",
        value:
          "Tooth whitening has remained the #1 aesthetic patient request for over a decade — driven by how directly a brighter smile impacts perceived confidence and self-image, according to surveys by the American Academy of Cosmetic Dentistry.",
      },
      {
        label: "",
        value:
          "Hydrogen peroxide whitens teeth by oxidizing organic pigments in enamel and dentin. Active oxygen species permeate enamel prisms and reach the dentin, breaking down pigment molecules into smaller, lighter compounds that reflect significantly less color.",
      },
      {
        label: "",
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

  // ── 3. Discoloration Types ─────────────────────────────────────────────────
  {
    __component: "dental-bleaching.discoloration-types",
    badge: "Types of Tooth Discoloration",
    title: "Understanding Extrinsic vs Intrinsic Stains",
    subtitle:
      "Understanding the type of discoloration guides treatment selection and helps set accurate patient expectations.",
    extrinsic_title: "Extrinsic Stains",
    extrinsic_causes: [
      "Coffee, tea, and red wine",
      "Tobacco and smoking",
      "Chromogenic foods and beverages",
      "Poor oral hygiene",
    ],
    extrinsic_treatment:
      "Extrinsic stains form on the enamel surface and are primarily driven by lifestyle and environmental factors — including tobacco use, exposure to metal salts, or the consumption of highly pigmented foods and beverages such as red wine, coffee, tea, or cola drinks. These stains respond well to both professional prophylaxis and bleaching.",
    intrinsic_title: "Intrinsic Stains",
    intrinsic_causes: [
      "Tetracycline antibiotic use in childhood",
      "Fluorosis (excessive fluoride)",
      "Trauma to the tooth pulp",
      "Ageing and enamel thinning",
    ],
    intrinsic_treatment:
      "Intrinsic stains originate within the enamel or dentin and require chemical bleaching. Causes include systemic or genetic disorders, tetracycline exposure, and dental fluorosis. With age, enamel thins and becomes more translucent — allowing the yellower dentin to show through. Tetracycline stains can be diminished with bleaching, but treatment may require three to four months of nightly use on average.",
    callout:
      "Not sure which type you have? Our dentists assess your stain profile before recommending any treatment.",
    limitation:
      "Only natural teeth can be whitened — tooth-colored restorations including crowns or implants will not be affected by the bleaching agent, and treatment could result in color differences between natural teeth and restorations.",
  },

  // ── 4. Treatment Options ───────────────────────────────────────────────────
  {
    __component: "dental-bleaching.treatment-options",
    badge: "Treatment Options",
    title: "Choose the Right Whitening Protocol",
    options: [
      {
        title: "In-Office Bleaching",
        best_for:
          "Patients seeking immediate results before an event, or those with significant intrinsic discoloration requiring professional-strength agents.",
        time: "Up to 30 mins (power bleaching) or 1–3 sessions",
        concentration: "18–40% hydrogen peroxide",
        summary:
          "In-office bleaching delivers the fastest visible results and is performed entirely under clinical supervision. In-office whitening treatment may involve application of a peroxide-containing gel, used with or without a light intended to accelerate and enhance the bleaching process, known as a light-activated system. Another in-office procedure known as \"power bleaching\" uses concentrated solutions of hydrogen peroxide in water, which may be applied for up to 30 minutes.",
        summary_detail:
          "Clinical evidence supports the effectiveness of this approach across concentration levels. A randomized double-blind controlled trial published in 2024 (ClinicalTrials.gov registration NCT06700434) evaluated in-office tooth-bleaching procedures using 18%, 25%, and 40% hydrogen peroxide in 54 participants, measuring tooth color with a VITA Easy Shade V spectrophotometer at baseline, after each session, and at a 6-month follow-up. The findings confirm that clinically significant color change is achievable across all three concentration levels, with lower concentrations offering reduced sensitivity.",
        accent_color: "sky",
      },
      {
        title: "At-Home Bleaching with Custom Trays",
        best_for:
          "Patients who prefer gradual whitening, are managing mild to moderate intrinsic staining, or who want a maintenance protocol.",
        time: "2-10 hours daily, 6-28 days",
        concentration: "10–38% carbamide peroxide",
        summary:
          "Dentist-supervised at-home bleaching uses custom-fabricated trays to deliver professional-grade bleaching gel precisely and safely. Peroxide concentration in at-home systems typically ranges from 10% to 38% carbamide peroxide, and treatment times are dictated primarily by the concentration used. A systematic review found daily treatment times ranging from 2 to 10 hours for periods of 6 to 28 days.",
        summary_detail:
          "Custom trays are critical to this method's safety profile: they minimize gingival contact with the gel, reducing the risk of soft-tissue irritation. Over-the-counter tray products lack this precision fit, which is a clinically relevant difference.",
        accent_color: "indigo",
      },
      {
        title: "Combination Therapy",
        best_for:
          "Patients with significant discoloration or who prioritize long-term stability.",
        time: "In-office session + at-home maintenance",
        concentration: "Combined protocol",
        summary:
          "For patients with significant discoloration or who prioritize long-term stability, a combination approach — beginning with in-office bleaching and maintaining results with a custom home-tray kit — is supported by clinical evidence. A comparative study found that an OTC bleaching technique took 16 days to achieve the whitening level of a seven-day at-home tray system and a one-day in-office procedure. Combination therapy maximizes both immediate impact and result longevity.",
        summary_detail: "",
        accent_color: "violet",
      },
      {
        title: "Non-Vital (Internal) Bleaching",
        best_for:
          "Individual teeth discolored following root canal treatment.",
        time: "Separate clinical evaluation",
        concentration:
          "Carbamide peroxide, hydrogen peroxide, or sodium perborate",
        summary:
          "For individual teeth discolored following root canal treatment, intracoronal bleaching addresses discoloration from within. Whitening of non-vital discolored teeth may be performed through intracoronal bleaching, a procedure that uses carbamide peroxide, hydrogen peroxide, or sodium perborate to provide adequate internal bleaching. In rare instances, non-vital tooth bleaching has been associated with reports of external cervical resorption, but the overall incidence of this adverse effect is not considered common. This option requires separate clinical evaluation.",
        summary_detail: "",
        accent_color: "emerald",
      },
    ],
    comparison_table: [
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

  // ── 5. Safety ──────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.safety",
    badge: "Safety Verified",
    title: "Safety, Side Effects & Contraindications",
    subtitle:
      "Dental bleaching is well-established as safe when performed under professional supervision, but patients benefit from accurate information about documented side effects.",
    reassurance:
      "All side effects discussed here are clinically documented as transient and manageable with proper professional supervision.",
    items: [
      {
        title: "Tooth Sensitivity",
        content:
          "The most common side effect. Temporary dentinal hypersensitivity occurs due to penetration of bleaching agents through enamel. Typically resolves within 24–72 hours post-treatment. Managed with desensitising toothpastes, fluoride applications, or reduced treatment frequency.",
      },
      {
        title: "Gingival Irritation",
        content:
          "Soft tissue contact with high-concentration peroxide can cause transient gingival blanching and soreness. Mitigated by precise tray margins, gingival barriers in office treatments, and proper at-home instructions.",
      },
      {
        title: "Carcinogenicity",
        content:
          "Hydrogen peroxide is classified by IARC as a possible carcinogen (Group 3 — no confirmed human evidence). At concentrations used in dental bleaching, under professional supervision, current evidence does not support a cancer risk. Periodic professional review is standard practice.",
      },
      {
        title: "Effect on Restorations",
        content:
          "Crowns, veneers, porcelain, and composite restorations are not affected by bleaching agents. Colour mismatching after bleaching is possible if restorations were shade-matched to the pre-bleaching shade. New restorations should ideally be placed 2–4 weeks after bleaching.",
      },
      {
        title: "Principal Contraindications",
        content:
          "Pregnancy and lactation; patients under 16 (immature pulp risk); severe tooth sensitivity or active caries; known peroxide allergy; unrealistic patient expectations. Full examination must precede any whitening protocol.",
      },
      {
        title: "OTC and DIY Approaches",
        content:
          "Over-the-counter whitening strips and DIY kits lack the custom-fit tray, individualised concentration selection, and pre-treatment examination of professional systems. They carry higher risk of gingival irritation and uneven results with no clinical oversight.",
      },
    ],
  },

  // ── 6. Pre-Treatment ───────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.pre-treatment",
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

  // ── 7. Results ─────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.results",
    badge: "Results & Longevity",
    title: "What to Expect After Professional Bleaching",
    disclaimer:
      "Results vary. Individual outcomes depend on original shade, stain type, treatment protocol, and post-treatment habits.",
    points: [
      { text: "Professional bleaching produces measurable, clinically significant results." },
      { text: "In-office bleaching delivers instant visible change in a single session." },
      { text: "At-home trays produce visible improvement within 2–4 weeks of daily use." },
      { text: "Coffee, red wine, and tobacco are the major factors accelerating re-staining." },
      { text: "Maintenance trays and periodic top-ups can extend results to 1–2 years." },
      { text: "Overuse or unsupervised bleaching can cause irreversible enamel damage." },
    ],
    timeline: [
      { label: "OTC Strips", shade: 1, weeks: "4–6 weeks", pct: 35 },
      { label: "At-Home Trays", shade: 3, weeks: "2–4 weeks", pct: 62 },
      { label: "In-Office", shade: 5, weeks: "1 session", pct: 85 },
      { label: "Combination", shade: 7, weeks: "Best outcome", pct: 100 },
    ],
  },

  // ── 8. Comparison ──────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.comparison",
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

  // ── 9. FAQ ─────────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.faq",
    questions: [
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
  },

  // ── 10. Clinic ─────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.clinic",
    badge: "Clinical Standards",
    title: "Clinical Standards You Can Trust",
    subtitle:
      "Our bleaching protocols are developed in alignment with guidelines from the American Dental Association (ADA), the American Academy of Cosmetic Dentistry (AACD), and peer-reviewed literature indexed in PubMed and the Cochrane Database of Systematic Reviews.",
    doctor_byline_label: "Written & Reviewed by",
    doctor_byline_name: "Our Clinical Dental Team",
    doctor_byline_credentials:
      "BDS · AACD-Affiliated · Licensed Dental Practitioners (Vietnam MOH)",
    clinical_description: [
      {
        text: "Our dental bleaching protocols are developed in alignment with clinical guidelines published by the American Dental Association (ADA), the American Academy of Cosmetic Dentistry (AACD), and peer-reviewed literature indexed in PubMed and the Cochrane Database of Systematic Reviews.",
      },
      {
        text: "Every bleaching case at our clinic begins with a comprehensive pre-treatment examination. Treatment plans are individualized — we do not offer a one-size-fits-all approach.",
      },
      {
        text: "Our dentists are available to discuss your stain type, existing restorations, sensitivity history, and long-term maintenance goals before any procedure begins.",
      },
    ],
    credentials: [
      { text: "Dentists with advanced training in cosmetic and restorative dentistry" },
      { text: "Modern dental technology and light-curing equipment" },
      { text: "Patient-centred approach with personalised shade assessment" },
      { text: "Transparent pricing — no hidden fees" },
      { text: "International patient support and multilingual staff" },
      { text: "5-star patient satisfaction rating across 1,000+ bleaching cases" },
    ],
    badge_chips: ["ADA-Aligned", "AACD-Affiliated", "5-Star Rated", "1,000+ Cases"],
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

  // ── 11. CTA ────────────────────────────────────────────────────────────────
  {
    __component: "dental-bleaching.cta",
    heading: "Ready to Start Your Dental Bleaching Journey?",
    button_link: "/contact",
  },
];

// ─── Main ──────────────────────────────────────────────────────────────────────

async function run() {
  console.log("=".repeat(70));
  console.log("MIGRATION 048: Seed Dental Bleaching — Component-Based Layout");
  console.log("=".repeat(70));
  console.log(`Strapi URL: ${STRAPI_URL}`);
  console.log(`Sections: ${LAYOUT.length}`);
  console.log("");

  const headers = {
    "Content-Type": "application/json",
    ...(STRAPI_API_TOKEN
      ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` }
      : {}),
  };

  // 1. Check current state
  console.log("[1/3] Fetching current dental-bleaching record...");
  const getRes = await fetch(`${STRAPI_URL}/api/dental-bleaching?populate[layout][populate]=*`, {
    headers,
  });

  if (!getRes.ok) {
    const err = await getRes.text();
    throw new Error(`GET failed (${getRes.status}): ${err}`);
  }

  const current = await getRes.json();
  const existingLayout = current?.data?.layout;

  if (existingLayout && Array.isArray(existingLayout) && existingLayout.length > 0) {
    console.log(`[OK] Layout already has ${existingLayout.length} sections:`);
    existingLayout.forEach((s, i) =>
      console.log(`     ${i + 1}. ${s.__component}`)
    );

    if (!process.argv.includes("--force")) {
      console.log("\n[SKIP] Migration skipped. Use --force to overwrite.");
      console.log(
        "       node migration_scripts/048-seed-dental-bleaching-content.js --force"
      );
      return;
    }
    console.log("[!] --force flag detected — overwriting existing layout.");
  }

  // 2. PUT the layout dynamic zone
  console.log("\n[2/3] Uploading layout dynamic zone to Strapi...");

  const putRes = await fetch(`${STRAPI_URL}/api/dental-bleaching`, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      data: {
        title: "Dental Bleaching Professional Teeth Whitening That Lasts",
        description:
          "Clinically proven dental bleaching options — in-office, at-home, and combination treatments. Evidence-based care for lasting, brighter results.",
        layout: LAYOUT,
      },
    }),
  });

  if (!putRes.ok) {
    const err = await putRes.text();
    throw new Error(`PUT failed (${putRes.status}): ${err}`);
  }

  const putData = await putRes.json();
  const documentId = putData?.data?.documentId;
  console.log(`[OK] Layout uploaded. Document ID: ${documentId}`);
  const returnedLayout = putData?.data?.layout;
  if (Array.isArray(returnedLayout)) {
    console.log(`     Sections stored: ${returnedLayout.length}`);
  }

  // 3. Publish
  console.log("\n[3/3] Publishing dental-bleaching document...");
  if (!documentId) {
    console.warn("[WARN] No documentId returned — publish step skipped.");
    console.warn("       Please publish manually in the Strapi admin.");
  } else {
    const pubRes = await fetch(
      `${STRAPI_URL}/api/dental-bleaching/actions/publish`,
      { method: "POST", headers }
    );
    if (pubRes.ok) {
      console.log("[OK] Published successfully.");
    } else {
      console.warn(
        `[WARN] Publish returned ${pubRes.status} — please publish manually in Strapi admin.`
      );
    }
  }

  console.log("\n" + "=".repeat(70));
  console.log("MIGRATION 048 COMPLETE");
  console.log(
    "Sections seeded:",
    LAYOUT.map((s) => s.__component.replace("dental-bleaching.", "")).join(", ")
  );
  console.log("=".repeat(70));
}

run().catch((err) => {
  console.error("\n[FATAL] Migration failed:", err.message);
  process.exit(1);
});
