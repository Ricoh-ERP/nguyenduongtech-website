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
    await c.query("DELETE FROM dental_implants_pages");
    await c.query("DELETE FROM dental_implants_pages_cmps");

    const parentId = await ins(
      c,
      "dental_implants_pages",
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
        "441196d182ada7ad7a90f26f",
        /* 24-char hex — Strapi v5 compatible */ "en",
        "Dental Implants",
        "Dental Implants CMS Page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Parent id", parentId);

    let ord = 1;
    const lnk = (id, type) =>
      link(c, "dental_implants_pages_cmps", parentId, id, type, ord++);

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    const heroId = await ins(
      c,
      "components_dental_implants_heroes",
      ["badge", "h_1", "subtitle"],
      [
        "Implantology · Permanent Tooth Replacement",
        "Dental Implants in Ho Chi Minh City",
        "Permanent, natural-looking tooth replacement with titanium implants — restoring function, aesthetics, and confidence for life.",
      ],
    );
    await lnk(heroId, "dental-implants.hero");

    // ── 2. WHAT ARE IMPLANTS ─────────────────────────────────────────────────
    const waiId = await ins(
      c,
      "components_dental_implants_what_are_implants",
      ["badge", "h_2", "body"],
      [
        "What Are Implants",
        "What Are Dental Implants?",
        "A dental implant is a titanium or zirconia post surgically placed into the jawbone, acting as an artificial tooth root. A crown is then attached, creating a permanent replacement that looks, feels, and functions like a natural tooth. Implants preserve jawbone and do not require adjacent teeth to be modified.",
      ],
    );
    await lnk(waiId, "dental-implants.what-are-implants");

    // ── 3. STRUCTURE ─────────────────────────────────────────────────────────
    const strId = await ins(
      c,
      "components_dental_implants_structures",
      ["badge", "h_2", "subtitle"],
      [
        "Implant Anatomy",
        "Anatomy of a Dental Implant",
        "A dental implant has three distinct components, each playing a critical role.",
      ],
    );
    const parts = [
      [
        "Implant Fixture",
        "The titanium post placed in the jawbone — the artificial root.",
        "Titanium / Zirconia",
      ],
      [
        "Abutment",
        "The connector piece between the fixture and crown.",
        "Titanium / Zirconia",
      ],
      [
        "Crown",
        "The visible tooth-shaped restoration cemented onto the abutment.",
        "Zirconia / Emax / PFM",
      ],
    ];
    for (let i = 0; i < parts.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_structure_parts",
        ["name", "desc", "material"],
        parts[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_structures_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.structure-part','parts',$3)`,
        [strId, id, i + 1],
      );
    }
    await lnk(strId, "dental-implants.structure");

    // ── 4. BENEFITS ──────────────────────────────────────────────────────────
    const benId = await ins(
      c,
      "components_dental_implants_benefits",
      ["badge", "h_2", "subtitle"],
      [
        "Benefits",
        "Benefits of Dental Implants",
        "Why implants are considered the gold standard in tooth replacement.",
      ],
    );
    const benefits = [
      [
        "🦷",
        "Natural Look & Feel",
        "Implants look, feel, and function like natural teeth.",
      ],
      [
        "💪",
        "Preserves Jawbone",
        "Stimulates bone to prevent atrophy after tooth loss.",
      ],
      ["♾️", "Long-Lasting", "With proper care, implants can last a lifetime."],
      [
        "😊",
        "Improved Confidence",
        "Restore your ability to eat, speak, and smile naturally.",
      ],
      [
        "🚫",
        "No Damage to Adjacent Teeth",
        "Unlike bridges, no healthy teeth need to be modified.",
      ],
    ];
    for (let i = 0; i < benefits.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_benefit_items",
        ["icon", "title", "desc"],
        benefits[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_benefits_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.benefit-item','items',$3)`,
        [benId, id, i + 1],
      );
    }
    await lnk(benId, "dental-implants.benefits");

    // ── 5. INDICATIONS ───────────────────────────────────────────────────────
    const indId = await ins(
      c,
      "components_dental_implants_indications",
      ["badge", "h_2", "subtitle"],
      [
        "Are You a Candidate?",
        "Who Is Suitable for Dental Implants?",
        "Most healthy adults are candidates. Individual assessment is required.",
      ],
    );
    const indications = [
      [
        "Single Missing Tooth",
        "Replace one tooth without affecting neighbours.",
        true,
      ],
      [
        "Multiple Missing Teeth",
        "Implant-supported bridges replace several teeth.",
        true,
      ],
      [
        "Full Arch (All-on-4)",
        "Full arch restoration with just 4–6 implants.",
        true,
      ],
      [
        "Denture Stabilisation",
        "Snap-on implants to secure loose dentures.",
        true,
      ],
      [
        "Active Gum Disease",
        "Must be treated before implant placement.",
        false,
      ],
      ["Insufficient Bone", "Bone graft may be required first.", false],
    ];
    for (let i = 0; i < indications.length; i++) {
      const [title, desc, suitable] = indications[i];
      const id = await ins(
        c,
        "components_dental_implants_indication_items",
        ["title", "desc", "suitable"],
        [title, desc, suitable],
      );
      await c.query(
        `INSERT INTO components_dental_implants_indications_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.indication-item','items',$3)`,
        [indId, id, i + 1],
      );
    }
    await lnk(indId, "dental-implants.indications");

    // ── 6. TYPES ─────────────────────────────────────────────────────────────
    const typId = await ins(
      c,
      "components_dental_implants_types",
      ["badge", "h_2", "subtitle"],
      [
        "Implant Types",
        "Types of Dental Implants",
        "Different implant systems suited to different clinical situations.",
      ],
    );
    const implantTypes = [
      [
        "Single Tooth Implant",
        "Titanium post + abutment + crown for one missing tooth.",
        "Ideal for a single gap in an otherwise complete arch.",
      ],
      [
        "Implant-Supported Bridge",
        "Two implants support a bridge replacing 2–3 teeth.",
        "When multiple adjacent teeth are missing.",
      ],
      [
        "All-on-4 / All-on-6",
        "4 or 6 implants support a full arch of prosthetic teeth.",
        "Full arch tooth loss — alternative to complete dentures.",
      ],
      [
        "Mini Implants",
        "Smaller diameter implants for limited bone cases.",
        "Narrow ridges or denture stabilisation.",
      ],
    ];
    for (let i = 0; i < implantTypes.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_implant_type_items",
        ["title", "desc", "best_for"],
        implantTypes[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_types_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.implant-type-item','items',$3)`,
        [typId, id, i + 1],
      );
    }
    await lnk(typId, "dental-implants.types");

    // ── 7. PROCEDURE ─────────────────────────────────────────────────────────
    const procId = await ins(
      c,
      "components_dental_implants_procedures",
      ["badge", "h_2", "subtitle"],
      [
        "Treatment Journey",
        "The Dental Implant Procedure",
        "A step-by-step overview of your implant treatment.",
      ],
    );
    const procSteps = [
      [
        "01",
        "Consultation & Planning",
        "3D CBCT scan, bone assessment, and full treatment plan.",
        "1 day",
      ],
      [
        "02",
        "Implant Placement",
        "Titanium fixture surgically placed under local anaesthesia.",
        "1–2 hours",
      ],
      [
        "03",
        "Healing (Osseointegration)",
        "Implant fuses with jawbone over 3–6 months.",
        "3–6 months",
      ],
      [
        "04",
        "Abutment Placement",
        "Connector piece attached once healing is confirmed.",
        "30 minutes",
      ],
      [
        "05",
        "Crown Fitting",
        "Final crown fitted and bite adjusted.",
        "1–2 days",
      ],
    ];
    for (let i = 0; i < procSteps.length; i++) {
      const [num, title, desc, duration] = procSteps[i];
      const id = await ins(
        c,
        "components_dental_implants_procedure_steps",
        ["num", "title", "desc", "duration"],
        [num, title, desc, duration],
      );
      await c.query(
        `INSERT INTO components_dental_implants_procedures_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.procedure-step','steps',$3)`,
        [procId, id, i + 1],
      );
    }
    await lnk(procId, "dental-implants.procedure");

    // ── 8. WHY CHOOSE US ─────────────────────────────────────────────────────
    const wcuId = await ins(
      c,
      "components_dental_implants_why_choose_us",
      ["badge", "h_2", "subtitle"],
      [
        "Why Choose Us",
        "Why International Patients Choose Our Clinic",
        "Trusted destination for dental implants in Ho Chi Minh City.",
      ],
    );
    const wcuItems = [
      [
        "🌍",
        "Trusted by Global Patients",
        "Successfully treated patients from the USA, Canada, Philippines, Singapore, and more.",
      ],
      [
        "⚙️",
        "Advanced Implant Technology",
        "CT Conbeam 3D scanning, guided implant surgery, and digital planning.",
      ],
      [
        "💬",
        "English-Speaking Dentists",
        "Clear communication throughout your entire treatment journey.",
      ],
      [
        "💰",
        "Transparent Pricing",
        "Free consultation and full cost disclosure — no surprises.",
      ],
      [
        "✈️",
        "Airport & Hotel Support",
        "Airport transfers and accommodation assistance for international patients.",
      ],
    ];
    for (let i = 0; i < wcuItems.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_why_us_items",
        ["icon", "title", "desc"],
        wcuItems[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_why_choose_us_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.why-us-item','items',$3)`,
        [wcuId, id, i + 1],
      );
    }
    await lnk(wcuId, "dental-implants.why-choose-us");

    // ── 9. DOCTORS ───────────────────────────────────────────────────────────
    const docSecId = await ins(
      c,
      "components_dental_implants_doctors_sections",
      ["badge", "h_2"],
      ["Our Experts", "Our Dental Team & Certifications"],
    );
    const doctors = [
      [
        "Dr. Nguyễn Hải Bình",
        "Chief Surgeon · Implantology",
        "Doctor of Dental Surgery, Military Medical Academy. Specialist Level I in Odonto-Stomatology. 20+ years experience.",
      ],
      [
        "Dr. Bùi Huy Chương",
        "Chief Surgeon · Implantology",
        "Graduated with honors, Hue University of Medicine. Advanced training in All-on-X, SNU Implant Program (South Korea). 15+ years experience.",
      ],
    ];
    for (let i = 0; i < doctors.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_doctor_items",
        ["name", "role", "credentials"],
        doctors[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_doctors_sections_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.doctor-item','doctors',$3)`,
        [docSecId, id, i + 1],
      );
    }
    await lnk(docSecId, "dental-implants.doctors");

    // ── 10. BRANDS ───────────────────────────────────────────────────────────
    const brdId = await ins(
      c,
      "components_dental_implants_brands_sections",
      ["badge", "h_2", "subtitle"],
      [
        "Quality Assurance",
        "FDA-Approved Implant Brands We Use",
        "We use only high-quality, internationally trusted implant systems.",
      ],
    );
    const brands = [
      [
        "Straumann",
        "Switzerland",
        "World's leading implant brand. SLActive surface technology for faster osseointegration.",
      ],
      [
        "Nobel Biocare / Neodent",
        "Switzerland",
        "Premium all-zirconia and titanium implant options.",
      ],
      [
        "Hiossen (Osstem)",
        "USA / South Korea",
        "FDA-cleared implants trusted by 100,000+ dentists worldwide.",
      ],
      [
        "Biotem",
        "South Korea",
        "Korean implants with excellent clinical outcomes at competitive pricing.",
      ],
    ];
    for (let i = 0; i < brands.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_brand_items",
        ["name", "country", "desc"],
        brands[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_brands_sections_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.brand-item','items',$3)`,
        [brdId, id, i + 1],
      );
    }
    await lnk(brdId, "dental-implants.brands");

    // ── 11. TESTIMONIALS ─────────────────────────────────────────────────────
    const testId = await ins(
      c,
      "components_dental_implants_testimonials",
      ["badge", "h_2"],
      ["Testimonials", "What Our International Patients Say"],
    );
    const testimonials = [
      [
        "Walker Eric",
        "USA",
        5,
        "I came to Ho Chi Minh City for a dental implant, and the experience was better than I expected. The dentist explained the whole process clearly and the surgery was quick. Now my implant feels just like a real tooth.",
      ],
      [
        "Madi Mnuny",
        "Canada",
        5,
        "I had a missing tooth for a long time. The doctors were very patient and explained everything step by step. The implant process was not as scary as I imagined, and healing went well.",
      ],
      [
        "Vanna Kung",
        "Singapore",
        5,
        "Getting a dental implant here was a smooth and well-organized experience. The dentist spoke excellent English and made sure I understood each step. The result looks fantastic.",
      ],
    ];
    for (let i = 0; i < testimonials.length; i++) {
      const [name, country, stars, text] = testimonials[i];
      const id = await ins(
        c,
        "components_dental_implants_testimonial_items",
        ["name", "country", "stars", "text"],
        [name, country, stars, text],
      );
      await c.query(
        `INSERT INTO components_dental_implants_testimonials_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.testimonial-item','items',$3)`,
        [testId, id, i + 1],
      );
    }
    await lnk(testId, "dental-implants.testimonials");

    // ── 12. PRICING ──────────────────────────────────────────────────────────
    const pricId = await ins(
      c,
      "components_dental_implants_pricings",
      ["badge", "h_2", "subtitle", "disclaimer"],
      [
        "Transparent Pricing",
        "Dental Implant Cost in Ho Chi Minh City",
        "Pricing depends on the implant brand, crown type, and complexity of your case.",
        "Prices are indicative and confirmed after clinical examination. No hidden fees.",
      ],
    );
    const pricRows = [
      [
        "Single Implant (Korean)",
        "$800–$1,200",
        "Biotem / Hiossen",
        "8 years",
        false,
      ],
      [
        "Single Implant (European)",
        "$1,500–$2,000",
        "Straumann / Nobel",
        "Lifetime",
        true,
      ],
      [
        "All-on-4 (per arch)",
        "$8,000–$12,000",
        "Straumann / Nobel",
        "Lifetime",
        false,
      ],
      [
        "All-on-6 (per arch)",
        "$10,000–$15,000",
        "Straumann / Nobel",
        "Lifetime",
        false,
      ],
    ];
    for (let i = 0; i < pricRows.length; i++) {
      const [type, price, brand, warranty, recommended] = pricRows[i];
      const id = await ins(
        c,
        "components_dental_implants_pricing_rows",
        ["type", "price", "brand", "warranty", "recommended"],
        [type, price, brand, warranty, recommended],
      );
      await c.query(
        `INSERT INTO components_dental_implants_pricings_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.pricing-row','rows',$3)`,
        [pricId, id, i + 1],
      );
    }
    await lnk(pricId, "dental-implants.pricing");

    // ── 13. FAQ ──────────────────────────────────────────────────────────────
    const containerId = await ins(
      c,
      "components_dental_implants_faqs",
      ["badge", "h_2", "subtitle"],
      [
        "FAQ",
        "Dental Implants — Frequently Asked Questions",
        "Common questions and details about the procedure",
      ],
    );

    const faqs = [
      [
        "Is the procedure painful?",
        "The implant procedure is performed under local anesthesia, so you will not feel pain during treatment. Some mild discomfort may occur afterward but is manageable.",
      ],
      [
        "How long does treatment take?",
        "The full process typically takes 3–6 months depending on healing time. In some cases, faster protocols may be available.",
      ],
      [
        "Can I complete treatment in a short visit?",
        "The initial phase (consultation and implant placement) usually takes 3 days. After 3–6 months of healing, the crown placement takes 2 days.",
      ],
      [
        "Is there any warranty?",
        "Implant systems come with warranties ranging from 8 years to lifetime depending on the brand. Korean implants (Biotem): 8 years. Straumann: up to lifetime.",
      ],
      [
        "How long do dental implants last?",
        "With proper care, a dental implant can last 15–25 years or a lifetime. The titanium fixture rarely needs replacing.",
      ],
    ];

    for (let i = 0; i < faqs.length; i++) {
      const id = await ins(
        c,
        "components_dental_implants_faq_items",
        ["q", "a"],
        faqs[i],
      );
      await c.query(
        `INSERT INTO components_dental_implants_faqs_cmps (entity_id,cmp_id,component_type,field,"order") VALUES ($1,$2,'dental-implants.faq-item','items',$3)`,
        [containerId, id, i + 1],
      );
    }

    await lnk(containerId, "dental-implants.faq");

    // ── 14. CTA ──────────────────────────────────────────────────────────────
    const ctaId = await ins(
      c,
      "components_dental_implants_ctas",
      ["heading", "button_link"],
      ["Restore Your Smile with Confidence", "/contact"],
    );
    await lnk(ctaId, "dental-implants.cta");

    const draftId = await ins(
      c,
      "dental_implants_pages",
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
        "441196d182ada7ad7a90f26f",
        "en",
        "Dental Implants",
        "Dental Implants CMS Page",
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
      "dental_implants_pages_cmps",
    );
    console.log(`[OK] Draft row id=${draftId}`);

    await c.query("COMMIT");
    console.log("[DONE] dental-implants seeded successfully ✅");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR]", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}
run();
