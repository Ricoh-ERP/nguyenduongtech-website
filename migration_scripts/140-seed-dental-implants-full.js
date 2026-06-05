#!/usr/bin/env node
/**
 * Migration 140: Seed Dental Implants Page Content (Component-Based)
 *
 * Seeds the full page content into the Strapi dental-implants Single Type
 * via the REST API using the dynamic zone layout structure.
 *
 * Usage:
 *   node migration_scripts/140-seed-dental-implants-full.js
 *
 * Force overwrite:
 *   node migration_scripts/140-seed-dental-implants-full.js --force
 */

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";

const LAYOUT = [
  // 1. Hero
  {
    __component: "dental-implants.hero",
    h1: "What're Dental Implants?",
    subtitle: "Restore your smile and chewing function with advanced dental implants at Saigon International Dental Clinic. High-quality care for lasting results.",
    image: null
  },

  // 2. What Are Implants
  {
    __component: "dental-implants.what-are-implants",
    badge: "Understanding Implants",
    h2: "What're Dental Implants?",
    body: "Dental implants are a modern, long-term solution for replacing missing teeth. They consist of a small titanium post that is surgically placed into the jawbone to act as an artificial tooth root. Once the implant integrates with the bone, a custom-made dental crown is attached on top, restoring both the function and appearance of a natural tooth.",
    image: null
  },

  // 3. Structure
  {
    __component: "dental-implants.structure",
    badge: "The Anatomy",
    h2: "Parts of a Dental Implant",
    subtitle: "A dental implant is made up of three essential components that work together to restore a missing tooth in both function and appearance."
  },

  // 4. Benefits
  {
    __component: "dental-implants.benefits",
    badge: "Why Implants?",
    h2: "Benefits of Dental Implants",
    subtitle: "Dental implants are considered one of the most advanced solutions for tooth replacement thanks to their durability, functionality, and natural appearance. Here are the key benefits",
    items: [
      {
        title: "Long-lasting and stable",
        desc: "Dental implants are designed to be a long-term solution. With proper care, they can last for many years, even a lifetime. Because the implant fuses with the jawbone, it provides exceptional stability, unlike removable dentures.",
        icon: null
      },
      {
        title: "Natural look and function",
        desc: "Implants are custom-made to match your natural teeth in shape, size, and color. They not only look like real teeth but also function like them, allowing you to eat, speak, and smile comfortably without noticing a difference.",
        icon: null
      },
      {
        title: "No damage to adjacent teeth",
        desc: "Unlike dental bridges, implants do not require grinding down nearby healthy teeth for support. This helps preserve your natural tooth structure and promotes better long-term oral health.",
        icon: null
      },
      {
        title: "Prevents bone loss",
        desc: "When a tooth is lost, the jawbone in that area can begin to shrink over time. Dental implants stimulate the bone just like natural tooth roots, helping to maintain bone density and prevent facial changes.",
        icon: null
      },
      {
        title: "Restores chewing and confidence",
        desc: "With implants, you can enjoy your favorite foods without worry. Their stability improves chewing efficiency and eliminates discomfort. At the same time, a complete, natural-looking smile helps boost your confidence in daily life.",
        icon: null
      }
    ]
  },

  // 5. Indications
  {
    __component: "dental-implants.indications",
    badge: "Clinical Cases",
    h2: "Do I Need a Dental Implant?",
    subtitle: "Dental implants are an ideal solution for many cases of tooth loss and oral health issues. You may consider dental implants if you have",
    items: [
      {
        title: "Missing one tooth",
        desc: "A single implant can replace one missing tooth without affecting adjacent teeth, restoring both function and appearance.",
        suitable: true
      },
      {
        title: "Missing multiple teeth",
        desc: "Implants can support bridges or multiple crowns, providing a stable and long-lasting solution for several missing teeth.",
        suitable: true
      },
      {
        title: "Full-arch tooth loss",
        desc: "For patients who have lost all teeth in one or both arches, full-arch implants offer a fixed, comfortable alternative to removable dentures.",
        suitable: true
      }
    ]
  },

  // 6. Types
  {
    __component: "dental-implants.types",
    badge: "Treatment Options",
    h2: "Types of Dental Implants",
    subtitle: "We provide a range of dental implant solutions tailored to different levels of tooth loss and patient needs",
    items: [
      {
        title: "Single Dental Implant",
        best_for: "One missing tooth",
        desc: "A single implant and crown restore function and aesthetics without affecting surrounding teeth."
      },
      {
        title: "Multiple Implants",
        best_for: "Several missing teeth",
        desc: "Implants can support a bridge or multiple crowns, offering a stable and durable solution."
      },
      {
        title: "All-on-4",
        best_for: "Full-arch restoration",
        desc: "A full-arch restoration supported by just four implants. This method is cost-effective, minimally invasive, and provides a fixed set of teeth in a shorter time."
      },
      {
        title: "All-on-6",
        best_for: "Enhanced stability",
        desc: "Similar to All-on-4 but uses six implants for added stability and support. It is ideal for patients needing enhanced strength and long-term durability."
      }
    ]
  },

  // 7. Procedure
  {
    __component: "dental-implants.procedure",
    badge: "The Journey",
    h2: "Dental Implant Procedure in Ho Chi Minh City",
    subtitle: "The dental implant process is carefully planned and performed in stages to ensure safety, precision, and long-term success",
    steps: [
      {
        num: "01",
        title: "Consultation & 3D CT Scan",
        desc: "Your dentist conducts a thorough examination and takes a 3D CT scan to assess bone density and oral condition.",
        duration: "Day 1",
        image: null
      },
      {
        num: "02",
        title: "Personalized Treatment Planning",
        desc: "Based on the results, a customized treatment plan is created to suit your specific needs and ensure optimal outcomes.",
        duration: "Day 1",
        image: null
      },
      {
        num: "03",
        title: "Implant Placement",
        desc: "The titanium implant is surgically placed into the jawbone under sterile conditions for maximum safety and accuracy.",
        duration: "Day 2",
        image: null
      },
      {
        num: "04",
        title: "Healing & Osseointegration",
        desc: "The implant gradually fuses with the jawbone over a few months, creating a strong and stable foundation.",
        duration: "3-6 Months",
        image: null
      },
      {
        num: "05",
        title: "Final Crown Placement",
        desc: "A custom-made crown is attached to the implant, restoring full function and a natural-looking smile.",
        duration: "2 Days",
        image: null
      }
    ]
  },

  // 8. Why Choose Us
  {
    __component: "dental-implants.why-choose-us",
    badge: "Why Us",
    h2: "Why International Patients Choose Our Dental Clinic",
    subtitle: "We are a trusted destination for dental care in Ho Chi Minh City, offering high-quality treatment combined with a seamless experience for international patients",
    items: [
      {
        title: "Trusted by global patients",
        desc: "We have successfully treated patients from around the world such as the USA, Canada, Philippines, Singapore…, earning trust through consistent results and patient satisfaction.",
        icon: null
      },
      {
        title: "Advanced implant technology",
        desc: "We use modern technologies such as CT Conbeam 3D scanning, guided implant surgery, and digital planning to ensure precise placement, safety, and long-lasting results.",
        icon: null
      },
      {
        title: "Experienced, English-speaking dentists",
        desc: "Our skilled dental team communicates clearly in English, making the entire process comfortable and easy to understand.",
        icon: null
      },
      {
        title: "Personalized care",
        desc: "Free consultation and personalized treatment planning based on your needs, goals, and oral condition.",
        icon: null
      },
      {
        title: "Airport pick-up and hotel support",
        desc: "We provide convenient support services, including airport transfers and accommodation assistance, for a stress-free dental journey.",
        icon: null
      }
    ],
    image: null
  },

  // 9. Doctors
  {
    __component: "dental-implants.doctors",
    badge: "Our Experts",
    h2: "Our Dental Team And Certifications",
    doctors: [
      {
        name: "Dr. Nguyễn Hải Bình",
        role: "Chief Surgeon · Implantology",
        credentials: "Doctor of Dental Surgery, Military Medical Academy. Specialist Level I in Odonto-Stomatology, Hue University of Medicine and Pharmacy. Advanced training in dental implants and aesthetic restorations, HCMC Odonto-Stomatology Hospital. 20+ years experience.",
        image: null
      },
      {
        name: "Dr. Bùi Huy Chương",
        role: "Chief Surgeon · Implantology",
        credentials: "Graduated with honors, top 10 students at Hue University of Medicine and Pharmacy. Continuous education in dental implantology and orthodontics. Advanced training: “Soft Tissue Augmentation & All-on-X”, SNU Implant Dentistry Program (South Korea). 15+ years experience.",
        image: null
      }
    ]
  },

  // 10. Brands
  {
    __component: "dental-implants.brands",
    badge: "Quality Assurance",
    h2: "FDA - Approved Implant Brands We Use",
    subtitle: "We are committed to using only high-quality, internationally trusted implant systems to ensure safety and long-term success",
    items: [
      {
        name: "100% genuine implant systems",
        desc: "All implants are authentic, sourced directly from official manufacturers.",
        logo: null
      },
      {
        name: "FDA-approved and internationally certified",
        desc: "Our implant brands meet strict international standards, including FDA approval and global certifications.",
        logo: null
      },
      {
        name: "Trusted brands: Straumann, Nobel Biocare…",
        desc: "We use leading implant systems such as Straumann and Nobel Biocare, known for their reliability and proven clinical outcomes.",
        logo: null
      },
      {
        name: "Clear origin and warranty",
        desc: "Each implant comes with transparent documentation, including origin details and warranty for your peace of mind.",
        logo: null
      }
    ]
  },

  // 11. Results (combined-testimonial-result)
  {
    __component: "customer.combined-testimonial-result",
    title: "Before and After Dental Implant Results",
    subtitle: "Our patients love their new smiles. Here are some of their stories.",
    items: [
      {
        customerName: "Robert K.",
        country: "Australia",
        rating: 5,
        content: "The full arch restoration has completely changed my life. I can finally eat normally and smile with confidence again. The team in Ho Chi Minh City was world-class.",
        treatment_type: "Full Arch Restoration",
        beforeImage: null,
        afterImage: null
      },
      {
        customerName: "Sarah M.",
        country: "USA",
        rating: 5,
        content: "I was nervous about getting dental implants abroad, but the experience was seamless. The precision and care taken by the doctors were impressive.",
        treatment_type: "Single Tooth Implant",
        beforeImage: null,
        afterImage: null
      }
    ]
  },

  // 12. Testimonials
  {
    __component: "dental-implants.testimonials",
    badge: "Testimonials",
    h2: "What Our International Patients Say",
    items: [
      {
        name: "Walker Eric",
        country: "USA",
        stars: 5,
        text: "I came to Ho Chi Minh City for a dental implant, and the experience was better than I expected. The dentist explained the whole implant procedure very clearly, which helped me feel at ease. The surgery was quick, and the recovery was smoother than I thought. Now my implant feels just like a real tooth. I’m really happy with both the result and the care I received."
      },
      {
        name: "Madi Mnuny",
        country: "Canada",
        stars: 5,
        text: "I had a missing tooth for a long time before choosing to do a dental implant here. The doctors were very patient and explained everything step by step. The implant process was not as scary as I imagined, and healing went well. Now I can smile confidently again. I’m so glad I did it."
      },
      {
        name: "Vanna Kung",
        country: "Singapore",
        stars: 5,
        text: "Getting a dental implant here was a smooth and well-organized experience. The dentist spoke excellent English and made sure I understood each step of the implant treatment. The procedure was comfortable, and the result looks fantastic."
      }
    ]
  },

  // 13. Pricing
  {
    __component: "dental-implants.pricing",
    badge: "Investment",
    h2: "How Much Does a Dental Implant Cost in Ho Chi Minh City?",
    subtitle: "The cost of dental implants in Ho Chi Minh City can vary depending on several key factors. Each case is different, so pricing is typically customized based on your oral condition and treatment needs: Implant brand, bone condition, number of implants, type of restoration, transparent pricing policy",
    rows: [
      // Implant rows
      { brand: "Biotem", price_each: "$1,000", price_from_2: "$900", allon4: "$955", allon6: "$965", origin: "Korea", table_type: "implant", recommended: false },
      { brand: "Osstem", price_each: "$1,200", price_from_2: "$1,100", allon4: "$1,155", allon6: "$1,165", origin: "Korea", table_type: "implant", recommended: false },
      { brand: "Alphadent", price_each: "$1,300", price_from_2: "$1,100", allon4: "$1,155", allon6: "$1,165", origin: "Germany", table_type: "implant", recommended: false },
      { brand: "Hiossen", price_each: "$1,500", price_from_2: "$1,350", allon4: "$1,405", allon6: "$1,415", origin: "USA", table_type: "implant", recommended: false },
      { brand: "Swiss", price_each: "$2,000", price_from_2: "$1,800", allon4: "$1,855", allon6: "$1,865", origin: "Switzerland", table_type: "implant", recommended: false },
      { brand: "Nobel/Neodent", price_each: "$2,200", price_from_2: "$1,900", allon4: "$1,955", allon6: "$1,965", origin: "Switzerland", highlight: "Premium", table_type: "implant", recommended: false },
      { brand: "Straumann", price_each: "$2,500", price_from_2: "$2,300", allon4: "$2,355", allon6: "$2,365", origin: "Switzerland", highlight: "Premium", table_type: "implant", recommended: true },
      // Crown rows
      { type: "Zirconia", price: "$121", price_16: "$1,936", origin: "Germany", warranty: "3 years", table_type: "crown", recommended: false },
      { type: "Nobilcam", price: "$139", price_16: "$2,224", origin: "USA", warranty: "4 years", table_type: "crown", recommended: false },
      { type: "Cercon", price: "$169", price_16: "$2,704", origin: "Germany", warranty: "7 years", highlight: "Popular", table_type: "crown", recommended: false },
      { type: "Cercon HT", price: "$189", price_16: "$3,024", origin: "Germany", warranty: "10 years", highlight: "Popular", table_type: "crown", recommended: false },
      { type: "Emax", price: "$239", price_16: "$3,824", origin: "Switzerland", warranty: "12 years", table_type: "crown", recommended: false },
      { type: "Lava Plus", price: "$261", price_16: "$4,176", origin: "USA", warranty: "15 years", table_type: "crown", recommended: false },
      { type: "Lava Est", price: "$299", price_16: "$4,784", origin: "USA", warranty: "19 years", table_type: "crown", recommended: false },
      { type: "Oro WM", price: "$369", price_16: "$5,904", origin: "Italy", warranty: "Lifetime", highlight: "Premium", table_type: "crown", recommended: false },
      { type: "Oro Bleach", price: "$421", price_16: "$6,736", origin: "Italy", warranty: "Lifetime", highlight: "Premium", table_type: "crown", recommended: false },
      { type: "Oro Gold", price: "$551", price_16: "$8,816", origin: "Italy", warranty: "Lifetime", highlight: "Premium", table_type: "crown", recommended: false },
      { type: "Oro Trans", price: "$679", price_16: "$10,864", origin: "Italy", warranty: "Lifetime", highlight: "Premium", table_type: "crown", recommended: false },
      { type: "Oro Inno", price: "$881", price_16: "$14,09", origin: "Italy", warranty: "Lifetime", highlight: "Premium", table_type: "crown", recommended: false }
    ],
    disclaimer: "Prices are indicative. Final cost depends on bone condition and individual treatment plans."
  },

  // 14. FAQ
  {
    __component: "dental-implants.faq",
    badge: "Support",
    h2: "Frequently Asked Questions About Dental Implants",
    subtitle: "Here are some common questions patients often ask before getting dental implants",
    items: [
      {
        q: "Is the procedure painful?",
        a: "The implant procedure is performed under local anesthesia, so you won’t feel pain during treatment. Some mild discomfort may occur afterward, but it is manageable and temporary."
      },
      {
        q: "How long does treatment take?",
        a: "The full process typically takes 3–6 months, depending on healing time and individual conditions. In some cases, faster protocols may be available."
      },
      {
        q: "Can I complete treatment in a short visit?",
        a: "The initial phase, including consultation and implant placement, usually takes 3 days. After that, you will need to wait about 3–6 months for healing and osseointegration before returning for the final crown placement, which typically takes 2 days."
      },
      {
        q: "Is there any warranty?",
        a: "Yes. Implant systems come with warranties that typically range from 8 years to lifetime, depending on the brand:\n- Korean implants (Biotem): 8 years\n- European implants (Straumann): up to lifetime warranty\nWarranty terms may vary based on each case and proper maintenance."
      },
      {
        q: "How long do dental implants last?",
        a: "With proper care, a dental implant can last 15 to 25 years and in many cases, a lifetime. The titanium or zirconia fixture itself rarely needs replacing. The crown on top typically lasts 15 to 25 years before it may need to be replaced due to normal wear."
      }
    ]
  },

  // 15. CTA
  {
    __component: "dental-implants.cta",
    heading: "Restore Your Smile with Confidence",
    button_link: "/contact",
    background_image: null
  }
];

async function run() {
  console.log("=".repeat(70));
  console.log("MIGRATION 140: Seed Dental Implants — Full Seeding");
  console.log("=".repeat(70));
  console.log(`Strapi URL: ${STRAPI_URL}`);
  console.log(`Layout size: ${LAYOUT.length} components`);
  console.log("");

  const headers = {
    "Content-Type": "application/json",
    ...(STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {})
  };

  // 1. Check current layout
  console.log("[1/3] Fetching current dental-implants single type...");
  const getRes = await fetch(`${STRAPI_URL}/api/dental-implants?populate[layout][populate]=*`, {
    headers
  });

  if (!getRes.ok) {
    const err = await getRes.text();
    throw new Error(`GET /api/dental-implants failed (${getRes.status}): ${err}`);
  }

  const current = await getRes.json();
  const existingLayout = current?.data?.layout;

  if (existingLayout && Array.isArray(existingLayout) && existingLayout.length > 0) {
    console.log(`[OK] Layout already has ${existingLayout.length} sections:`);
    existingLayout.forEach((s, i) => console.log(`     ${i + 1}. ${s.__component}`));

    if (!process.argv.includes("--force")) {
      console.log("\n[SKIP] Seeding already completed. Use --force to overwrite.");
      console.log("       node migration_scripts/140-seed-dental-implants-full.js --force");
      return;
    }
    console.log("[!] --force detected: Overwriting existing layout components.");
  }

  // 2. PUT the layout dynamic zone
  console.log("\n[2/3] PUT dynamic zone layout payload to Strapi...");
  const putRes = await fetch(`${STRAPI_URL}/api/dental-implants`, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      data: {
        title: "Trusted Dental Implant Clinic in Ho Chi Minh City",
        description: "Restore your smile and chewing function with advanced dental implants at Saigon International Dental Clinic. High-quality care for lasting results.",
        layout: LAYOUT
      }
    })
  });

  if (!putRes.ok) {
    const err = await putRes.text();
    throw new Error(`PUT /api/dental-implants failed (${putRes.status}): ${err}`);
  }

  const putData = await putRes.json();
  const documentId = putData?.data?.documentId;
  console.log(`[OK] Seeding successfully stored in Draft mode. Document ID: ${documentId}`);

  // 3. Publish
  console.log("\n[3/3] Publishing document actions...");
  if (!documentId) {
    console.warn("[WARN] No documentId returned — publish skipped.");
  } else {
    const pubRes = await fetch(`${STRAPI_URL}/api/dental-implants/actions/publish`, {
      method: "POST",
      headers
    });
    if (pubRes.ok) {
      console.log("[OK] Document published successfully.");
    } else {
      const err = await pubRes.text();
      console.warn(`[WARN] Action publish returned status ${pubRes.status}: ${err}`);
    }
  }

  console.log("\n" + "=".repeat(70));
  console.log("MIGRATION 140 COMPLETE");
  console.log("=".repeat(70));
}

run().catch((err) => {
  console.error("\n[FATAL] Migration failed:", err.message);
  process.exit(1);
});
