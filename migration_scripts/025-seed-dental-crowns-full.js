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

function getTableName(componentType) {
  const directMapping = {
    'dental-crowns.hero': 'components_dental_crowns_heroes',
    'dental-crowns.when-need-crown': 'components_dental_crowns_when_need_crowns',
    'dental-crowns.when-need-crown-item': 'components_dental_crowns_when_need_crown_items',
    'dental-crowns.journey': 'components_dental_crowns_journeys',
    'dental-crowns.journey-step': 'components_dental_crowns_journey_steps',
    'dental-crowns.crown-types': 'components_dental_crowns_crown_types',
    'dental-crowns.crown-type-item': 'components_dental_crowns_crown_type_items',
    'dental-crowns.lifespan': 'components_dental_crowns_lifespans',
    'dental-crowns.lifespan-factor': 'components_dental_crowns_lifespan_factors',
    'dental-crowns.care': 'components_dental_crowns_cares',
    'dental-crowns.care-tip-item': 'components_dental_crowns_care_tip_items',
    'dental-crowns.decision-guide': 'components_dental_crowns_decision_guides',
    'dental-crowns.decision-row': 'components_dental_crowns_decision_rows',
    'dental-crowns.why-choose': 'components_dental_crowns_why_chooses',
    'dental-crowns.why-choose-item': 'components_dental_crowns_why_choose_items',
    'dental-crowns.faq': 'components_dental_crowns_faqs',
    'dental-crowns.faq-item': 'components_dental_crowns_faq_items',
    'dental-crowns.cta': 'components_dental_crowns_ctas',
  };
  if (directMapping[componentType]) {
    return directMapping[componentType];
  }

  const [cat, name] = componentType.split('.');
  const sanitizedCat = cat.replace(/-/g, '_');
  const sanitizedName = name.replace(/-/g, '_');
  let pluralName = sanitizedName;
  if (sanitizedName.endsWith('y')) {
    pluralName = sanitizedName.slice(0, -1) + 'ies';
  } else if (sanitizedName.endsWith('s') || sanitizedName.endsWith('x') || sanitizedName.endsWith('ch') || sanitizedName.endsWith('sh')) {
    pluralName = sanitizedName + 'es';
  } else if (sanitizedName === 'hero') {
    pluralName = 'heroes';
  } else {
    pluralName = sanitizedName + 's';
  }
  return `components_${sanitizedCat}_${pluralName}`;
}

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
  const cols = Object.keys(data).filter(k => dbCols.includes(k));
  const vals = cols.map(k => data[k]);
  const ph = vals.map((_, i) => `$${i + 1}`).join(", ");
  const quoted = cols.map((k) => `"${k}"`).join(", ");
  const { rows } = await c.query(
    `INSERT INTO "${tbl}" (${quoted}) VALUES (${ph}) RETURNING id`,
    vals
  );
  return rows[0].id;
}

async function getOrCreateFile(c, url, name) {
  if (!url) return null;
  const { rows } = await c.query(
    `SELECT id FROM files WHERE url = $1 OR name = $2 LIMIT 1`,
    [url, name]
  );
  if (rows.length > 0) {
    return rows[0].id;
  }
  
  const docId = require("crypto").randomBytes(12).toString("hex");
  const ext = url.split("?")[0].split(".").pop() || "jpg";
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  const size = 100.00;
  
  const cols = [
    "document_id", "name", "url", "ext", "mime", "size", 
    "provider", "created_at", "updated_at", "published_at"
  ];
  const vals = [
    docId, name, url, `.${ext}`, mime, size,
    "unsplash", now, now, now
  ];
  
  const { rows: insRows } = await c.query(
    `INSERT INTO files (${cols.map(col => `"${col}"`).join(", ")}) 
     VALUES (${vals.map((_, i) => `$${i + 1}`).join(", ")}) 
     RETURNING id`,
    vals
  );
  return insRows[0].id;
}

async function linkFile(c, fileId, relatedId, relatedType, field, order = 1) {
  if (!fileId) return;
  await c.query(
    `INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
     VALUES ($1, $2, $3, $4, $5)`,
    [fileId, relatedId, relatedType, field, order]
  );
}

async function deleteComponentRecursive(c, cmpId, cmpType) {
  const tbl = getTableName(cmpType);
  const nestedJunction = `${tbl}_cmps`;
  
  const existsRes = await c.query(`
    SELECT EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name = $1
    )
  `, [nestedJunction]);
  
  if (existsRes.rows[0].exists) {
    const nestedRes = await c.query(
      `SELECT cmp_id, component_type FROM "${nestedJunction}" WHERE entity_id = $1`,
      [cmpId]
    );
    for (const nc of nestedRes.rows) {
      await deleteComponentRecursive(c, nc.cmp_id, nc.component_type);
    }
    await c.query(`DELETE FROM "${nestedJunction}" WHERE entity_id = $1`, [cmpId]);
  }
  
  await c.query(
    `DELETE FROM files_related_mph WHERE related_id = $1 AND related_type = $2`,
    [cmpId, cmpType]
  );
  
  await c.query(`DELETE FROM "${tbl}" WHERE id = $1`, [cmpId]);
}

async function cleanupCrowns(c) {
  console.log("[INFO] Cleaning up existing dental-crowns page data...");
  const pageRes = await c.query("SELECT id FROM dental_crowns_pages");
  for (const page of pageRes.rows) {
    const cmpRes = await c.query(
      "SELECT cmp_id, component_type FROM dental_crowns_pages_cmps WHERE entity_id = $1",
      [page.id]
    );
    for (const cmp of cmpRes.rows) {
      await deleteComponentRecursive(c, cmp.cmp_id, cmp.component_type);
    }
    await c.query("DELETE FROM dental_crowns_pages_cmps WHERE entity_id = $1", [page.id]);
  }
  await c.query("DELETE FROM dental_crowns_pages");
  console.log("[OK] Cleanup finished.");
}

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
  console.log("[OK] Connected to database");
  await c.query("BEGIN");
  try {
    // Ensure tables exist for the new when-need-crown component
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_when_need_crowns" (
        "id" SERIAL PRIMARY KEY,
        "badge" VARCHAR(255),
        "h2" VARCHAR(255),
        "subtitle" TEXT
      );
    `);
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_when_need_crown_items" (
        "id" SERIAL PRIMARY KEY,
        "icon" VARCHAR(255),
        "title" VARCHAR(255),
        "desc" TEXT
      );
    `);
    await c.query(`
      CREATE TABLE IF NOT EXISTS "components_dental_crowns_when_need_crowns_cmps" (
        "id" SERIAL PRIMARY KEY,
        "entity_id" INT,
        "cmp_id" INT,
        "component_type" VARCHAR(255),
        "field" VARCHAR(255),
        "order" DOUBLE PRECISION
      );
    `);
    await cleanupCrowns(c);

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
        "en",
        "Dental Crowns",
        "Dental Crowns CMS Page",
        now,
        now,
        now,
      ],
    );
    console.log("[OK] Created published parent page row, ID =", parentId);

    let ord = 1;
    const lnk = (id, type) =>
      link(c, "dental_crowns_pages_cmps", parentId, id, type, ord++);

    // ── 1. HERO ──────────────────────────────────────────────────────────────
    console.log("[INFO] Seeding Hero section...");
    const heroId = await safeIns(c, "components_dental_crowns_heroes", {
      h1: "What is a dental crown?",
      h_1: "What is a dental crown?",
      subtitle: "A dental crown is a tooth-shaped cap placed over a damaged, decayed, or weakened tooth to restore its shape, size, strength, and appearance. Crowns fully enclose the visible portion of a tooth above the gum line. Materials include zirconia, lithium disilicate, porcelain-fused-to-metal, and gold alloy. They typically last 10–20 years.",
    });
    const heroImgId = await getOrCreateFile(c, "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=85&w=900", "photo-1606811971618-4486d14f3f99");
    await linkFile(c, heroImgId, heroId, "dental-crowns.hero", "image");

    // ── 1.1 WHEN NEED CROWN ──────────────────────────────────────────────────
    console.log("[INFO] Seeding When Need Crown (Indications) section...");
    const whenNeedId = await safeIns(c, "components_dental_crowns_when_need_crowns", {
      badge: "Clinical Indications",
      h2: "When Do You Need a Dental Crown?",
      subtitle: "A dental crown is recommended to protect, restore, and strengthen teeth that are compromised by decay, trauma, or wear.",
    });

    const indications = [
      {
        icon: "Bone",
        title: "Severe Tooth Decay",
        desc: "When a cavity is too large for a standard filling, a crown restores the tooth's structure and prevents further decay."
      },
      {
        icon: "Shield",
        title: "Cracked or Broken Teeth",
        desc: "Crowns hold cracked or fractured teeth together, preventing them from splitting and saving the natural root."
      },
      {
        icon: "Activity",
        title: "Post-Root Canal Protection",
        desc: "Teeth become brittle after root canal therapy. A crown provides the necessary strength to withstand bite forces."
      },
      {
        icon: "Layers",
        title: "Replacing Large Fillings",
        desc: "When an old filling fails and there is little natural tooth structure left, a crown restores functional strength."
      }
    ];

    for (let i = 0; i < indications.length; i++) {
      const indId = await safeIns(c, "components_dental_crowns_when_need_crown_items", {
        icon: indications[i].icon,
        title: indications[i].title,
        desc: indications[i].desc
      });
      await c.query(
        `INSERT INTO components_dental_crowns_when_need_crowns_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.when-need-crown-item', 'items', $3)`,
        [whenNeedId, indId, i + 1]
      );
    }

    // ── 2. JOURNEY (PROCEDURE) ───────────────────────────────────────────────
    console.log("[INFO] Seeding Journey (Procedure) section...");
    const jrId = await safeIns(c, "components_dental_crowns_journeys", {
      badge: "Clinical Journey",
      h2: "The Dental Crown Procedure: Step by Step",
      h_2: "The Dental Crown Procedure: Step by Step",
      subtitle: "Most patients complete their crown in 2 appointments.",
    });
    const steps = [
      {
        num: "30–45 min",
        title: "Initial Examination and Diagnosis",
        desc: "Your dentist conducts a thorough clinical examination, including digital X-rays, to assess bone levels, root health, and the extent of tooth damage. If underlying infection, fracture below the bone, or insufficient tooth structure is detected, prerequisite treatments (such as root canal therapy, build-up core, or post-and-core restoration) will be discussed and planned before crown placement proceeds.",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5"
      },
      {
        num: "45–60 min",
        title: "Tooth Preparation",
        desc: "Under local anaesthesia, the dentist removes decayed tissue and reshapes the tooth by reducing its outer dimensions by approximately 1–2 mm circumferentially and 1.5–2 mm occlusally. The amount of tooth removed varies by material: monolithic zirconia requires less reduction than layered ceramic. An intraoral digital scanner or a traditional impression material then captures a precise three-dimensional record of the prepared tooth. At clinics using in-house CAD/CAM technology, the digital scan is sent directly to the milling unit; at others, a physical impression is sent to a dental laboratory.",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
      },
      {
        num: "15–20 min",
        title: "Temporary Crown Placement",
        desc: "When the final crown is being fabricated at an external laboratory, a temporary acrylic or bis-acryl crown is cemented with a soft temporary cement to protect the prepared tooth and maintain aesthetics. Patients are advised to avoid sticky or hard foods and to chew on the opposite side.",
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600"
      },
      {
        num: "1–14 days",
        title: "Crown Fabrication",
        desc: "Depending on technology, a dental technician uses the digital or physical record to design and fabricate the crown. With CAD/CAM milling, a solid block of zirconia or lithium disilicate ceramic is machined, fired in a furnace at over 1,500°C to reach final hardness, and then hand-finished and glazed by a technician to match the shade of adjacent teeth.",
        image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600"
      },
      {
        num: "30–45 min",
        title: "Crown Try-In & Cementation",
        desc: "At the delivery appointment, the temporary crown is removed and the tooth is cleaned. The dentist seats the final crown and evaluates fit, margin integrity, contacts with adjacent teeth, and occlusion. Once confirmed, the crown is permanently bonded using a high-strength resin cement, and any excess cement is meticulously removed from the gingival sulcus to prevent inflammation.",
        image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=600"
      },
      {
        num: "1-2 weeks later",
        title: "Post-Placement Review",
        desc: "A follow-up review (typically 15-20 min) allows the dentist to assess gingival (gum) health around the crown margin, verify occlusal stability, and make any minor adjustments. Well-fitting crown margins that sit at or just above the gum line are associated with better long-term gingival health.",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5"
      }
    ];
    for (let i = 0; i < steps.length; i++) {
      const stepId = await safeIns(c, "components_dental_crowns_journey_steps", {
        num: steps[i].num,
        title: steps[i].title,
        desc: steps[i].desc
      });
      const stepImgId = await getOrCreateFile(c, steps[i].image, `step-${i + 1}-img`);
      await linkFile(c, stepImgId, stepId, "dental-crowns.journey-step", "image");
      
      await c.query(
        `INSERT INTO components_dental_crowns_journeys_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.journey-step', 'steps', $3)`,
        [jrId, stepId, i + 1]
      );
    }

    // ── 3. CROWN TYPES ───────────────────────────────────────────────────────
    console.log("[INFO] Seeding Crown Materials Offer...");
    const ctId = await safeIns(c, "components_dental_crowns_crown_types", {
      badge: "Treatment Options",
      h2: "Choose the Right Crown Material",
      h_2: "Choose the Right Crown Material",
      subtitle: "Every patient is unique. We match the perfect crown material to your bite force, tooth position, and aesthetic goals.",
    });
    const materials = [
      {
        id: "zirconia",
        name: "Zirconia Crowns",
        material: "Zirconia",
        lifespan: "15–20+ years with proper maintenance.",
        best_for: "Posterior teeth (premolars and molars) subject to heavy chewing forces; patients who grind their teeth (bruxism); patients with metal allergies.",
        price_range: "$121",
        recommended: false,
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516441.png",
        pros: [
          "Flexural strength: Monolithic zirconia typically demonstrates flexural strength between 900 – 1,200 MPa — considerably higher than lithium disilicate (approximately 360 – 400 MPa) or conventional porcelain.",
          "Biocompatibility: Zirconia is hypoallergenic and contains no metal ions, making it appropriate for patients with metal sensitivities.",
          "CAD/CAM production: Crowns are milled from pre-sintered zirconia blocks using computer-aided design and manufacturing technology, ensuring dimensional precision."
        ],
        cons: []
      },
      {
        id: "emax",
        name: "Lithium Disilicate Crowns (e.max)",
        material: "Lithium",
        lifespan: "10–15 years. A long-term clinical study by Gehrt et al. (Clinical and Oral Investigations, 2013) reported a survival rate of approximately 87.9% for anterior lithium disilicate crowns over ten years.",
        best_for: "Front teeth and visible premolars; patients who prioritise the most natural-looking result.",
        price_range: "$239",
        recommended: false,
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516422.png",
        pros: [
          "Flexural strength: Approximately 360 – 400 MPa — adequate for anterior and premolar regions but less suited to high-stress molar positions.",
          "Aesthetics: The material's natural translucency allows it to blend seamlessly with adjacent teeth, even in challenging situations such as single-tooth restorations surrounded by natural enamel.",
          "Fabrication: Available in both pressed and CAD/CAM milled variants; pressed e.max is associated with superior marginal fit in published clinical studies."
        ],
        cons: []
      },
      {
        id: "pfm",
        name: "Porcelain-Fused-to-Metal (PFM) Crowns",
        material: "PFM",
        lifespan: "10–15 years.",
        best_for: "Patients seeking a cost-effective, durable solution for any tooth position; patients whose budget constrains the use of all-ceramic options.",
        price_range: "$139",
        recommended: false,
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516392.png",
        pros: [
          "Durability: Reliable, well-documented long-term survival data.",
          "Aesthetics: The metal core can produce a grey or dark line at the gingival margin as the gum naturally recedes with age — a cosmetic drawback that all-ceramic crowns avoid.",
          "Maintenance: The porcelain veneer layer is susceptible to chipping under high lateral forces."
        ],
        cons: []
      }
    ];
    for (let i = 0; i < materials.length; i++) {
      const matId = await safeIns(c, "components_dental_crowns_crown_type_items", {
        name: materials[i].name,
        material: materials[i].material,
        lifespan: materials[i].lifespan,
        best_for: materials[i].best_for,
        price_range: materials[i].price_range,
        recommended: materials[i].recommended,
        pros: JSON.stringify(materials[i].pros),
        cons: JSON.stringify(materials[i].cons)
      });
      const matIconId = await getOrCreateFile(c, materials[i].icon, `${materials[i].id}-icon`);
      await linkFile(c, matIconId, matId, "dental-crowns.crown-type-item", "icon");
      
      await c.query(
        `INSERT INTO components_dental_crowns_crown_types_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.crown-type-item', 'items', $3)`,
        [ctId, matId, i + 1]
      );
    }

    // ── 4. LIFESPAN ──────────────────────────────────────────────────────────
    console.log("[INFO] Seeding Lifespan (Longevity) section...");
    const lsId = await safeIns(c, "components_dental_crowns_lifespans", {
      badge: "Longevity",
      h2: "How Long Do Dental Crowns Last?",
      h_2: "How Long Do Dental Crowns Last?",
      subtitle: "Crown longevity is not determined by material alone. Published clinical evidence identifies the following as primary determinants of survival",
    });
    const factors = [
      {
        title: "Occlusal Loading",
        desc: "Excessive forces from bruxism (night grinding) are the most common cause of premature failure. A custom night guard protects your investment."
      },
      {
        title: "Gingival Health",
        desc: "Untreated periodontitis leads to bone loss and crown instability. Meticulous flossing and gum care are critical for longevity."
      },
      {
        title: "Quality of Cementation",
        desc: "Microleakage between crown and tooth allows bacteria infiltration. We use premium resin cements for an airtight, clinical seal."
      },
      {
        title: "Professional Maintenance",
        desc: "Routine examinations help detect marginal wear and secondary caries before failure occurs. Regular cleanings are essential."
      }
    ];
    for (let i = 0; i < factors.length; i++) {
      const facId = await safeIns(c, "components_dental_crowns_lifespan_factors", {
        title: factors[i].title,
        desc: factors[i].desc
      });
      await c.query(
        `INSERT INTO components_dental_crowns_lifespans_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.lifespan-factor', 'factors', $3)`,
        [lsId, facId, i + 1]
      );
    }

    // ── 5. CARE ──────────────────────────────────────────────────────────────
    console.log("[INFO] Seeding Care (Aftercare) section...");
    const careId = await safeIns(c, "components_dental_crowns_cares", {
      badge: "Aftercare",
      h2: "Crown Care: How to Protect Your Investment",
      h_2: "Crown Care: How to Protect Your Investment",
      subtitle: "A dental crown does not decay, but the natural tooth structure underneath it can. Moreover, the gum tissue surrounding the crown requires the same level of care as any natural tooth. The following clinical guidance is aligned with recommendations from the American Dental Association (ADA) and the American Academy of Periodontology (AAP).",
    });
    const careItems = [
      {
        title: "Daily cleaning",
        desc: "Brush twice daily with a soft-bristled toothbrush and fluoride toothpaste. Pay particular attention to the gingival margin — the junction between the crown and the gum — where plaque accumulates most readily."
      },
      {
        title: "Flossing",
        desc: "Floss once daily. When removing the floss from between the crowned tooth and its neighbour, slide it out sideways rather than pulling it upward, to avoid dislodging a temporary crown or loosening a permanent one."
      },
      {
        title: "Interdental brushes or water flossers",
        desc: "For patients with bridges or adjacent implants, interdental brushes or an oral irrigator (water flosser) can clean areas that floss reaches with difficulty."
      },
      {
        title: "Night guard for bruxers",
        desc: "Patients diagnosed with bruxism should wear a custom-fabricated occlusal splint to distribute nocturnal grinding forces and protect both the crown and the opposing natural teeth."
      },
      {
        title: "Professional maintenance",
        desc: "Schedule a check-up every six months. Your dentist will assess the crown margin, probe gingival health, and polish surfaces to remove stain. Routine professional cleaning also prevents the subgingival bacterial accumulation that compromises the crown's long-term stability."
      },
      {
        title: "Avoid excessive force",
        desc: "Dental crowns, including zirconia, can fracture under extreme lateral forces such as those produced by habitual ice-chewing, nail-biting, or opening packaging with teeth. These habits should be discontinued."
      },
      {
        title: "Hard biting habits",
        desc: "Do not use crowned teeth to bite very hard objects or apply extreme lateral force that exceeds normal occlusal loading."
      },
      {
        title: "Sensitivity post-cementation",
        desc: "Mild temperature sensitivity is normal for 1–4 weeks after crown placement, particularly if the tooth has a vital (living) pulp. If sensitivity persists beyond four weeks or is accompanied by spontaneous pain, contact your dentist — this may indicate inflammation of the pulp requiring review."
      }
    ];
    for (let i = 0; i < careItems.length; i++) {
      const tipId = await safeIns(c, "components_dental_crowns_care_tip_items", {
        title: careItems[i].title,
        desc: careItems[i].desc
      });
      await c.query(
        `INSERT INTO components_dental_crowns_cares_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.care-tip-item', 'items', $3)`,
        [careId, tipId, i + 1]
      );
    }

    // ── 6. DECISION GUIDE ────────────────────────────────────────────────────
    console.log("[INFO] Seeding Decision Guide (Comparison Matrix) section...");
    const dgId = await safeIns(c, "components_dental_crowns_decision_guides", {
      badge: "Comparison Matrix",
      h2: "Crown vs Veneer vs Implant: Which Is Right for You?",
      h_2: "Crown vs Veneer vs Implant: Which Is Right for You?",
      subtitle: "The choice between a crown, a veneer, and an implant depends on the structural condition of the existing tooth, the nature of the clinical problem, and long-term treatment goals.",
      crown_title: "Dental Crown",
      crown_description: "Fully caps a severely damaged, decayed, or root-canal treated tooth to restore functionality and strength.",
      veneer_title: "Porcelain Veneer",
      veneer_description: "A thin ceramic shell bonded to the front surface of a tooth, ideal for cosmetic chips, gaps, or staining.",
      implant_title: "Dental Implant",
      implant_description: "An artificial tooth root placed in the jawbone to replace a completely missing tooth from root to crown.",
      comparison_title: "Detailed Treatment Comparison",
      comparison_footnote: "Prices and outcomes vary based on individual cases. Consult our dental specialists for advice."
    });
    const dgRows = [
      {
        situation: "Tooth present, structurally sound, cosmetic issue only",
        recommendation: "Veneer",
        crown_type: "Veneer"
      },
      {
        situation: "Tooth present, structurally compromised",
        recommendation: "Crown",
        crown_type: "Crown"
      },
      {
        situation: "Tooth present, heavily damaged / non-restorable",
        recommendation: "Extraction + Implant",
        crown_type: "Extraction + Implant"
      },
      {
        situation: "Tooth missing",
        recommendation: "Implant (preferred) or Bridge",
        crown_type: "Implant (preferred) or Bridge"
      }
    ];
    for (let i = 0; i < dgRows.length; i++) {
      const rowId = await safeIns(c, "components_dental_crowns_decision_rows", {
        situation: dgRows[i].situation,
        recommendation: dgRows[i].recommendation,
        crown_type: dgRows[i].crown_type
      });
      await c.query(
        `INSERT INTO components_dental_crowns_decision_guides_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.decision-row', 'rows', $3)`,
        [dgId, rowId, i + 1]
      );
    }

    const compRows = [
      {
        feature: "Aesthetics",
        zirconia: "Very good",
        emax: "Excellent",
        pfm: "Good"
      },
      {
        feature: "Strength (MPa)",
        zirconia: "900 – 1,200",
        emax: "360 – 400",
        pfm: "400 – 600"
      },
      {
        feature: "Best position",
        zirconia: "Posterior",
        emax: "Anterior / premolar",
        pfm: "Any"
      },
      {
        feature: "Metal-free",
        zirconia: "✓",
        emax: "✓",
        pfm: "✗"
      },
      {
        feature: "Lifespan",
        zirconia: "15 – 20+ yrs",
        emax: "10 – 15 yrs",
        pfm: "10 – 15 yrs"
      },
      {
        feature: "Bruxism suitability",
        zirconia: "✓✓",
        emax: "✗",
        pfm: "✓"
      },
      {
        feature: "Estimated cost",
        zirconia: "●●●●",
        emax: "●●●●",
        pfm: "●●●"
      }
    ];
    for (let i = 0; i < compRows.length; i++) {
      const rowId = await safeIns(c, "components_dental_crowns_comparison_rows", {
        feature: compRows[i].feature,
        zirconia: compRows[i].zirconia,
        emax: compRows[i].emax,
        pfm: compRows[i].pfm
      });
      await c.query(
        `INSERT INTO components_dental_crowns_decision_guides_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.comparison-row', 'comparison_rows', $3)`,
        [dgId, rowId, i + 1]
      );
    }

    // ── 7. WHY CHOOSE US ─────────────────────────────────────────────────────
    console.log("[INFO] Seeding Why Choose Us section...");
    const wcId = await safeIns(c, "components_dental_crowns_why_chooses", {
      badge: "Why Choose Us",
      h2: "Why Choose Saigon International Dental Clinic?",
      h_2: "Why Choose Saigon International Dental Clinic?",
      subtitle: "Delivering international-standard dental care with transparency, precision, and patient-first service.",
      trust_info: "Trusted by local and international patients seeking high-quality dental care.",
    });
    const pillars = [
      {
        title: "International Treatment Standards",
        desc: "The clinic operates according to international clinical protocols for sterilisation, infection control, and material selection, ensuring premium global-standard care."
      },
      {
        title: "Comprehensive Diagnostic Approach",
        desc: "Every case begins with a full clinical examination and digital imaging to ensure no underlying pathology is overlooked."
      },
      {
        title: "Transparent Treatment Planning",
        desc: "Patients receive a written treatment plan with detailed procedures, timelines, and itemised costs — no hidden charges."
      },
      {
        title: "Premium Materials",
        desc: "The clinic uses internationally sourced zirconia and lithium disilicate systems with traceable quality and proven longevity."
      },
      {
        title: "Multilingual Service",
        desc: "Support in Vietnamese and English ensures accessibility for local and international patients."
      },
      {
        title: "Flexible Scheduling",
        desc: "Open Monday – Saturday, 8:00 AM – 8:00 PM | Sunday, 8:00 AM – 5:00 PM, accommodating busy professionals and international visitors."
      }
    ];
    for (let i = 0; i < pillars.length; i++) {
      const pilId = await safeIns(c, "components_dental_crowns_why_choose_items", {
        title: pillars[i].title,
        desc: pillars[i].desc
      });
      await c.query(
        `INSERT INTO components_dental_crowns_why_chooses_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.why-choose-item', 'items', $3)`,
        [wcId, pilId, i + 1]
      );
    }

    // ── 8. FAQ ───────────────────────────────────────────────────────────────
    console.log("[INFO] Seeding FAQ section...");
    const faqId = await safeIns(c, "components_dental_crowns_faqs", {
      badge: "FAQ",
      h2: "Dental Crowns — Frequently Asked Questions",
      h_2: "Dental Crowns — Frequently Asked Questions",
    });
    const faqs = [
      {
        q: "What is a dental crown and when do I need one?",
        a: "A dental crown is a tooth-shaped cap that covers a damaged or weakened tooth to restore its function and appearance. You need one after root canal treatment, when a cavity is too large for a filling, when a tooth is cracked, or when existing large restorations compromise structural integrity."
      },
      {
        q: "How long does the dental crown procedure take?",
        a: "The procedure typically spans two appointments over one to two weeks when crowns are fabricated at an external laboratory. Clinics with in-house CAD/CAM technology can complete crown preparation, fabrication, and cementation in a single extended visit."
      },
      {
        q: "Is the dental crown procedure painful?",
        a: "The procedure is performed under local anaesthesia and is not painful during the appointment. Mild sensitivity and gum soreness for one to four weeks afterwards is normal. Prolonged or spontaneous pain beyond this period warrants review by your dentist."
      },
      {
        q: "What is the difference between zirconia and e.max crowns?",
        a: "Zirconia crowns are stronger (900 – 1,200 MPa) and best suited for posterior teeth and patients who grind their teeth. E.max (lithium disilicate) crowns offer superior translucency and natural aesthetics, making them preferable for front teeth. Both are metal-free and biocompatible."
      },
      {
        q: "Can a crowned tooth still get decay?",
        a: "The crown material itself does not decay. However, the natural tooth structure beneath the crown is still susceptible. Bacteria that penetrate the crown margin — particularly in patients with poor oral hygiene — can cause secondary (recurrent) caries at the crown-tooth interface. This is why continued brushing, flossing, and professional cleaning remain essential."
      },
      {
        q: "How much do dental crowns cost in Ho Chi Minh City?",
        a: "Crown costs in Ho Chi Minh City vary by material, tooth position, and clinical complexity. Porcelain-fused-to-metal crowns are the most cost-effective; high-translucency zirconia and lithium disilicate carry a premium. SG International Dental provides a written estimate at consultation. Contact the clinic at +84 96 226 8811 for current pricing."
      },
      {
        q: "Do dental crowns look natural?",
        a: "Modern all-ceramic crowns — particularly lithium disilicate (e.max) — closely replicate the optical properties of natural enamel, including translucency, surface texture, and shade variation. Experienced dental technicians hand-characterise each crown to match the adjacent teeth. Patients should choose their material based on aesthetic requirements and tooth position."
      },
      {
        q: "What should I avoid after getting a crown?",
        a: "For the first 24 hours, avoid sticky or very hard foods. Long-term, avoid chewing ice, opening packaging with your teeth, and biting nails. If you grind your teeth at night, wear a custom-fitted night guard. Maintain regular flossing at the gum margin to prevent gum disease and secondary decay."
      },
      {
        q: "What is the difference between a crown and a veneer?",
        a: "A crown covers the entire tooth to restore both strength and appearance. A veneer covers only the front surface of a tooth for cosmetic improvement and involves minimal tooth reduction. Veneers are appropriate for structurally sound teeth with cosmetic issues; crowns are required when a tooth is structurally compromised. (Source: Cleveland Clinic)"
      },
      {
        q: "How do I know if my dental crown needs replacing?",
        a: "Signs that a crown may need assessment or replacement include: visible cracking or chipping of the ceramic, pain or sensitivity that was not present before, a loose or rocking sensation, a visible gap or dark line at the gum margin, or evidence of secondary decay on X-ray. Contact your dentist if you experience any of these."
      }
    ];
    for (let i = 0; i < faqs.length; i++) {
      const faqItemId = await safeIns(c, "components_dental_crowns_faq_items", {
        q: faqs[i].q,
        a: faqs[i].a
      });
      await c.query(
        `INSERT INTO components_dental_crowns_faqs_cmps (entity_id, cmp_id, component_type, field, "order")
         VALUES ($1, $2, 'dental-crowns.faq-item', 'questions', $3)`,
        [faqId, faqItemId, i + 1]
      );
    }

    // ── 9. CTA ───────────────────────────────────────────────────────────────
    console.log("[INFO] Seeding CTA section...");
    const ctaId = await safeIns(c, "components_dental_crowns_ctas", {
      heading: "Restore Your Tooth Today",
      button_link: "/contact"
    });
    // ── Link components to Published page in the correct frontend sequence ──
    console.log("[INFO] Linking layout components in frontend sequence...");
    await lnk(heroId, "dental-crowns.hero");
    await lnk(whenNeedId, "dental-crowns.when-need-crown");
    await lnk(ctId, "dental-crowns.crown-types");
    await lnk(jrId, "dental-crowns.journey");
    await lnk(lsId, "dental-crowns.lifespan");
    await lnk(careId, "dental-crowns.care");
    await lnk(dgId, "dental-crowns.decision-guide");
    await lnk(wcId, "dental-crowns.why-choose");
    await lnk(faqId, "dental-crowns.faq");
    await lnk(ctaId, "dental-crowns.cta");

    // Create draft parent row and copy components using cloner
    console.log("[INFO] Creating Draft parent page row...");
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

    console.log("[INFO] Cloning component associations to Draft parent page...");
    await cloneServicePageDraft(
      c,
      parentId,
      draftId,
      "dental_crowns_pages_cmps",
    );
    console.log("[OK] Draft row created and isolated successfully, ID =", draftId);

    await c.query("COMMIT");
    console.log("[SUCCESS] Dental Crowns page data has been fully seeded! 🎉");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[FATAL ERROR] Migration failed:", err.message);
    process.exit(1);
  } finally {
    await c.end();
  }
}
run();
