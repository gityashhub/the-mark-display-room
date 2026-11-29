export type GuideSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ExportGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readTime: string;
  publishedAt: string;
  description: string;
  seoTitle: string;
  seoKeywords: string;
  intro: string;
  sections: GuideSection[];
};

export const exportGuides: ExportGuide[] = [
  {
    slug: "indian-fresh-produce-export-process",
    title: "How Fresh Produce Export from India Works: Compliance, Grading & Dispatch",
    shortTitle: "Indian Produce Export Process",
    category: "Import Guide",
    readTime: "4 min read",
    publishedAt: "2026-11-29",
    description:
      "Step-by-step guide for global importers sourcing fruits and vegetables from India: APEDA RCMC, FSSAI, DGFT IEC, specification alignment, and port logistics.",
    seoTitle: "How Fresh Produce Export from India Works — Buyer & Importer Guide | NOVASPARK",
    seoKeywords:
      "how to import fresh fruits vegetables from India, APEDA registered exporter process, Indian agricultural export documentation IEC FSSAI, wholesale produce sourcing India",
    intro:
      "Sourcing fresh agricultural produce from India works smoothly when statutory credentials, product specifications, and transit timelines are aligned upfront. Here is the end-to-end process we follow with international buyers at NOVASPARK AGRI EXIM LLP.",
    sections: [
      {
        heading: "1. Verifying Statutory Indian Exporter Credentials",
        body: "Before opening commercial negotiations, buyers should verify that their Indian supplier holds active export registrations under Government of India authorities:",
        bullets: [
          "APEDA RCMC (Registration-Cum-Membership Certificate) for scheduled fruits and vegetables",
          "FSSAI Central License covering Food Safety & Wholesale Export trade",
          "DGFT Importer-Exporter Code (IEC) for customs clearance and international shipping bills",
          "Official entity registration such as LLP / Incorporation & DPIIT Startup India recognition",
        ],
      },
      {
        heading: "2. Aligning Produce Specifications, Grades & Packing",
        body: "Fresh produce varies widely by destination market preference. Clarity before harvesting prevents arrival disputes:",
        bullets: [
          "Cultivar and maturity stage (e.g., firm unripe green raw bananas vs cured red onions)",
          "Bulb diameter / fruit count calibration and visual grading tolerance",
          "Package format: ventilated corrugated cartons, mesh bags, jute sacks, and net unit weight",
          "Commercial terms, destination port/airport, and target dispatch schedule",
        ],
      },
      {
        heading: "3. Sorting, Port Clearance & Freight Dispatch",
        body: "Once specifications are finalized, lots undergo farm-gate procurement and yard sorting across key Indian agricultural hubs before container stuffing or air-cargo handoff via major hubs such as Mundra and Nhava Sheva (Mumbai).",
      },
    ],
  },
  {
    slug: "export-packaging-and-cold-chain-standards",
    title: "Export Packaging & Logistics Guide for Indian Fruits and Vegetables",
    shortTitle: "Packaging & Freight Standards",
    category: "Packaging & Logistics",
    readTime: "4 min read",
    publishedAt: "2026-11-29",
    description:
      "Practical buyer overview of ventilated export cartons, tissue-cushioned pomegranate boxes, red mesh onion sacks, and air vs sea reefer logistics from India.",
    seoTitle: "Export Packaging & Cold-Chain Guide for Indian Fresh Produce | NOVASPARK",
    seoKeywords:
      "export packaging fresh vegetables India, red onion mesh bag export, pomegranate export carton India, raw banana reefer container shipping India",
    intro:
      "Packaging determines whether fresh produce arrives crisp, unbruised, and retail-ready at destination ports. Different crops require tailored ventilation, cushioning, and shipping modes.",
    sections: [
      {
        heading: "Crop-Specific Export Packaging Formats",
        body: "Each produce category in our export portfolio uses packaging built for breathability and stacking strength:",
        bullets: [
          "Raw Banana: Heavy-duty ventilated corrugated cartons with internal protective liners to retain green-life moisture balance",
          "Pomegranate: Ventilated cartons cushioned with soft tissue/paper dividers to prevent fruit-to-fruit abrasion",
          "Onion: Breathable red leno mesh bags and jute sacks engineered for continuous airflow inside containers",
          "Fresh Green Chilli: Perforated ventilated cartons avoiding condensation buildup during transit",
        ],
      },
      {
        heading: "Choosing Between Sea Reefer Containers & Air Cargo",
        body: "Transit mode depends on shelf-life window, destination distance, and order volume:",
        bullets: [
          "Reefer Sea Freight Containers: Ideal for FCL bulk volumes of raw bananas, pomegranates, and onions requiring consistent temperature and humidity control",
          "Ventilated Dry Containers: Commonly deployed on short/regional sea corridors for well-cured bulk onion shipments",
          "Air Cargo Dispatch: Preferred for urgent retail shelves and short-shelf-life crops like fresh green chillies",
        ],
      },
    ],
  },
  {
    slug: "indian-harvest-calendar-raw-banana-onion-pomegranate-chilli",
    title: "India Harvest & Sourcing Calendar: Raw Banana, Pomegranate, Onion & Chilli",
    shortTitle: "India Harvest Calendar",
    category: "Sourcing & Seasons",
    readTime: "3 min read",
    publishedAt: "2026-11-29",
    description:
      "Understand seasonal supply cycles and pan-India agricultural sourcing regions for Indian raw green bananas, Bhagwa pomegranates, red onions, and chillies.",
    seoTitle: "India Harvest & Sourcing Guide: Banana, Pomegranate, Onion & Chilli | NOVASPARK",
    seoKeywords:
      "Indian onion harvest season export, Bhagwa pomegranate season Maharashtra Gujarat, raw green banana availability India, green chilli sourcing hubs India",
    intro:
      "India's diverse agro-climatic zones enable staggered harvesting across Gujarat, Maharashtra, Madhya Pradesh, Karnataka, Andhra Pradesh, and Tamil Nadu—giving commercial importers reliable year-round supply continuity.",
    sections: [
      {
        heading: "Regional Indian Sourcing Corridors",
        body: "Coordinating across multiple states protects buyers against single-region weather disruptions:",
        bullets: [
          "Raw Green Banana: Year-round harvesting rotated between South Gujarat (Narmada/Bharuch), Jalgaon (Maharashtra), Andhra Pradesh, and Tamil Nadu",
          "Pomegranate (Bhagwa): Three seasonal flushes across Solapur/Nashik (Maharashtra), Kutch/Banaskantha (Gujarat), and Rajasthan maintain supply across all 12 months",
          "Red Onion: Sequential Kharif, Late Kharif, and stored Rabi Garwa crops sourced across Nashik, Lasalgaon, Mahuva, and Malwa hubs",
          "Green Chilli: Continuous staggered harvests across Gujarat, Maharashtra, Karnataka, and Andhra Pradesh mandis",
        ],
      },
      {
        heading: "Planning Repeat Container & Air Schedules",
        body: "Sharing your monthly volume forecast early lets our sourcing team align harvest windows, pre-book optimal grades during peak crop flushes, and keep repeat dispatches consistent.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): ExportGuide | undefined {
  return exportGuides.find((g) => g.slug === slug);
}
