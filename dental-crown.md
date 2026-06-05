```
const PAGE_DATA = {
  images: {
    heroBg:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1920",
    heroFeature:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=85&w=900",
    whatAreVeneers:
      "https://images.unsplash.com/photo-1588776814546-1ffbb083ac22?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=600",
    ],
  },
  hero: {
    title: "What is a dental crown?",
    subtitle:
      "A dental crown is a tooth-shaped cap placed over a damaged, decayed, or weakened tooth to restore its shape, size, strength, and appearance. Crowns fully enclose the visible portion of a tooth above the gum line. Materials include zirconia, lithium disilicate, porcelain-fused-to-metal, and gold alloy. They typically last 10–20 years.",
    cta1: "Book a Consultation",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=85&w=900",
  },

  whenNeedCrown: {
    badge: "Clinical Indications",
    title: "When Do You Need a Dental Crown?",
    subtitle:
      "A dental crown becomes necessary when a tooth can no longer be adequately restored with a filling alone. According to the American Dental Association's patient resource MouthHealthy.org, crowns are indicated in the following clinical situations",
    illustration:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=85&w=900", // Clean medical dental visual
    indications: [
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516410.png",
        title: "Extensive tooth decay",
        desc: "When a cavity is too large for a composite or amalgam filling to hold reliably, a crown redistributes bite forces across the entire tooth rather than relying on a small bonded patch.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516441.png",
        title: "After root canal treatment",
        desc: "A tooth that has undergone endodontic therapy loses significant structural integrity because the pulp — which supplies moisture and nutrients — has been removed. A crown protects the remaining brittle dentin from fracture. According to peer-reviewed evidence published in the Journal of Endodontics, posterior teeth treated with root canal therapy are significantly more likely to survive long-term when restored with a crown.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516404.png",
        title: "Cracked or fractured tooth",
        desc: "A crack that extends below the gum line left untreated can propagate further with each bite, eventually requiring extraction. A crown binds the cusps together and halts crack progression.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516398.png",
        title: "Severely worn teeth",
        desc: "Bruxism (tooth grinding) or acid erosion from diet or reflux can wear teeth to a fraction of their original height, compromising function and aesthetics. Crowns rebuild lost tooth structure.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516434.png",
        title: "Large existing fillings",
        desc: "When a filling occupies more than roughly half the tooth's width, the remaining enamel walls are too thin to resist occlusal forces reliably.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516422.png",
        title: "Cosmetic correction",
        desc: "Severely discoloured, malformed, or unusually small teeth can be restored to natural-looking proportions with a crown.",
      },
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516383.png",
        title: "As part of a dental bridge or implant restoration",
        desc: "Crowns cap the abutment teeth on either side of a bridge, or sit atop a dental implant fixture to replace a missing tooth entirely.",
      },
    ],
  },

  crownMaterials: {
    badge: "Treatment Options",
    title: "Choose the Right Crown Material",
    subtitle:
      "Every patient is unique. We match the perfect crown material to your bite force, tooth position, and aesthetic goals.",
    helperBar: "Which one should you choose?",
    quickLogic: [
      { label: "Strong Bite", value: "Zirconia" },
      { label: "Front Teeth", value: "E.max" },
      { label: "Budget", value: "PFM" },
    ],
    materials: [
      {
        id: "zirconia",
        name: "Zirconia Crowns",
        shortName: "Zirconia",
        badge: "Strongest",
        badgeColor: "bg-gradient-to-br from-amber-50 to-amber-100 text-amber-800 border-l border-b border-amber-200/60",
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516441.png",
        strength: "900 – 1,200 MPa",
        aesthetics: "High",
        lifespan: "15–20+ years with proper maintenance.",
        bestFor: "Posterior teeth (premolars and molars) subject to heavy chewing forces; patients who grind their teeth (bruxism); patients with metal allergies.",
        description: "Zirconia crowns are fabricated from zirconium oxide, a high-strength ceramic that ranks among the hardest dental materials available. Modern high-translucency zirconia has largely closed the aesthetic gap that once made it less suitable for front teeth.",
        clinicalProfile: [
          { label: "Flexural strength", value: "Monolithic zirconia typically demonstrates flexural strength between 900 – 1,200 MPa — considerably higher than lithium disilicate (approximately 360 – 400 MPa) or conventional porcelain." },
          { label: "Biocompatibility", value: "Zirconia is hypoallergenic and contains no metal ions, making it appropriate for patients with metal sensitivities." },
          { label: "CAD/CAM production", value: "Crowns are milled from pre-sintered zirconia blocks using computer-aided design and manufacturing technology, ensuring dimensional precision." }
        ],
      },
      {
        id: "emax",
        name: "Lithium Disilicate Crowns (e.max)",
        shortName: "Lithium",
        badge: "Most Natural",
        badgeColor: "bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-800 border-l border-b border-indigo-200/60",
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516422.png",
        strength: "360 – 400 MPa",
        aesthetics: "Exceptional",
        lifespan: "10–15 years. A long-term clinical study by Gehrt et al. (Clinical and Oral Investigations, 2013) reported a survival rate of approximately 87.9% for anterior lithium disilicate crowns over ten years.",
        bestFor: "Front teeth and visible premolars; patients who prioritise the most natural-looking result.",
        description: "Lithium disilicate glass-ceramic, commercially known as IPS e.max (Ivoclar Vivadent), is widely regarded as the gold standard for anterior (front) tooth restorations where optical realism is paramount. Its layered crystalline structure produces light transmission properties that closely mimic natural tooth enamel.",
        clinicalProfile: [
          { label: "Flexural strength", value: "Approximately 360 – 400 MPa — adequate for anterior and premolar regions but less suited to high-stress molar positions." },
          { label: "Aesthetics", value: "The material's natural translucency allows it to blend seamlessly with adjacent teeth, even in challenging situations such as single-tooth restorations surrounded by natural enamel." },
          { label: "Fabrication", value: "Available in both pressed and CAD/CAM milled variants; pressed e.max is associated with superior marginal fit in published clinical studies." }
        ],
      },
      {
        id: "pfm",
        name: "Porcelain-Fused-to-Metal (PFM) Crowns",
        shortName: "PFM",
        badge: "Cost-Effective",
        badgeColor: "bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800 border-l border-b border-slate-200/60",
        icon: "https://cdn-icons-png.flaticon.com/512/3516/3516392.png",
        strength: "High (Metal core)",
        aesthetics: "Good",
        lifespan: "10–15 years.",
        bestFor: "Patients seeking a cost-effective, durable solution for any tooth position; patients whose budget constrains the use of all-ceramic options.",
        description: "PFM crowns have been a clinical mainstay for over five decades. A cast metal substructure provides mechanical strength, while an outer layer of tooth-coloured feldspathic porcelain provides aesthetics.",
        clinicalProfile: [
          { label: "Durability", value: "Reliable, well-documented long-term survival data." },
          { label: "Aesthetics", value: "The metal core can produce a grey or dark line at the gingival margin as the gum naturally recedes with age — a cosmetic drawback that all-ceramic crowns avoid." },
          { label: "Maintenance", value: "The porcelain veneer layer is susceptible to chipping under high lateral forces." }
        ],
      },
    ],
  },

  comparison: {
    badge: "Comparison Guide",
    title: "Veneers vs. Dental Crowns — What’s Right for You?",
    subtitle:
      "Every patient is unique. Compare key characteristics to find the option that meets your clinical and aesthetic needs.",
    quickLogic: [
      { label: "Strong bite", value: "Zirconia" },
      { label: "Best aesthetics", value: "E.max" },
      { label: "Budget-friendly", value: "PFM" },
    ],
    headers: [
      { key: "feature", label: "Feature", align: "left" },
      { key: "zirconia", label: "Zirconia", align: "center" },
      { key: "emax", label: "E.max (Lithium Disilicate)", align: "center" },
      { key: "pfm", label: "PFM", align: "center" },
    ],
    rows: [
      {
        feature: "Aesthetics",
        zirconia: { value: "Very good", type: "advantage" },
        emax: { value: "Excellent", type: "advantage" },
        pfm: { value: "Good", type: "neutral" },
      },
      {
        feature: "Strength (MPa)",
        zirconia: { value: "900 – 1,200", type: "advantage" },
        emax: { value: "360 – 400", type: "neutral" },
        pfm: { value: "400 – 600", type: "neutral" },
      },
      {
        feature: "Best position",
        zirconia: { value: "Posterior", type: "neutral" },
        emax: { value: "Anterior/premolar", type: "neutral" },
        pfm: { value: "Any", type: "neutral" },
      },
      {
        feature: "Metal-free",
        zirconia: { value: "✓", type: "advantage" },
        emax: { value: "✓", type: "advantage" },
        pfm: { value: "✗", type: "disadvantage" },
      },
      {
        feature: "Lifespan",
        zirconia: { value: "15 – 20+ yrs", type: "advantage" },
        emax: { value: "10 – 15 yrs", type: "neutral" },
        pfm: { value: "10 – 15 yrs", type: "neutral" },
      },
      {
        feature: "Bruxism suitability",
        zirconia: { value: "✓✓", type: "advantage" },
        emax: { value: "✗", type: "disadvantage" },
        pfm: { value: "✓", type: "neutral" },
      },
      {
        feature: "Estimated cost",
        zirconia: { value: "rating-4", type: "neutral" },
        emax: { value: "rating-4", type: "neutral" },
        pfm: { value: "rating-3", type: "advantage" },
      },
    ],
    footnote:
      "Individual treatment plans and costs are confirmed at consultation. Fees depend on clinical complexity, number of sessions, and any prerequisite treatment.",
  },

  crownProcess: [
    {
      title: "Initial Examination and Diagnosis",
      duration: "30–45 min",
      description:
        "Your dentist conducts a thorough clinical examination, including digital X-rays, to assess bone levels, root health, and the extent of tooth damage. If underlying infection, fracture below the bone, or insufficient tooth structure is detected, prerequisite treatments (such as root canal therapy, build-up core, or post-and-core restoration) will be discussed and planned before crown placement proceeds.",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
    {
      title: "Tooth Preparation",
      duration: "45–60 min",
      description:
        "Under local anaesthesia, the dentist removes decayed tissue and reshapes the tooth by reducing its outer dimensions by approximately 1–2 mm circumferentially and 1.5–2 mm occlusally. The amount of tooth removed varies by material: monolithic zirconia requires less reduction than layered ceramic. An intraoral digital scanner or a traditional impression material then captures a precise three-dimensional record of the prepared tooth. At clinics using in-house CAD/CAM technology, the digital scan is sent directly to the milling unit; at others, a physical impression is sent to a dental laboratory.",
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    },
    {
      title: "Temporary Crown Placement",
      duration: "15–20 min",
      description:
        "When the final crown is being fabricated at an external laboratory, a temporary acrylic or bis-acryl crown is cemented with a soft temporary cement to protect the prepared tooth and maintain aesthetics. Patients are advised to avoid sticky or hard foods and to chew on the opposite side.",
      image:
        "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Crown Fabrication",
      duration: "1–14 days",
      description:
        "Depending on technology, a dental technician uses the digital or physical record to design and fabricate the crown. With CAD/CAM milling, a solid block of zirconia or lithium disilicate ceramic is machined, fired in a furnace at over 1,500°C to reach final hardness, and then hand-finished and glazed by a technician to match the shade of adjacent teeth.",
      image:
        "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Crown Try-In & Cementation",
      duration: "30–45 min",
      description:
        "At the delivery appointment, the temporary crown is removed and the tooth is cleaned. The dentist seats the final crown and evaluates fit, margin integrity, contacts with adjacent teeth, and occlusion. Once confirmed, the crown is permanently bonded using a high-strength resin cement, and any excess cement is meticulously removed from the gingival sulcus to prevent inflammation.",
      image:
        "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Post-Placement Review",
      duration: "1-2 weeks later",
      description:
        "A follow-up review (typically 15-20 min) allows the dentist to assess gingival (gum) health around the crown margin, verify occlusal stability, and make any minor adjustments. Well-fitting crown margins that sit at or just above the gum line are associated with better long-term gingival health.",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
  ],

  process: [
    {
      step: "01",
      title: "Free Consultation",
      desc: "Digital smile design, X-rays, and personalised treatment plan. Includes shade selection and a 3D preview of your new smile.",
      icon: "🦷",
    },
    {
      step: "02",
      title: "Tooth Preparation",
      desc: "Minimal enamel reshaping under local anaesthetic. Temporary veneers placed to protect your teeth.",
      icon: "🏥",
    },
    {
      step: "03",
      title: "Lab Fabrication",
      desc: "Your custom veneers are crafted by master ceramists. Premium labs complete in 24–48 hours.",
      icon: "⚗️",
      highlight: "24h Turnaround",
    },
    {
      step: "04",
      title: "Final Placement",
      desc: "Veneers bonded with precision dental adhesive. Final adjustments for perfect fit, bite, and aesthetics.",
      icon: "✨",
    },
  ],

  lifespanSection: {
    title: "How Long Do Dental Crowns Last?",
    subtitle:
      "Crown longevity is not determined by material alone. Published clinical evidence identifies the following as primary determinants of survival",
    sourcesText:
      "ADA MouthHealthy.org; Gehrt et al., Clinical and Oral Investigations, 2013",
  },

  crownLifespan: [
    {
      name: "Zirconia",
      years: "15–20+ years",
      icon: Gem,
      accent: "from-[#165197] to-[#3b91f4]",
      accentSolid: "#165197",
      note: "Highest clinical durability among all-ceramic options",
      position: "Best for posterior & bruxers",
    },
    {
      name: "Gold Alloy",
      years: "15–20+ years",
      icon: Star,
      accent: "from-amber-500 to-yellow-400",
      accentSolid: "#f59e0b",
      note: "Exceptional marginal fit and clinical longevity",
      position: "Gold standard for longevity",
    },
    {
      name: "Lithium Disilicate (E.max)",
      years: "10–15 years",
      icon: Sparkles,
      accent: "from-indigo-500 to-violet-400",
      accentSolid: "#6366f1",
      note: "Gold standard for anterior aesthetics",
      position: "Ideal for front teeth aesthetics",
    },
    {
      name: "PFM",
      years: "10–15 years",
      icon: Layers,
      accent: "from-slate-500 to-slate-400",
      accentSolid: "#64748b",
      note: "Proven track record over five decades",
      position: "Reliable all-position option",
    },
  ],

  crownPricing: [
    {
      material: "Zirconia",
      origin: "Germany / USA",
      warranty: "10 Years",
      single: "$121",
      full: "$1,936",
    },
    {
      material: "Nobilcam",
      origin: "USA",
      warranty: "10 Years",
      single: "$139",
      full: "$2,224",
    },
    {
      material: "DD Bio",
      origin: "Germany",
      warranty: "10 Years",
      single: "$151",
      full: "$2,416",
    },
    {
      material: "Cercon",
      origin: "Germany",
      warranty: "10 Years",
      single: "$169",
      full: "$2,704",
    },
    {
      material: "Cercon HT",
      origin: "Germany",
      warranty: "15 Years",
      single: "$189",
      full: "$3,024",
    },
    {
      material: "Ceramill / Lava",
      origin: "Germany / USA",
      warranty: "15 Years",
      single: "$201",
      full: "$3,216",
    },
    {
      material: "Emax",
      origin: "Liechtenstein",
      warranty: "15 Years",
      single: "$239",
      full: "$3,824",
    },
    {
      material: "Lava Plus",
      origin: "USA (3M)",
      warranty: "15 Years",
      single: "$261",
      full: "$4,176",
    },
    {
      material: "Lava Esthetic",
      origin: "USA (3M)",
      warranty: "15 Years",
      single: "$299",
      full: "$4,784",
    },
    {
      material: "Oro WM",
      origin: "Premium Europe",
      warranty: "Lifetime",
      single: "$369",
      full: "$5,904",
    },
    {
      material: "Oro Bleach",
      origin: "Premium Europe",
      warranty: "Lifetime",
      single: "$421",
      full: "$6,736",
    },
  ],

  longevityFactors: [
    {
      title: "Occlusal Loading",
      description: "Excessive forces from bruxism (night grinding) are the most common cause of premature failure. A custom night guard protects your investment.",
      icon: Activity,
    },
    {
      title: "Gingival Health",
      description: "Untreated periodontitis leads to bone loss and crown instability. Meticulous flossing and gum care are critical for longevity.",
      icon: ShieldCheck,
    },
    {
      title: "Quality of Cementation",
      description: "Microleakage between crown and tooth allows bacteria infiltration. We use premium resin cements for an airtight, clinical seal.",
      icon: Droplets,
    },
    {
      title: "Professional Maintenance",
      description: "Routine examinations help detect marginal wear and secondary caries before failure occurs. Regular cleanings are essential.",
      icon: Clock,
    },
  ],

  crownCare: {
    title: "Crown Care: How to Protect Your Investment",
    subtitle:
      "A dental crown does not decay, but the natural tooth structure underneath it can. Moreover, the gum tissue surrounding the crown requires the same level of care as any natural tooth. The following clinical guidance is aligned with recommendations from the American Dental Association (ADA) and the American Academy of Periodontology (AAP).",
    intro: "",
    dailyHabits: [
      {
        title: "Daily cleaning",
        description:
          "Brush twice daily with a soft-bristled toothbrush and fluoride toothpaste. Pay particular attention to the gingival margin — the junction between the crown and the gum — where plaque accumulates most readily.",
        icon: "Smile",
      },
      {
        title: "Flossing",
        description:
          "Floss once daily. When removing the floss from between the crowned tooth and its neighbour, slide it out sideways rather than pulling it upward, to avoid dislodging a temporary crown or loosening a permanent one.",
        icon: "Layers",
      },
      {
        title: "Interdental brushes or water flossers",
        description:
          "For patients with bridges or adjacent implants, interdental brushes or an oral irrigator (water flosser) can clean areas that floss reaches with difficulty.",
        icon: "Droplets",
      },
      {
        title: "Night guard for bruxers",
        description:
          "Patients diagnosed with bruxism should wear a custom-fabricated occlusal splint to distribute nocturnal grinding forces and protect both the crown and the opposing natural teeth.",
        icon: "Shield",
      },
      {
        title: "Professional maintenance",
        description:
          "Schedule a check-up every six months. Your dentist will assess the crown margin, probe gingival health, and polish surfaces to remove stain. Routine professional cleaning also prevents the subgingival bacterial accumulation that compromises the crown's long-term stability.",
        icon: "Calendar",
      },
    ],
    avoidList: [
      {
        title: "Avoid excessive force",
        description:
          "Dental crowns, including zirconia, can fracture under extreme lateral forces such as those produced by habitual ice-chewing, nail-biting, or opening packaging with teeth. These habits should be discontinued.",
        icon: "Ban",
      },
      {
        title: "Hard biting habits",
        description:
          "Do not use crowned teeth to bite very hard objects or apply extreme lateral force that exceeds normal occlusal loading.",
        icon: "AlertTriangle",
      },
      {
        title: "Sensitivity post-cementation",
        description:
          "Mild temperature sensitivity is normal for 1–4 weeks after crown placement, particularly if the tooth has a vital (living) pulp. If sensitivity persists beyond four weeks or is accompanied by spontaneous pain, contact your dentist — this may indicate inflammation of the pulp requiring review.",
        icon: "Activity",
      },
    ],
    careTimeline: [
      {
        label: "Immediately after cementation",
        note: "Mild temperature sensitivity can be normal for 1–4 weeks.",
      },
      {
        label: "Every 6 months",
        note: "Routine professional check-up and cleaning.",
      },
      {
        label: "If sensitivity persists beyond 4 weeks",
        note: "Contact the dentist for review.",
      },
    ],
    images: {
      hero: "https://images.unsplash.com/photo-1629909613654-28a3a7c4ad45?q=80&w=2070&auto=format&fit=crop",
      habits:
        "https://images.unsplash.com/photo-1588776814546-1fce47267a5?q=80&w=2070&auto=format&fit=crop",
      avoid:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2069&auto=format&fit=crop",
    },
  },

  decisionGuide: {
    title: "Crown vs Veneer vs Implant: Which Is Right for You?",
    subtitle:
      "The choice between a crown, a veneer, and an implant depends on the structural condition of the existing tooth, the nature of the clinical problem, and long-term treatment goals.",
    decisionFlow: [
      {
        question: "Is the tooth structurally compromised?",
        yes: "Crown",
        no: "Go to next question",
      },
      {
        question: "Is the tooth still present?",
        yes: "Veneer (if cosmetic issue only)",
        no: "Implant",
      },
    ],
    treatments: {
      crown: {
        title: "Crown (Cap)",
        description:
          'Indicated when a tooth is structurally compromised — by deep decay, fracture, prior root canal, or large existing restoration — but the root is sound and the periodontal (gum and bone) support is adequate. As noted by the Cleveland Clinic, the defining distinction from a veneer is that a crown encloses the entire tooth, providing circumferential protection and mechanical reinforcement, whereas a veneer covers only the labial (front) surface for cosmetic improvement. (Source: Cleveland Clinic, "Veneers vs Crowns")',
      },
      veneer: {
        title: "Veneer",
        description:
          "Appropriate when the tooth is structurally sound but has cosmetic imperfections — discolouration unresponsive to whitening, mild chips, or minor shape irregularities. Because only a thin layer of enamel (0.3–0.7 mm) is removed, the procedure is significantly less invasive than crown preparation. Veneers are not suitable for teeth that are heavily filled, cracked, or have undergone root canal treatment.",
      },
      implant: {
        title: "Implant",
        description:
          "Recommended when a tooth is non-restorable — meaning the remaining structure is insufficient to support a crown, or the tooth has already been extracted. An implant replaces both the root and the crown, preserving jawbone volume that would otherwise resorb following extraction. It does not involve alteration of adjacent teeth, unlike a traditional three-unit bridge. The decision between preserving a tooth with a crown versus extracting and placing an implant requires careful clinical and radiographic assessment.",
      },
    },
    comparison: {
      badge: "Comparison Matrix",
      title: "Zirconia vs E.max vs PFM",
      headers: [
        { label: "Feature", key: "feature" },
        { label: "Zirconia", key: "zirconia" },
        { label: "Lithium Disilicate", key: "emax" },
        { label: "PFM", key: "pfm" },
      ],
      rows: [
        {
          feature: "Aesthetics",
          zirconia: { type: "neutral", value: "Very good" },
          emax: { type: "advantage", value: "Excellent" },
          pfm: { type: "neutral", value: "Good" },
        },
        {
          feature: "Strength (MPa)",
          zirconia: { type: "advantage", value: "900 – 1,200" },
          emax: { type: "neutral", value: "360 – 400" },
          pfm: { type: "neutral", value: "400 – 600" },
        },
        {
          feature: "Best position",
          zirconia: { type: "neutral", value: "Posterior" },
          emax: { type: "neutral", value: "Anterior / premolar" },
          pfm: { type: "neutral", value: "Any" },
        },
        {
          feature: "Metal-free",
          zirconia: { type: "advantage", value: "✓" },
          emax: { type: "advantage", value: "✓" },
          pfm: { type: "disadvantage", value: "✗" },
        },
        {
          feature: "Lifespan",
          zirconia: { type: "advantage", value: "15 – 20+ yrs" },
          emax: { type: "neutral", value: "10 – 15 yrs" },
          pfm: { type: "neutral", value: "10 – 15 yrs" },
        },
        {
          feature: "Bruxism suitability",
          zirconia: { type: "advantage", value: "✓✓" },
          emax: { type: "disadvantage", value: "✗" },
          pfm: { type: "neutral", value: "✓" },
        },
        {
          feature: "Estimated cost at SG Int'l Dental",
          zirconia: { type: "neutral", value: "●●●●" },
          emax: { type: "neutral", value: "●●●●" },
          pfm: { type: "neutral", value: "●●●" },
        },
      ],
      footnote:
        "Individual treatment plans and costs are confirmed at consultation. Fees depend on clinical complexity, number of sessions, and any prerequisite treatment.",
    },
    comparisonTable: [
      {
        situation: "Tooth present, structurally sound, cosmetic issue only",
        option: "Veneer",
      },
      {
        situation: "Tooth present, structurally compromised",
        option: "Crown",
      },
      {
        situation: "Tooth present, heavily damaged / non-restorable",
        option: "Extraction + Implant",
      },
      {
        situation: "Tooth missing",
        option: "Implant (preferred) or Bridge",
      },
    ],
  },

  whyChoose: {
    title: `Why Choose ${CLINIC_INFO.name}?`,
    subtitle:
      "Delivering international-standard dental care with transparency, precision, and patient-first service.",
    pillars: [
      {
        title: "International Treatment Standards",
        description:
          "The clinic operates according to international clinical protocols for sterilisation, infection control, and material selection, ensuring premium global-standard care.",
        icon: "shield-check",
      },
      {
        title: "Comprehensive Diagnostic Approach",
        description:
          "Every case begins with a full clinical examination and digital imaging to ensure no underlying pathology is overlooked.",
        icon: "scan",
      },
      {
        title: "Transparent Treatment Planning",
        description:
          "Patients receive a written treatment plan with detailed procedures, timelines, and itemised costs — no hidden charges.",
        icon: "file-text",
      },
      {
        title: "Premium Materials",
        description:
          "The clinic uses internationally sourced zirconia and lithium disilicate systems with traceable quality and proven longevity.",
        icon: "gem",
      },
      {
        title: "Multilingual Service",
        description:
          "Support in Vietnamese and English ensures accessibility for local and international patients.",
        icon: "globe",
      },
      {
        title: "Flexible Scheduling",
        description:
          `Open ${CLINIC_INFO.days}, ${CLINIC_INFO.hours}, accommodating busy professionals and international visitors.`,
        icon: "clock",
      },
    ],
    testimonials: [
      {
        name: "International Patient",
        rating: 5,
        quote:
          "Professional, transparent, and truly international-standard care. The process was smooth from consultation to final crown.",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop",
      },
      {
        name: "Working Professional",
        rating: 5,
        quote:
          "Flexible hours made it easy to fit treatment into my schedule. Excellent communication and results.",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop",
      },
    ],
    contact: {
      address: CLINIC_INFO.address,
      phone: `${formatPhoneNumber(CLINIC_INFO.phone1)} | ${formatPhoneNumber(CLINIC_INFO.phone2)}`,
      email: CLINIC_INFO.email,
      hours: `${CLINIC_INFO.days}, ${CLINIC_INFO.hours}`,
      youtube: "https://youtube.com/@sgdental.official",
      instagram: "https://instagram.com/sgdental.official/",
    },
    images: {
      clinic:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2069&auto=format&fit=crop",
    },
  },

  doctors: [
    {
      name: "Dr. CKI Nguyen Hai Binh",
      title: "Lead Cosmetic Dentist",
      experience: "15+ years",
      bio: "Specialist in aesthetic restoration and full-mouth smile makeovers. Trained in Germany and Japan. Performed 3,000+ veneer cases.",
      imageUrl:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    },
    {
      name: "Dr. Bui Huy Chuong",
      title: "Senior Prosthodontist",
      experience: "12+ years",
      bio: "Specialist in dental prosthetics and ceramic restorations. Certified by the International Congress of Oral Implantologists.",
      imageUrl:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
    },
  ],

  testimonials: [
    {
      name: "Sarah M.",
      location: "Australia",
      text: "Absolutely life-changing! 8 Emax veneers done in 3 days. The team was professional and spoke perfect English. Saved nearly $12,000 vs. my Sydney quote.",
      result: "8 Emax Veneers",
    },
    {
      name: "James H.",
      location: "United Kingdom",
      text: "From the first WhatsApp message to the final fitting — flawless service. My result looks completely natural. Couldn't be happier with the value.",
      result: "6 Lava Veneers",
    },
    {
      name: "Marie L.",
      location: "France",
      text: "I was nervous about dental work abroad but the clinic made me feel completely at ease. The digital preview showed me exactly what to expect.",
      result: "10 Emax Veneers",
    },
  ],

  faq: [
    {
      q: "What is a dental crown and when do I need one?",
      a: "A dental crown is a tooth-shaped cap that covers a damaged or weakened tooth to restore its function and appearance. You need one after root canal treatment, when a cavity is too large for a filling, when a tooth is cracked, or when existing large restorations compromise structural integrity.",
      icon: "Crown",
    },
    {
      q: "How long does the dental crown procedure take?",
      a: "The procedure typically spans two appointments over one to two weeks when crowns are fabricated at an external laboratory. Clinics with in-house CAD/CAM technology can complete crown preparation, fabrication, and cementation in a single extended visit.",
      icon: "Clock",
    },
    {
      q: "Is the dental crown procedure painful?",
      a: "The procedure is performed under local anaesthesia and is not painful during the appointment. Mild sensitivity and gum soreness for one to four weeks afterwards is normal. Prolonged or spontaneous pain beyond this period warrants review by your dentist.",
      icon: "Shield",
    },
    {
      q: "What is the difference between zirconia and e.max crowns?",
      a: "Zirconia crowns are stronger (900 – 1,200 MPa) and best suited for posterior teeth and patients who grind their teeth. E.max (lithium disilicate) crowns offer superior translucency and natural aesthetics, making them preferable for front teeth. Both are metal-free and biocompatible.",
      icon: "Layers",
    },
    {
      q: "Can a crowned tooth still get decay?",
      a: "The crown material itself does not decay. However, the natural tooth structure beneath the crown is still susceptible. Bacteria that penetrate the crown margin — particularly in patients with poor oral hygiene — can cause secondary (recurrent) caries at the crown-tooth interface. This is why continued brushing, flossing, and professional cleaning remain essential.",
      icon: "AlertTriangle",
    },
    {
      q: "How much do dental crowns cost in Ho Chi Minh City?",
      a: `Crown costs in Ho Chi Minh City vary by material, tooth position, and clinical complexity. Porcelain-fused-to-metal crowns are the most cost-effective; high-translucency zirconia and lithium disilicate carry a premium. SG International Dental provides a written estimate at consultation. Contact the clinic at ${formatPhoneNumber(CLINIC_INFO.phone1)} for current pricing.`,
      icon: "Wallet",
    },
    {
      q: "Do dental crowns look natural?",
      a: "Modern all-ceramic crowns — particularly lithium disilicate (e.max) — closely replicate the optical properties of natural enamel, including translucency, surface texture, and shade variation. Experienced dental technicians hand-characterise each crown to match the adjacent teeth. Patients should choose their material based on aesthetic requirements and tooth position.",
      icon: "Sparkles",
    },
    {
      q: "What should I avoid after getting a crown?",
      a: "For the first 24 hours, avoid sticky or very hard foods. Long-term, avoid chewing ice, opening packaging with your teeth, and biting nails. If you grind your teeth at night, wear a custom-fitted night guard. Maintain regular flossing at the crown margin to prevent gum disease and secondary decay.",
      icon: "Ban",
    },
    {
      q: "What is the difference between a crown and a veneer?",
      a: "A crown covers the entire tooth to restore both strength and appearance. A veneer covers only the front surface of a tooth for cosmetic improvement and involves minimal tooth reduction. Veneers are appropriate for structurally sound teeth with cosmetic issues; crowns are required when a tooth is structurally compromised. (Source: Cleveland Clinic)",
      icon: "Gem",
    },
    {
      q: "How do I know if my dental crown needs replacing?",
      a: "Signs that a crown may need assessment or replacement include: visible cracking or chipping of the ceramic, pain or sensitivity that was not present before, a loose or rocking sensation, a visible gap or dark line at the gum margin, or evidence of secondary decay on X-ray. Contact your dentist if you experience any of these.",
      icon: "Scan",
    },
  ],


};
```
