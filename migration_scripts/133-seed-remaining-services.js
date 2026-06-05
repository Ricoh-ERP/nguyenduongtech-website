#!/usr/bin/env node

/**
 * Migration Script 133: Seed Remaining Service Pages via REST API
 *
 * Seeds the full page contents for:
 *   - General Dentistry
 *   - Dental Implants
 *   - Dental Crowns
 *   - Dental Braces
 *   - Dental Veneers
 *
 * Run:
 *   node migration_scripts/133-seed-remaining-services.js
 *
 * Force overwrite existing content:
 *   node migration_scripts/133-seed-remaining-services.js --force
 */

const fs = require("fs");
const path = require("path");

// Load environment variables from frontend/.env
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

const frontendEnvPath = path.join(__dirname, "../frontend/.env");
loadEnv(frontendEnvPath);

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";

// ─── SERVICES DATA ───────────────────────────────────────────────────────────

const SERVICES = {
  // 1. GENERAL DENTISTRY
  "general-dentistry": {
    title: "General Dentistry Services | SG International Dental",
    description:
      "Routine dental exams, professional cleaning, fillings, root canals, extractions and more. Evidence-based general dentistry at SG International Dental, Ho Chi Minh City.",
    layout: [
      {
        __component: "general-dentistry.hero",
        h1: "What is general dentistry?",
        subtitle:
          "General dentistry is the primary specialty of dental care, focusing on diagnosing, preventing, and treating common oral health issues. It includes routine exams, professional teeth cleanings, fillings, root canal treatments, extractions, and removable prosthodontics.",
      },
      {
        __component: "general-dentistry.importance",
        badge: "Why It Matters",
        h2: "Why are routine dental exams essential?",
        subtitle:
          "Oral health is inseparable from overall physical health. Routine checkups and professional scaling are recommended at least twice a year to prevent gum disease and detect systemic health links such as cardiovascular risk or diabetes early.",
        image: null,
        items: [
          {
            title: "Cardiovascular Disease",
            desc: "Gum inflammation is linked to increased cardiovascular risk.",
          },
          {
            title: "Diabetes",
            desc: "Periodontal disease worsens blood sugar control in diabetic patients.",
          },
          {
            title: "Respiratory Infections",
            desc: "Oral bacteria can be inhaled, increasing pulmonary infection risk.",
          },
        ],
      },
      {
        __component: "general-dentistry.services",
        badge: "Included Services",
        h2: "What does general dentistry include?",
        subtitle:
          "Comprehensive general dentistry services include: professional teeth cleaning, dental X-rays, composite fillings, root canal treatments, tooth extractions, and removable dentures.",
        items: [
          {
            title: "Professional Oral Hygiene",
            desc: "Professional scaling removes supragingival and subgingival plaque, which contribute to gingivitis and periodontitis, the leading causes of tooth loss in adults.",
          },
          {
            title: "Dental Exams & Screening",
            desc: "Every general dental visit includes a comprehensive oral examination: evaluating all teeth for decay, checking bite alignment, and screening soft tissues.",
          },
          {
            title: "Composite Fillings",
            desc: "When a tooth has minor decay or cracks, composite resin fillings restore both function and aesthetics, matching your natural enamel color.",
          },
          {
            title: "Root Canal Treatment",
            desc: "Modern root canal therapy, performed under local anaesthesia, removes infected pulp from the root canal system, saving the natural tooth structure.",
          },
          {
            title: "Tooth Extractions",
            desc: "Extractions are indicated when a tooth is unrestorable due to severe decay, fracture, or periodontal bone loss. Includes wisdom teeth extraction.",
          },
          {
            title: "Removable Dentures",
            desc: "For patients missing multiple teeth, removable dentures made from acrylic or flexible nylon help restore chewing function and aesthetics.",
          },
        ],
      },
      {
        __component: "general-dentistry.process",
        badge: "Step-by-Step Process",
        h2: "What happens during a general dentistry appointment?",
        subtitle:
          "A routine appointment is designed to be comfortable and comprehensive, combining diagnostics with preventive maintenance.",
        steps: [
          {
            num: "01",
            title: "Comprehensive Oral Exam",
            desc: "The dentist reviews your recent medical history, examines all teeth and gum tissues, assesses your bite, and determines if dental X-rays are needed.",
          },
          {
            num: "02",
            title: "Professional Cleaning",
            desc: "Plaque and tartar are removed using ultrasonic scaling, then hand instruments clean interdental spaces. A polishing paste is applied to smooth all surfaces.",
          },
          {
            num: "03",
            title: "Performing Treatment",
            desc: "If decay, infection, or other conditions are found, treatment options are clearly discussed before proceeding. All costs are communicated upfront.",
          },
          {
            num: "04",
            title: "At-Home Care & Follow-Up",
            desc: "You receive personalised guidance on brushing techniques, flossing, and dietary habits. A six-month follow-up schedule is recommended.",
          },
        ],
      },
      {
        __component: "general-dentistry.pricing",
        badge: "Transparent Pricing",
        h2: "General Dentistry Services — Pricing",
        subtitle:
          "Prices are for reference only and will be confirmed during consultation. No hidden fees.",
        rows: [
          {
            service: "Teeth Scaling — mild plaque",
            price: "300,000 ₫",
            note: "Per visit",
          },
          {
            service: "Teeth Scaling — heavy tartar",
            price: "500,000 ₫",
            note: "Per visit",
          },
          {
            service: "Composite Filling — small cavity",
            price: "300,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Composite Filling — large cavity",
            price: "500,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Root Canal — 1–3 canals (high-tech)",
            price: "1,000,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Root Canal — retreatment / complex",
            price: "2,000,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Simple Extraction (1–2 roots)",
            price: "390,000 – 690,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Wisdom Tooth Extraction — simple",
            price: "1,500,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Wisdom Tooth Extraction — complex impacted",
            price: "4,000,000 ₫",
            note: "Per tooth",
          },
          {
            service: "Teeth Whitening — standard",
            price: "2,000,000 ₫",
            note: "2 arches",
          },
        ],
        disclaimer:
          "Prices are for reference only and will be confirmed during consultation. No hidden fees.",
      },
      {
        __component: "general-dentistry.why-us",
        badge: "Why Choose Us",
        h2: "Why Do Patients Choose SG International Dental For General Dentistry Services?",
        items: [
          {
            title: "Highly Qualified Team",
            desc: "Our leading specialist, Dr. Binh, has over 15 years of clinical experience. All treating dentists have completed accredited training programs.",
          },
          {
            title: "Modern Diagnostic Technology",
            desc: "We use digital dental X-rays (lower radiation than conventional), ultrasonic scalers, and rotary endodontic systems for root canals.",
          },
          {
            title: "Transparent Pricing",
            desc: "All costs are fully disclosed before any procedure begins. No hidden fees or surprise invoices.",
          },
          {
            title: "Certified Dental Materials",
            desc: "Composite resins, root canal sealers, and dental cements are exclusively sourced from internationally certified manufacturers.",
          },
        ],
      },
      {
        __component: "general-dentistry.faq",
        badge: "FAQ",
        h2: "General Dentistry FAQs",
        questions: [
          {
            q: "How often should I go for a routine dental checkup?",
            a: "The ADA recommends visiting a dentist at least once or twice a year. However, frequency depends on your individual risk profile.",
          },
          {
            q: "Does scaling (teeth cleaning) damage tooth enamel?",
            a: "No. Scaling specifically targets calculus and plaque deposits on the tooth surface and at the gumline. It does not remove enamel.",
          },
        ],
      },
      {
        __component: "general-dentistry.cta",
        heading: "Ready to Book a General Dentistry Appointment?",
        button_link: "/contact",
      },
    ],
  },

  // 2. DENTAL IMPLANTS
  "dental-implants": {
    title: "Dental Implants Vietnam | Saigon International Dental Clinic",
    description:
      "Restore your smile and chewing function with advanced dental implants at Saigon International Dental Clinic. High-quality care for lasting results.",
    layout: [
      {
        __component: "dental-implants.hero",
        h1: "What're Dental Implants?",
        subtitle:
          "Restore your smile and chewing function with advanced dental implants at Saigon International Dental Clinic. High-quality care for lasting results.",
      },
      {
        __component: "dental-implants.what-are-implants",
        badge: "What Are Implants?",
        h2: "What Exactly Are Dental Implants?",
        body: "A dental implant is a titanium post surgically placed into the jawbone, serving as a sturdy root for a replacement tooth (crown). Implants look, feel, and function like natural teeth, offering a permanent solution for missing teeth.",
      },
      {
        __component: "dental-implants.structure",
        badge: "Structure",
        h2: "The Three Parts of a Dental Implant",
        subtitle:
          "Understanding the components of a dental implant: the implant fixture (titanium post), the abutment (connector), and the prosthetic crown.",
      },
      {
        __component: "dental-implants.procedure",
        badge: "Process",
        h2: "Your Dental Implant Procedure Step-by-Step",
        subtitle:
          "A typical implant treatment spans 3 to 6 months to allow osseointegration, completed in three primary stages.",
        steps: [
          {
            num: "01",
            title: "Consultation & 3D Imaging",
            duration: "1 Day",
            desc: "Comprehensive clinical exam and CT cone beam scan to assess bone density and plan implant placement.",
          },
          {
            num: "02",
            title: "Implant Post Placement",
            duration: "1 Hour",
            desc: "Minimally invasive surgical placement of the titanium fixture under local anesthesia.",
          },
          {
            num: "03",
            title: "Osseointegration & Healing",
            duration: "3-6 Months",
            desc: "The implant post fuses naturally with the jawbone, creating a strong anchor for the replacement tooth.",
          },
          {
            num: "04",
            title: "Abutment & Crown Attachment",
            duration: "2 Days",
            desc: "Attachment of the connector and the custom-designed crown to complete the restoration.",
          },
        ],
      },
      {
        __component: "dental-implants.why-choose-us",
        badge: "Why Us",
        h2: "Why Saigon International Dental for Implants?",
        subtitle:
          "We combine world-class expertise, digital diagnostic technology, and genuine FDA-approved implant materials.",
        items: [
          {
            title: "Certified Implant Specialists",
            desc: "Our surgeons have advanced postgraduate training in implantology from top international institutions.",
          },
          {
            title: "Digital Guided Surgery",
            desc: "3D surgical guides improve precision, reduce healing times, and minimize post-operative discomfort.",
          },
          {
            title: "Lifetime Warranty",
            desc: "We offer lifetime warranties on premium implant systems including Straumann and Nobel Biocare.",
          },
        ],
      },
      {
        __component: "dental-implants.doctors",
        badge: "Our Team",
        h2: "Meet Our Certified Implant Surgeons",
        doctors: [
          {
            name: "Dr. Nguyen Hai Binh",
            role: "Chief Surgeon · Implantology",
            credentials:
              "Doctor of Dental Surgery, Military Medical Academy. Specialist Level I in Odonto-Stomatology, Hue University. 20+ years experience.",
          },
          {
            name: "Dr. Bui Huy Chuong",
            role: "Chief Surgeon · Implantology",
            credentials:
              "Graduated with honors, Hue University. Advanced training SNU Implant Program, South Korea. 15+ years experience.",
          },
        ],
      },
      {
        __component: "dental-implants.brands",
        badge: "Brands",
        h2: "FDA - Approved Implant Brands We Use",
        subtitle:
          "We use only genuine, internationally certified implant systems from leading global manufacturers.",
        items: [
          {
            name: "Straumann Implants",
            desc: "Swiss-made premium system with SLA active surface for faster healing and lifetime warranty.",
          },
          {
            name: "Nobel Biocare",
            desc: "American-Swedish pioneer in implantology, excellent for All-on-4 full-arch restorations.",
          },
          {
            name: "Biotem Implants",
            desc: "South Korean high-quality, cost-effective system with excellent primary stability.",
          },
        ],
      },
      {
        __component: "dental-implants.testimonials",
        badge: "Testimonials",
        h2: "What Our International Patients Say",
        items: [
          {
            name: "Walker Eric",
            country: "USA",
            stars: 5,
            text: "I came to Ho Chi Minh City for a dental implant, and the experience was better than I expected. The surgery was quick, and the recovery was smoother than I thought.",
          },
          {
            name: "Madi Mnuny",
            country: "Canada",
            stars: 5,
            text: "I had a missing tooth for a long time before choosing to do a dental implant here. The implant process was not scary at all, and healing went well.",
          },
        ],
      },
      {
        __component: "dental-implants.pricing",
        badge: "Vietnam Pricing",
        h2: "Dental Implant Costs in Vietnam",
        subtitle:
          "Compare our high-quality implant system packages. We provide transparent, fully inclusive quotes.",
        rows: [
          {
            type: "Biotem Implant (Korea)",
            price: "$750",
            brand: "Biotem",
            warranty: "8 Years",
            recommended: false,
          },
          {
            type: "Dentium Implant (USA)",
            price: "$950",
            brand: "Dentium",
            warranty: "10 Years",
            recommended: false,
          },
          {
            type: "Straumann SLA (Swiss)",
            price: "$1,450",
            brand: "Straumann",
            warranty: "Lifetime",
            recommended: true,
          },
        ],
        disclaimer:
          "Prices include implant post, abutment, standard crown, and all surgery fees.",
      },
      {
        __component: "dental-implants.indications",
        badge: "Is It For You?",
        h2: "Who Can Get Dental Implants?",
        subtitle:
          "Most adults with good general health and sufficient jawbone density are excellent candidates for implants.",
        items: [
          {
            title: "Single Missing Tooth",
            desc: "Replaces a single tooth without grinding adjacent healthy teeth.",
            suitable: true,
          },
          {
            title: "Multiple Missing Teeth",
            desc: "Supports dental bridges to replace several missing teeth in a row.",
            suitable: true,
          },
          {
            title: "Full Arch Missing Teeth",
            desc: "All-on-4 or All-on-6 full arch restoration options.",
            suitable: true,
          },
          {
            title: "Insufficient Bone Density",
            desc: "May require bone grafting or sinus lift procedure prior to implant placement.",
            suitable: false,
          },
        ],
      },
      {
        __component: "dental-implants.types",
        badge: "Options",
        h2: "Advanced Implant Placement Techniques",
        subtitle:
          "We offer tailored techniques to suit your clinical situation and timeline.",
        items: [
          {
            title: "Single Tooth Implant",
            desc: "Standard placement of a single fixture and custom porcelain crown.",
            best_for: "Individual missing teeth",
          },
          {
            title: "All-on-4 / All-on-6",
            desc: "Full arch fixed bridge supported by 4 or 6 strategically placed implants.",
            best_for: "Complete tooth loss on upper or lower jaw",
          },
          {
            title: "Immediate Loading Implants",
            desc: "Placement of a temporary crown on the same day as implant surgery.",
            best_for: "Front teeth restorations",
          },
        ],
      },
      {
        __component: "dental-implants.benefits",
        badge: "Benefits",
        h2: "Clinical Benefits of Dental Implants",
        subtitle:
          "Dental implants offer significant health and lifestyle advantages over traditional dentures and bridges.",
        items: [
          {
            title: "Prevents Bone Loss",
            desc: "Implants stimulate the jawbone, preventing the natural bone resorption that occurs when teeth are missing.",
          },
          {
            title: "Protects Adjacent Teeth",
            desc: "Unlike dental bridges, implants do not require grinding down neighboring teeth, preserving natural tooth structure.",
          },
          {
            title: "Restores Chewing Force",
            desc: "Implants restore up to 95% of natural chewing force, allowing you to eat all your favorite foods comfortably.",
          },
        ],
      },
      {
        __component: "dental-implants.faq",
        badge: "FAQ",
        h2: "Frequently Asked Questions About Dental Implants",
        subtitle:
          "Here are some common questions patients often ask before getting dental implants.",
        items: [
          {
            q: "Is the implant procedure painful?",
            a: "The procedure is performed under local anesthesia, so you won’t feel pain. Post-surgical discomfort is mild and easily managed with standard pain relievers.",
          },
          {
            q: "How long do dental implants last?",
            a: "With proper oral hygiene and regular dental checkups, the titanium implant post can last a lifetime. The crown typically lasts 15-20 years.",
          },
        ],
      },
      {
        __component: "dental-implants.cta",
        heading: "Restore Your Smile with Confidence",
        button_link: "/contact",
      },
    ],
  },

  // 3. DENTAL CROWNS
  "dental-crowns": {
    title: "Dental Crowns in Vietnam | Saigon International Dental Clinic",
    description:
      "A dental crown is a tooth-shaped cap placed over a damaged, decayed, or weakened tooth to restore its shape, size, strength, and appearance.",
    layout: [
      {
        __component: "dental-crowns.hero",
        h1: "What is a dental crown?",
        subtitle:
          "A dental crown is a tooth-shaped cap placed over a damaged, decayed, or weakened tooth to restore its shape, size, strength, and appearance. Crowns fully enclose the visible portion of a tooth above the gum line. Materials include zirconia, lithium disilicate, porcelain-fused-to-metal, and gold alloy. They typically last 10–20 years.",
      },
      {
        __component: "dental-crowns.journey",
        badge: "Journey",
        h2: "Your Dental Crown Treatment Journey",
        subtitle:
          "Getting a dental crown at Saigon International Dental Clinic typically requires two short appointments over 24-48 hours.",
        steps: [
          {
            num: "01",
            title: "Tooth Preparation & Scanning",
            desc: "The dentist prepares the tooth by removing a thin layer of enamel, then takes a digital 3D scan of your mouth — no uncomfortable traditional molds needed.",
          },
          {
            num: "02",
            title: "CAD/CAM Fabrication",
            desc: "Your crown is designed and milled using advanced computer-aided software (CAD/CAM) in our in-house lab, ensuring a perfect custom fit.",
          },
          {
            num: "03",
            title: "Final Bonding & Adjustments",
            desc: "The crown is tried in, adjusted for a perfect bite, and permanently cemented to your tooth.",
          },
        ],
      },
      {
        __component: "dental-crowns.crown-types",
        badge: "Options",
        h2: "Dental Crown Materials We Offer",
        subtitle:
          "We match the perfect crown material to your bite force, tooth position, and aesthetic goals.",
        items: [
          {
            name: "Zirconia Crowns",
            material: "Zirconium Oxide Ceramic",
            lifespan: "15-20+ Years",
            best_for:
              "Posterior teeth (molars) subject to heavy chewing forces; patients who grind their teeth.",
            pros: [
              "Extremely strong and durable",
              "Highly aesthetic and bio-compatible",
            ],
            cons: [
              "Requires specialized milling",
              "Less translucent than E.max",
            ],
            price_range: "$150 - $300",
            recommended: false,
          },
          {
            name: "Lithium Disilicate (e.max)",
            material: "Glass Ceramic",
            lifespan: "10-15 Years",
            best_for:
              "Front teeth where natural translucency and beauty are critical.",
            pros: [
              "Unmatched optical realism",
              "Blends seamlessly with adjacent teeth",
            ],
            cons: [
              "Slightly less strength than Zirconia",
              "Not recommended for posterior bridges",
            ],
            price_range: "$250 - $400",
            recommended: true,
          },
          {
            name: "Porcelain-Fused-to-Metal (PFM)",
            material: "Metal Core + Porcelain Outer",
            lifespan: "10-15 Years",
            best_for: "Cost-effective restoration of molars and premolars.",
            pros: ["Durable metal substructure", "Proven track record"],
            cons: [
              "Dark line may show at gum margin over time",
              "Susceptible to porcelain chipping",
            ],
            price_range: "$100 - $180",
            recommended: false,
          },
        ],
      },
      {
        __component: "dental-crowns.lifespan",
        badge: "Lifespan",
        h2: "How Long Do Dental Crowns Last?",
        subtitle:
          "On average, dental crowns last between 10 and 20 years, depending on the material and your oral care habits.",
        factors: [
          {
            title: "Material Selection",
            desc: "Monolithic zirconia is more resistant to fracture than PFM or glass ceramics.",
          },
          {
            title: "Bite Forces",
            desc: "Bruxism (teeth grinding) increases structural wear; wearing a nightguard protects crowns.",
          },
          {
            title: "Oral Hygiene",
            desc: "Brushing and flossing prevent decay from forming at the margin where the crown meets the tooth.",
          },
        ],
      },
      {
        __component: "dental-crowns.care",
        badge: "Care Guide",
        h2: "Caring for Your Dental Crown",
        subtitle:
          "Maintaining your crown requires the same dedication as caring for your natural teeth.",
        items: [
          {
            title: "Daily Brushing & Flossing",
            desc: "Pay extra attention to the gumline where plaque can accumulate around the crown margin.",
          },
          {
            title: "Avoid Biting Hard Objects",
            desc: "Do not chew ice, hard candy, or use your teeth as tools to open packages.",
          },
          {
            title: "Regular Dental Checkups",
            desc: "Visit your dentist every six months for exams and professional cleanings.",
          },
        ],
      },
      {
        __component: "dental-crowns.decision-guide",
        badge: "Decision Guide",
        h2: "Choosing the Right Restoration",
        subtitle:
          "Compare the clinical indications for dental crowns versus veneers and fillings.",
        rows: [
          {
            situation: "Tooth decay occupying more than half the tooth's width",
            crown_type: "Dental Crown",
          },
          {
            situation: "Minor chipping or intrinsic staining on front teeth",
            crown_type: "Porcelain Veneer",
          },
          {
            situation: "Small cavity or minor enamel fracture",
            crown_type: "Composite Filling",
          },
          {
            situation: "Weakened tooth following root canal treatment",
            crown_type: "Dental Crown",
          },
        ],
      },
      {
        __component: "dental-crowns.why-choose",
        badge: "Why Choose Us",
        h2: "Why Get Your Crowns at Saigon International?",
        subtitle:
          "We combine advanced CAD/CAM technology, certified materials, and leading prosthodontic specialists.",
        items: [
          {
            title: "In-House Digital Lab",
            desc: "Enables fast fabrication within 24-48 hours and absolute precision in custom shading.",
          },
          {
            title: "Biocompatible Materials",
            desc: "We use only 100% genuine, certified materials from Germany, Switzerland, and the USA.",
          },
          {
            title: "Upfront Transparent Cost",
            desc: "You receive a comprehensive quote beforehand with zero hidden charges.",
          },
        ],
      },
      {
        __component: "dental-crowns.faq",
        badge: "FAQ",
        h2: "Frequently Asked Questions About Dental Crowns",
        questions: [
          {
            q: "Is a dental crown painful?",
            a: "No. The tooth preparation is done under local anesthesia, so you won’t feel pain. You may experience mild sensitivity for a few days after final cementation.",
          },
          {
            q: "Why is a crown needed after a root canal?",
            a: "A root canal removes the tooth's vital nerve and blood supply, making it brittle. A crown protects the tooth from cracking under normal bite forces.",
          },
        ],
      },
      {
        __component: "dental-crowns.cta",
        heading: "Protect and Restore Your Teeth with Premium Dental Crowns",
        button_link: "/contact",
      },
    ],
  },

  // 4. DENTAL BRACES
  "dental-braces": {
    title: "Dental Braces in Ho Chi Minh City | SG International Dental",
    description:
      "Looking for dental braces in Ho Chi Minh City? SG International Dental offers metal, ceramic braces and clear aligners. International-standard care.",
    layout: [
      {
        __component: "dental-braces.hero",
        badge: "Hoa Hung Ward · Ho Chi Minh City · International Standard",
        h1: "Dental Braces in Ho Chi Minh City",
        subtitle:
          "SG International Dental offers metal braces, ceramic braces, and clear aligners in Ho Chi Minh City — with an English-speaking team, digital diagnostics, and transparent pricing.",
      },
      {
        __component: "dental-braces.what-are-braces",
        badge: "What Are Dental Braces?",
        h2: "What Are Dental Braces?",
        body: "Dental braces are orthodontic devices that apply controlled, gradual pressure to teeth over time — moving them into their correct positions to create a healthy bite and aligned smile. Braces treat a wide range of conditions: crooked teeth, overcrowding, gaps, overbites, underbites, and crossbites. Treatment typically lasts 12 to 36 months depending on case complexity.",
      },
      {
        __component: "dental-braces.braces-types",
        badge: "Treatment Options",
        h2: "Types of Dental Braces at SG International Dental",
        items: [
          {
            title: "Traditional Metal Braces",
            subtitle: "Complex cases & active lifestyles",
            desc: "Metal braces use stainless-steel brackets bonded to the front surfaces of teeth, connected by a metal archwire. They are highly effective for complex orthodontic cases and are generally the most durable option.",
            duration:
              "Typically 18 to 24 months for most patients, though complex cases may extend to 36 months.",
            accent_color: "sky",
          },
          {
            title: "Ceramic (Clear) Braces",
            subtitle: "Adults & teens wanting discretion",
            desc: "Ceramic braces function identically to metal braces but use tooth-coloured or clear brackets, making them considerably less visible.",
            duration:
              "On average, treatment with ceramic braces takes between 12 and 36 months to straighten teeth.",
            accent_color: "indigo",
          },
          {
            title: "Self-Ligating Braces",
            subtitle: "Fewer clinic visits needed",
            desc: "Self-ligating braces use a built-in clip or sliding door mechanism to hold the archwire — replacing the small elastic bands (ligatures) used in traditional systems.",
            duration:
              "Every 6–8 weeks, compared to 4–6 weeks for standard metal braces.",
            accent_color: "violet",
          },
          {
            title: "Clear Aligners (Removable)",
            subtitle: "Working professionals & adults",
            desc: "Clear aligners are custom-fabricated, transparent plastic trays worn over the teeth. Unlike metal braces, clear aligners are removable.",
            duration:
              "As little as 6 months for mild cases, but typically takes 12–18 months for most people.",
            accent_color: "emerald",
          },
        ],
      },
      {
        __component: "dental-braces.conditions",
        badge: "Conditions We Treat",
        h2: "Orthodontic Conditions Treated at Our Clinic",
        subtitle:
          "Braces and orthodontic treatment are used to correct malocclusion — teeth that are crowded, crooked, or jaws that do not meet properly. These problems may be inherited or result from injury, early tooth loss, or childhood habits.",
        items: [
          {
            title: "Crowded Teeth",
            desc: "Insufficient jaw space causing teeth to overlap",
          },
          {
            title: "Gaps Between Teeth",
            desc: "Spaces from missing or undersized teeth",
          },
          {
            title: "Overbite",
            desc: "Upper front teeth closing too far over lower teeth",
          },
          {
            title: "Underbite",
            desc: "Lower jaw protruding beyond the upper jaw",
          },
          {
            title: "Crossbite",
            desc: "Upper and lower jaws misaligned side-to-side",
          },
          {
            title: "Open Bite",
            desc: "Upper and lower front teeth not meeting when the mouth is closed",
          },
          {
            title: "Crooked or Rotated Teeth",
            desc: "Teeth that have grown at an angle",
          },
        ],
      },
      {
        __component: "dental-braces.process",
        badge: "Treatment Journey",
        h2: "Your Orthodontic Treatment Process",
        subtitle:
          "Fixed braces require clinic visits every 4–10 weeks for adjustments throughout treatment. Clear aligners require fewer in-clinic visits — new trays are issued at home, with check-ins every 6–8 weeks.",
        steps: [
          {
            num: "01",
            title: "Initial Consultation",
            duration: "30–45 min",
            desc: "Our clinical team examines your teeth, bite, and jaw structure. We take digital X-rays and intraoral photographs to map your orthodontic needs precisely.",
          },
          {
            num: "02",
            title: "Treatment Planning",
            duration: "1–2 days",
            desc: "Based on your examination findings, we present a personalised treatment plan with the recommended appliance type, expected duration, and full cost breakdown — no hidden fees.",
          },
          {
            num: "03",
            title: "Appliance Fitting",
            duration: "45–90 min",
            desc: "For fixed braces, brackets are bonded to your teeth in a single appointment. For clear aligners, your custom trays are fabricated and delivered, with detailed instructions for wear and care.",
          },
          {
            num: "04",
            title: "Regular Adjustments",
            duration: "Every 4–10 weeks",
            desc: "In the case of metal and ceramic braces, adjustment visits range between every 4 to 6 weeks; for self-ligating braces, the intervals tend to be slightly longer at around every 6 to 8 weeks.",
          },
          {
            num: "05",
            title: "Debonding & Retainer Fitting",
            duration: "1 hour",
            desc: "Once your teeth have reached their target positions, braces are removed. A custom retainer is fitted immediately to preserve your results.",
          },
        ],
      },
      {
        __component: "dental-braces.duration",
        badge: "Treatment Duration",
        h2: "How Long Does Braces Treatment Take?",
        subtitle:
          "Dental braces treatment in Ho Chi Minh City typically takes 12 to 24 months. Metal and ceramic braces average 18–24 months; clear aligners average 12–18 months for mild-to-moderate cases.",
        rows: [
          {
            type: "Clear Aligners (mild)",
            duration: "12–18 months",
            factors: "Patient compliance and wearing trays 20-22 hours daily.",
          },
          {
            type: "Self-Ligating Braces",
            duration: "15–22 months",
            factors: "Frictionless mechanism helps speed up tooth movement.",
          },
          {
            type: "Metal / Ceramic Braces",
            duration: "18–24 months",
            factors: "Standard continuous force alignment.",
          },
          {
            type: "Complex Cases",
            duration: "24–36 months",
            factors: "Jaw surgical correction or severe skeletal issues.",
          },
        ],
      },
      {
        __component: "dental-braces.why-us",
        badge: "Why Choose Us?",
        h2: "Why Choose SG International Dental",
        subtitle:
          "We provide state-of-the-art orthodontic treatment with international standards, transparent pricing, and patient-centric care.",
        items: [
          {
            title: "Open 7 Days a Week",
            desc: "We operate Monday through Sunday, 8:00 AM to 7:00 PM — appointments available before or after your working day.",
          },
          {
            title: "English-Friendly Communication",
            desc: "Our team communicates comfortably in English for international patients, ensuring you understand every step.",
          },
          {
            title: "International Treatment Standards",
            desc: "All orthodontic procedures follow protocols aligned with international clinical guidelines, using CE-marked and FDA-cleared materials.",
          },
          {
            title: "Transparent Pricing",
            desc: "We provide a full written cost estimate before treatment begins — no hidden costs, no surprise invoices.",
          },
          {
            title: "Digital Diagnostics",
            desc: "We use digital X-rays (lower radiation than traditional film X-rays) and intraoral cameras for precise diagnosis.",
          },
        ],
      },
      {
        __component: "dental-braces.care",
        badge: "Braces Care Guide",
        h2: "How to Care for Your Braces: Clinical Guidance",
        subtitle:
          "Good oral hygiene during orthodontic treatment prevents plaque build-up around brackets — a common cause of demineralisation and permanent white spots on enamel.",
        items: [
          {
            title: "Maintain Good Oral Hygiene",
            desc: "Brush after every meal using a soft-bristled brush and fluoride toothpaste. Use an interdental brush or water flosser to clean between brackets.",
          },
          {
            title: "Mindful of Food Choices",
            desc: "Avoid hard foods (raw carrots, nuts, hard candies) and sticky foods (caramel, chewing gum) that can break brackets or displace wires.",
          },
          {
            title: "Aligner Maintenance",
            desc: "Remove aligners before eating or drinking anything other than plain water. Clean aligners with a soft brush and mild soap.",
          },
        ],
      },
      {
        __component: "dental-braces.faq",
        badge: "FAQ",
        h2: "Frequently Asked Questions",
        questions: [
          {
            q: "What is the best age to get dental braces?",
            a: "The optimal age for orthodontic braces is between 9 and 14, when the jaw is still developing. However, adults of any age with healthy teeth and gums are equally eligible.",
          },
          {
            q: "Do braces hurt?",
            a: "Modern orthodontic materials apply gentle, continuous pressure. Most patients experience mild soreness for 2–3 days after brackets are fitted or adjusted, manageable with over-the-counter pain relief.",
          },
        ],
      },
      {
        __component: "dental-braces.cta",
        heading: "Ready to Start Your Dental Braces Journey?",
        button_link: "/contact",
      },
    ],
  },

  // 5. DENTAL VENEERS
  "dental-veneers": {
    title: "Dental Veneers Cost in Vietnam for International Patients",
    description:
      "Explore dental veneer cost in Vietnam, compare veneers vs crowns, meet our certified dentists, and see real patient results for natural-looking smiles.",
    layout: [
      {
        __component: "dental-veneers.hero",
        h1: "Dental Veneers Cost in Vietnam for International Patients",
        subtitle:
          "Premium porcelain veneers crafted by internationally trained dentists — at a fraction of Western prices. Achieve your perfect smile in 24 hours.",
      },
      {
        __component: "dental-veneers.what-are-veneers",
        badge: "What Are Veneers?",
        h2: "What Exactly Are Dental Veneers?",
        body: "Dental veneers are thin, custom-made shells placed on the front surface of your teeth to improve their appearance. They are commonly used to fix chipped, discolored, uneven, or slightly misaligned teeth, creating a natural and aesthetically pleasing smile.",
        callout:
          "Veneers are ultra-thin (typically 0.5mm) — preserving maximum natural tooth structure while transforming your smile.",
      },
      {
        __component: "dental-veneers.pros-cons",
        badge: "Pros & Cons",
        h2: "Pros and Cons of Dental Veneers",
        subtitle:
          "Understanding the advantages and limitations of dental veneers helps you make an informed decision before starting treatment.",
        pros: [
          {
            title: "Instant aesthetic improvement",
            desc: "Corrects discoloration, chips, gaps, and minor misalignments immediately after placement.",
          },
          {
            title: "Natural appearance",
            desc: "Custom-crafted porcelain reflects light almost identically to natural tooth enamel.",
          },
          {
            title: "Long-lasting durability",
            desc: "With proper care, porcelain veneers can consistently last between 10 to 20 years.",
          },
          {
            title: "Stain-resistant surface",
            desc: "Premium materials resist stains from coffee, tea, and red wine better than natural teeth.",
          },
          {
            title: "Minimally invasive",
            desc: "Requires significantly less enamel removal compared to comprehensive dental crowns.",
          },
        ],
        cons: [
          {
            title: "Higher upfront cost",
            desc: "Requires a larger initial investment compared to direct composite bonding options.",
          },
          {
            title: "Irreversible procedure",
            desc: "Because a thin layer of enamel is removed, the treated teeth will always require coverage.",
          },
          {
            title: "Clinical limitations",
            desc: "Not suitable for patients with severe tooth decay, active gum disease, or severe bruxism.",
          },
          {
            title: "Ongoing maintenance",
            desc: "Requires dedicated oral hygiene and regular professional check-ups to maintain edge integrity.",
          },
        ],
      },
      {
        __component: "dental-veneers.comparison",
        badge: "Veneers vs Crowns",
        h2: "Veneers vs Dental Crowns",
        subtitle:
          "Choosing the right restoration depends on your clinical situation. Here is a direct comparison to guide your decision.",
        rows: [
          {
            feature: "Coverage",
            veneer: "Front surface of the tooth",
            crown: "Entire tooth",
          },
          {
            feature: "Tooth Reduction",
            veneer: "Minimal",
            crown: "More extensive",
          },
          {
            feature: "Main Purpose",
            veneer: "Aesthetic improvement",
            crown: "Restore strength and function",
          },
          {
            feature: "Indications",
            veneer: "Discoloration, gaps, minor misalignment",
            crown: "Broken, weak, heavily damaged teeth",
          },
          {
            feature: "Durability",
            veneer: "10–15 years",
            crown: "10–20 years or longer (depending on material)",
          },
          {
            feature: "Invasiveness",
            veneer: "Less invasive",
            crown: "More invasive",
          },
          {
            feature: "Aesthetics",
            veneer: "Very natural and translucent",
            crown: "Natural, but slightly less translucent",
          },
          {
            feature: "Cost",
            veneer: "Usually higher per tooth",
            crown: "Varies depending on material",
          },
        ],
      },
      {
        __component: "dental-veneers.candidates",
        badge: "Is It Right for You?",
        h2: "Who Should Consider Dental Veneers?",
        suitable: [
          {
            title: "Discolored or stained teeth",
            desc: "Especially when whitening treatments are not effective",
          },
          {
            title: "Chipped or worn-down teeth",
            desc: "Restores shape and improves overall appearance",
          },
          {
            title: "Gaps between teeth",
            desc: "Helps close small spaces without orthodontic treatment",
          },
          {
            title: "Slightly misaligned or uneven teeth",
            desc: "Creates a more balanced and uniform smile",
          },
          {
            title: "Desire for a smile makeover",
            desc: "Achieves a brighter, more harmonious look",
          },
        ],
        not_suitable: [
          {
            title: "Severely damaged teeth",
            desc: "Teeth that are heavily decayed or structurally weakened require crowns instead.",
          },
          {
            title: "Significant misalignment",
            desc: "Severe bite issues usually require orthodontic treatment before cosmetic work.",
          },
          {
            title: "Untreated gum disease",
            desc: "Active periodontal disease must be treated and stabilized first.",
          },
        ],
      },
      {
        __component: "dental-veneers.process",
        badge: "Veneer Process",
        h2: "Dental Veneer Process – Completed Within 24 Hours",
        subtitle:
          "At our clinic, the veneer process is streamlined to deliver fast, high-quality results without compromising precision or aesthetics. With advanced technology and an experienced dental team, patients can achieve a new smile in just one day.",
        steps: [
          {
            num: "01",
            title: "Consultation & Smile Design",
            desc: "Your journey begins with a comprehensive dental examination and smile analysis. The dentist evaluates your oral condition, discusses your goals, and helps you choose the ideal tooth shape and shade. Digital smile design may be used to preview your expected results before treatment.",
          },
          {
            num: "02",
            title: "Tooth Preparation & Digital Scanning",
            desc: "If necessary, minimal tooth preparation is performed to ensure a proper fit. Digital scanning technology is then used to capture highly accurate impressions, eliminating the need for traditional molds and improving overall precision.",
          },
          {
            num: "03",
            title: "Fast Veneer Fabrication (Within 24 Hours)",
            desc: "Using advanced lab systems and modern equipment, your veneers are designed and crafted within 24 hours. This fast-track process ensures both efficiency and high-quality outcomes.",
          },
          {
            num: "04",
            title: "Final Placement & Adjustment",
            desc: "Once ready, the veneers are carefully bonded to your teeth. The dentist makes final adjustments to ensure proper fit, bite alignment, and a natural appearance, giving you a confident and long-lasting smile.",
          },
        ],
      },
      {
        __component: "dental-veneers.care",
        badge: "Aftercare",
        h2: "Caring for Dental Veneers",
        subtitle:
          "Proper care is essential to maintain the appearance and longevity of your veneers. With good oral hygiene and regular dental visits, veneers can stay beautiful and functional for many years.",
        items: [
          {
            title: "Maintain Good Oral Hygiene",
            desc: "Brush twice daily with a non-abrasive toothpaste. Soft-bristled toothbrush recommended.",
          },
          {
            title: "Floss and Use Mouthwash Daily",
            desc: "Prevents plaque accumulation at the veneer margin and keeps gums healthy.",
          },
          {
            title: "Schedule Regular Check-ups",
            desc: "Visit your dentist every 6 months for professional cleaning and veneer inspection.",
          },
          {
            title: "Mindful of Staining Substances",
            desc: "Limit coffee, red wine, and dark sauces. Rinse with water after consumption.",
          },
          {
            title: "Avoid Smoking",
            desc: "Tobacco accelerates staining and compromises gum health around veneer margins.",
          },
        ],
      },
      {
        __component: "dental-veneers.pricing",
        badge: "Vietnam Pricing",
        h2: "How Much Do Veneers Cost in Vietnam?",
        context:
          "The cost of dental veneers in Vietnam is significantly more affordable compared to countries like the US, UK, or Australia.",
        rows: [
          {
            type: "Veneer Zirconia",
            per_tooth: "$121",
            package: "$1,936",
            origin: "Germany",
            warranty: "3 years",
            recommended: false,
          },
          {
            type: "Veneer Emax",
            per_tooth: "$239",
            package: "$3,824",
            origin: "Switzerland",
            warranty: "12 years",
            recommended: true,
          },
          {
            type: "Veneer Lava Plus",
            per_tooth: "$261",
            package: "$4,176",
            origin: "USA",
            warranty: "15 years",
            recommended: false,
          },
        ],
        disclaimer:
          "Prices are per tooth and include all clinical stages. Final pricing confirmed at consultation.",
      },
      {
        __component: "dental-veneers.cost-factors",
        badge: "Cost Factors",
        h2: "Factors That Affect Veneer Cost",
        subtitle:
          "The cost of dental veneers can vary depending on several key factors. Understanding these elements helps you plan your treatment and budget more effectively.",
        items: [
          {
            title: "Type of Material Used",
            desc: "The material plays a major role in pricing. Porcelain veneers are typically more expensive due to their durability and natural appearance, while composite veneers are more affordable but have a shorter lifespan.",
          },
          {
            title: "Number of Veneers Needed",
            desc: "The total cost increases with the number of teeth treated. A full smile makeover (10–20 veneers) will cost more than treating just a few teeth.",
          },
          {
            title: "Dentist's Expertise",
            desc: "Highly experienced cosmetic dentists may charge higher fees due to their skill, precision, and ability to deliver more natural-looking results.",
          },
          {
            title: "Complexity of Smile Design",
            desc: "Cases that require detailed customization such as correcting alignment, proportions, or bite often involve more planning and design work, which can affect the cost.",
          },
          {
            title: "Additional Treatments",
            desc: "Some patients may need extra procedures before veneers, such as gum contouring, teeth whitening, or minor orthodontic adjustments, which can increase the overall cost.",
          },
        ],
      },
      {
        __component: "dental-veneers.why-vietnam",
        badge: "Why Vietnam?",
        h2: "Why Choose Vietnam for Dental Veneers?",
        subtitle:
          "Vietnam has become a popular destination for dental veneers, especially among international patients seeking high-quality care at a more affordable cost.",
        pillars: [
          {
            title: "High-Quality at Affordable Prices",
            desc: "Patients can access advanced dental care at significantly lower costs compared to countries like the US, UK, or Australia without compromising on quality.",
          },
          {
            title: "Experienced, Internationally Trained Dentists",
            desc: "The clinic’s dentists, such as Dr. CKI Nguyen Hai Binh and Dr. Bui Huy Chuong, have received professional recognition and bring over 10 years of hands-on experience. Both doctors graduated from top medical universities in Vietnam and regularly participate in international training programs and conferences to stay updated with the latest advancements in veneer techniques.",
          },
          {
            title: "English-Speaking Dentists and Staff",
            desc: "Clear communication is essential. English-speaking teams help international patients feel more comfortable and well-informed throughout the treatment process.",
          },
          {
            title: "Modern Technology & Smile Design Techniques",
            desc: "Clinics are equipped with advanced technology such as digital scanning, 3D imaging, and smile design systems to ensure precision and natural-looking results.",
          },
          {
            title: "Convenient Support for International Patients",
            desc: "Many clinics offer free airport pick-up and hotel assistance, making the entire experience smooth, convenient, and stress-free.",
          },
        ],
        doctors: [
          {
            name: "Dr. CKI Nguyen Hai Binh",
            role: "Lead Specialist · Periodontics & Cosmetic Dentistry",
            years: "15+ years clinical experience",
          },
          {
            name: "Dr. Bui Huy Chuong",
            role: "Specialist · Restorative & Implant Dentistry",
            years: "Advanced international training",
          },
          {
            name: "Dr. Nguyen Hai Nam",
            role: "Specialist · Aesthetic & Maxillofacial Surgery",
            years: "12+ years clinical experience",
          },
        ],
      },
      {
        __component: "dental-veneers.testimonials",
        badge: "Real Patient Results",
        h2: "Real Patient Results: Before & After Veneers",
        patients: [
          {
            name: "Sarah L.",
            country: "Australia",
            treatment: "Emax Veneers Makeover",
            stars: 5,
            quote:
              "I’m really happy with my new smile. The veneers look very natural, not too white, and perfectly match my face.",
          },
          {
            name: "Michael T.",
            country: "United Kingdom",
            treatment: "Full Arch Ceramic Design",
            stars: 5,
            quote:
              "Great experience from start to finish. My veneers look beautiful and feel just like real teeth.",
          },
          {
            name: "Michael A.",
            country: "USA",
            treatment: "Full Arch Ceramic Design",
            stars: 5,
            quote:
              "The dentists were very professional. My veneers look balanced, bright, and very natural.",
          },
        ],
      },
      {
        __component: "dental-veneers.faq",
        badge: "FAQ",
        h2: "Frequently Asked Questions",
        items: [
          {
            q: "What is the best age for dental veneers?",
            a: "There is no specific best age, but patients should be at least 18 years old to ensure their teeth and jaws have finished growing. Veneers are suitable for adults of all ages looking to improve their smile.",
          },
          {
            q: "Do veneers ruin your natural teeth?",
            a: "No. Tooth preparation is minimal, usually removing only a tiny layer of enamel (about 0.5mm) to allow the veneer to fit flush. Under professional care, veneers protect and enhance the remaining tooth structure.",
          },
        ],
      },
      {
        __component: "dental-veneers.cta",
        heading: "Ready to Transform Your Smile with Premium Dental Veneers?",
        button_link: "/contact",
      },
    ],
  },
};

// ─── RUN MIGRATION ───────────────────────────────────────────────────────────

async function run() {
  console.log("=".repeat(80));
  console.log("MIGRATION 133: Seed Remaining Service Pages (REST API)");
  console.log("=".repeat(80));
  console.log(`Strapi URL: ${STRAPI_URL}`);
  console.log(`Target Services: ${Object.keys(SERVICES).join(", ")}`);
  console.log("");

  const headers = {
    "Content-Type": "application/json",
    ...(STRAPI_API_TOKEN
      ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` }
      : {}),
  };

  const force = process.argv.includes("--force");

  for (const [endpointName, payload] of Object.entries(SERVICES)) {
    console.log(`\n[+] Seeding: "${endpointName}"`);
    console.log("-".repeat(40));

    try {
      // 1. Fetch current single type to check if seeded
      const checkRes = await fetch(
        `${STRAPI_URL}/api/${endpointName}?populate[layout][populate]=*`,
        {
          headers,
        },
      );

      if (!checkRes.ok) {
        if (checkRes.status === 404) {
          console.log(`  [INFO] Record does not exist yet. Creating new...`);
        } else {
          const errText = await checkRes.text();
          console.warn(
            `  [WARN] GET /api/${endpointName} returned status ${checkRes.status}: ${errText}`,
          );
        }
      } else {
        const currentData = await checkRes.json();
        const existingLayout = currentData?.data?.layout;

        if (
          existingLayout &&
          Array.isArray(existingLayout) &&
          existingLayout.length > 0
        ) {
          console.log(
            `  [OK] Layout already has ${existingLayout.length} sections.`,
          );
          if (!force) {
            console.log(
              `  [SKIP] Skipping "${endpointName}". (Use --force to overwrite)`,
            );
            continue;
          }
          console.log(`  [!] --force detected: Overwriting existing layout.`);
        }
      }

      // 2. PUT update layout dynamic zone (sets/updates Draft state)
      console.log(`  [2/3] Uploading layout payload to Strapi...`);
      const putRes = await fetch(`${STRAPI_URL}/api/${endpointName}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          data: {
            title: payload.title,
            description: payload.description,
            layout: payload.layout,
          },
        }),
      });

      if (!putRes.ok) {
        const errText = await putRes.text();
        throw new Error(
          `PUT /api/${endpointName} failed (${putRes.status}): ${errText}`,
        );
      }

      const putData = await putRes.json();
      const documentId = putData?.data?.documentId;
      console.log(`  [OK] Layout uploaded. Document ID: ${documentId}`);

      // 3. Publish
      console.log(`  [3/3] Publishing document...`);
      if (!documentId) {
        console.warn(
          `  [WARN] No documentId returned — publish step skipped. Please publish manually in Admin Panel.`,
        );
      } else {
        const pubRes = await fetch(
          `${STRAPI_URL}/api/${endpointName}/actions/publish`,
          {
            method: "POST",
            headers,
          },
        );

        if (pubRes.ok) {
          console.log(`  [OK] Published successfully.`);
        } else {
          const errText = await pubRes.text();
          console.warn(
            `  [WARN] Publish returned status ${pubRes.status}: ${errText}. Please publish manually in Admin Panel.`,
          );
        }
      }
    } catch (e) {
      console.error(`  [ERROR] Failed to seed "${endpointName}":`, e.message);
    }
  }

  console.log("\n" + "=".repeat(80));
  console.log("MIGRATION 133 COMPLETE");
  console.log("=".repeat(80));
}

run().catch((err) => {
  console.error("\n[FATAL] Seeding script crashed:", err.message);
  process.exit(1);
});
