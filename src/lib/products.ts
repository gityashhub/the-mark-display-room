import banana from "@/assets/banana.jpg";
import pomegranate from "@/assets/pomegranate.jpg";
import onion from "@/assets/onion.jpg";
import chilli from "@/assets/chilli.jpg";

export const PRODUCT_OPTIONS = [
  "Raw Banana",
  "Pomegranate",
  "Onion",
  "Chilli",
  "Multiple Products",
] as const;
export type ProductOption = (typeof PRODUCT_OPTIONS)[number];

export type ProductFaq = {
  q: string;
  a: string;
};

export type Product = {
  name: Exclude<ProductOption, "Multiple Products">;
  slug: "raw-banana" | "pomegranate" | "red-onion" | "green-chilli";
  plural: string;
  image: string;
  alt: string;
  short: string;
  overview: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  headline: string;
  tradeIntro: string;
  sourcingRegions: string[];
  varietiesAndGrades: string[];
  packingAndLogistics: string[];
  seasonality: string;
  faqs: ProductFaq[];
};

export const products: Product[] = [
  {
    name: "Raw Banana",
    slug: "raw-banana",
    plural: "Raw Bananas",
    image: banana,
    alt: "Fresh unripe raw green Cavendish bananas harvested in India for wholesale and export supply",
    short:
      "Fresh unripe raw green bananas (Grand Nain / Cavendish) sourced across India for wholesale and export.",
    overview:
      "Firm, unripe raw green bananas harvested prior to ripening for culinary, chips/food-processing, and retail markets across India and overseas. Harvested from premier Indian banana belts (Gujarat, Maharashtra, Andhra Pradesh, Tamil Nadu), we align finger count, maturity stage, and carton packing directly with buyers.",
    seoTitle:
      "Raw Banana Exporter India — Unripe Green Cavendish & Grand Nain Wholesale | NOVASPARK",
    seoDescription:
      "APEDA-registered Indian exporter & wholesale supplier of fresh unripe raw green bananas (Grand Nain / G9 Cavendish) sourced across Gujarat, Maharashtra, Andhra Pradesh & Tamil Nadu.",
    seoKeywords:
      "raw banana exporter India, green banana supplier India, kacha banana wholesale export, Grand Nain banana exporter Gujarat Maharashtra, unripe banana supplier Middle East",
    headline: "Indian Fresh Raw Green Banana Exporter & Wholesale Supplier",
    tradeIntro:
      "We supply firm, field-fresh unripe green bananas (widely searched in domestic trade as kacha banana) harvested specifically before ripening to ensure green-life stability across international sea transit and wholesale food-service markets.",
    sourcingRegions: [
      "Bharuch & Narmada belts, Gujarat",
      "Jalgaon & Solapur clusters, Maharashtra",
      "Anantapur & Kadapa belts, Andhra Pradesh",
      "Thevar & Erode regions, Tamil Nadu",
    ],
    varietiesAndGrades: [
      "Grand Nain (G9) & Cavendish unripe green hands",
      "Culled and de-handed for clean latex-washed presentation",
      "Finger length, hand weight, and maturity calibrated to buyer specs",
      "Uniform green peel suitable for culinary use, processing, or controlled ripening",
    ],
    packingAndLogistics: [
      "Corrugated ventilated export cartons with protective polyethylene liners",
      "Reefer sea containers and temperature-managed dispatch via Indian ports",
      "Air-cargo pallet options for urgent commercial arrivals",
      "Custom net weights and destination buyer carton branding",
    ],
    seasonality: "Available year-round via staggered multi-state Indian farm harvesting.",
    faqs: [
      {
        q: "Are the bananas supplied unripe (raw green) or yellow-ripened?",
        a: "We supply firm unripe raw green bananas harvested prior to ripening, preserving green shelf life for sea transit, wholesale markets, and commercial processing.",
      },
      {
        q: "Can carton weights and liner specifications be customized?",
        a: "Yes. Ventilated carton weight denominations, polyethylene liners, and buyer labelling are aligned during order confirmation.",
      },
    ],
  },
  {
    name: "Pomegranate",
    slug: "pomegranate",
    plural: "Pomegranates",
    image: pomegranate,
    alt: "Whole and cut Indian Bhagwa pomegranates showing ruby-red arils for export",
    short:
      "Export-grade fresh Indian pomegranates (Bhagwa variety) for commercial importers and wholesale buyers.",
    overview:
      "Vibrant Indian Bhagwa pomegranates prized in global markets for deep crimson arils, natural sweetness, and strong shelf life. Sourced directly from leading Maharashtra, Gujarat, and Rajasthan orchards and packed in ventilated export cartons with tailored grading and count sizing.",
    seoTitle: "Pomegranate Exporter India — Fresh Indian Bhagwa Pomegranate Wholesale | NOVASPARK",
    seoDescription:
      "Verified Indian exporter of fresh Bhagwa pomegranates sourced from Maharashtra, Gujarat & Rajasthan orchards. Export carton packing with custom fruit counts for global buyers.",
    seoKeywords:
      "pomegranate exporter India, Bhagwa pomegranate supplier India, fresh red pomegranate wholesale Nashik Solapur Gujarat, Indian fruit exporter APEDA, export pomegranate cartons",
    headline: "Fresh Indian Bhagwa Pomegranate Exporter & Wholesale Partner",
    tradeIntro:
      "Indian Bhagwa pomegranates stand out globally for their glossy crimson skin, soft-seeded dark ruby arils, balanced Brix sweetness, and dependable cold-chain travel durability across Gulf, European, and Southeast Asian markets.",
    sourcingRegions: [
      "Solapur, Nashik & Sangli orchards, Maharashtra",
      "Banaskantha & Bhuj regions, Gujarat",
      "Barmer & Jalore belts, Rajasthan",
      "Chitradurga & Bagalkot clusters, Karnataka",
    ],
    varietiesAndGrades: [
      "Bhagwa & Super Bhagwa premium export cultivars",
      "Sorted for uniform glossy red skin, crown trim, and blemish-free finish",
      "Count-graded options to match retail supermarket or food-service buyers",
      "Hand-selected from verified harvest lots with uniform maturity",
    ],
    packingAndLogistics: [
      "Die-cut ventilated cartons cushioned with protective paper/tissue dividers",
      "Reefer sea freight containers and rapid air freight cargo options",
      "Custom weight cartons (e.g., supermarket & wholesale trade packs)",
      "Pre-cooled dispatch protocols aligned prior to port gate-in",
    ],
    seasonality:
      "Multiple harvest flushes (Mrig, Hasta, Ambia bahar) ensure year-round availability.",
    faqs: [
      {
        q: "Which pomegranate variety do you supply for export?",
        a: "Our primary export cultivar is Indian Bhagwa, valued for deep red arils, sweet flavour, and strong outer skin resilience.",
      },
      {
        q: "How are pomegranates cushioned to prevent bruising during shipping?",
        a: "Fruits are hand-packed in ventilated corrugated cartons with protective paper trays or soft tissue cushioning to minimize transit abrasion.",
      },
    ],
  },
  {
    name: "Onion",
    slug: "red-onion",
    plural: "Onions",
    image: onion,
    alt: "Cured Indian red onions in wholesale export mesh and jute packaging",
    short:
      "Quality cured Indian red and pink onions for bulk domestic supply and sea/air container exports.",
    overview:
      "Well-cured Indian red onions sourced from major trading hubs including Nashik, Lasalgaon, Mahuva, and Gujarat belts. Graded by bulb diameter and packed in ventilated red mesh or jute sacks for supermarkets, wholesalers, and commercial importers worldwide.",
    seoTitle:
      "Red Onion Exporter India — Bulk Nashik & Gujarat Onion Wholesale Supplier | NOVASPARK",
    seoDescription:
      "Indian red onion exporter & wholesale supplier sourcing well-cured Nashik, Lasalgaon & Mahuva onions in ventilated mesh and jute bags for global bulk buyers.",
    seoKeywords:
      "onion exporter India, red onion exporter India, Nashik onion wholesale supplier, Mahuva onion exporter Gujarat, Indian red onion bulk container, fresh vegetable exporter India",
    headline: "Indian Red Onion Exporter — Bulk Supply & Wholesale Trading",
    tradeIntro:
      "We partner with importers, wholesalers, and regional distributors seeking properly cured, firm Indian red onions—sourced across India's flagship onion belts and graded strictly by bulb diameter for clean arrival condition.",
    sourcingRegions: [
      "Nashik, Lasalgaon & Pimpalgaon hubs, Maharashtra",
      "Mahuva, Bhavnagar & Rajkot belts, Gujarat",
      "Indore & Malwa plateau regions, Madhya Pradesh",
      "Chitradurga & Gadag markets, Karnataka",
    ],
    varietiesAndGrades: [
      "Well-cured Indian Red & Garwa / Rangda red onion lots",
      "Sorted to remove loose skins, sprouts, doubles, or moisture damage",
      "Diameter size grading tailored to destination wholesale preferences",
      "Firm bulbs selected for natural pungency and container travel stability",
    ],
    packingAndLogistics: [
      "Ventilated red leno mesh bags and breathable jute sacks",
      "Standard commercial bag weights packed for container optimization",
      "Ventilated dry containers & reefer ocean freight from Mundra / Nhava Sheva",
      "Consistent sorting yard inspection prior to bagging and container stuffing",
    ],
    seasonality: "Kharif, Late Kharif, and stored Rabi Garwa cycles provide year-round supply.",
    faqs: [
      {
        q: "What packaging options are available for bulk onion exports?",
        a: "We coordinate breathable red mesh bags and jute sacks across standard bulk weights suited to container stuffing and importer handling.",
      },
      {
        q: "How do you prevent sprouting and moisture damage in ocean transit?",
        a: "Bulbs undergo thorough curing and manual grading before packing in ventilated sacks and well-circulated container setups.",
      },
    ],
  },
  {
    name: "Chilli",
    slug: "green-chilli",
    plural: "Chilli",
    image: chilli,
    alt: "Fresh dark-green Indian chillies with intact stems sorted for wholesale export",
    short:
      "Fresh Indian green chillies (G4 / Teja grades) and red chillies for bulk wholesale and export.",
    overview:
      "Crisp, pungent fresh Indian green and red chillies sourced across Gujarat, Maharashtra, Karnataka, and Andhra Pradesh mandis. Hand-sorted for uniform length, intact calyx stems, and vibrant colour, with ventilated cold-chain or air-cargo dispatch tailored to buyer requirements.",
    seoTitle: "Green Chilli Exporter India — Fresh G4 & Teja Chilli Wholesale Supplier | NOVASPARK",
    seoDescription:
      "APEDA-registered Indian green chilli exporter & wholesale trader. Hand-sorted G4 green chillies with intact stems via air cargo & reefer freight from India.",
    seoKeywords:
      "green chilli exporter India, fresh green chilli supplier G4 Teja, Indian chilli wholesale Gujarat Maharashtra AP, air cargo green chilli export India, fresh vegetables exporter",
    headline: "Fresh Indian Green Chilli Exporter & Wholesale Supplier",
    tradeIntro:
      "Fresh Indian green chillies are prized across international retail and ethnic grocery chains for high pungency, glossy dark-green skin, and crisp crunch. We coordinate rapid farm-to-packhouse sorting so chillies retain stem freshness and vibrant colour.",
    sourcingRegions: [
      "Kheda, Anand & Banaskantha belts, Gujarat",
      "Nashik, Dhule & Solapur mandis, Maharashtra",
      "Guntur & Prakasam clusters, Andhra Pradesh",
      "Haveri & Byadgi regions, Karnataka",
    ],
    varietiesAndGrades: [
      "G4 green chillies & high-pungency commercial cultivars",
      "Hand-sorted for intact green calyx stems, uniform length, and glossy finish",
      "Free from soft rot, sunscald, or physical bruising",
      "Available in fresh dark-green and select red chilli lots per demand",
    ],
    packingAndLogistics: [
      "Ventilated perforated corrugated cartons to minimize heat buildup",
      "Rapid air cargo freight for maximum shelf freshness on arrival",
      "Temperature-controlled reefer sea shipments where destination transit suits",
      "Prompt farm-lot aggregation aligned with airline & port schedules",
    ],
    seasonality: "Year-round supply across staggered irrigated & regional Indian crop belts.",
    faqs: [
      {
        q: "How do you ship fresh green chillies to preserve crunch and stem colour?",
        a: "We align rapid sorting in ventilated cartons and prioritize temperature-controlled air cargo or chilled reefer options depending on destination distance.",
      },
      {
        q: "Do exported green chillies retain intact stems?",
        a: "Yes. Sorting teams inspect lots to keep intact calyx stems and remove damaged pods prior to export carton packing.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
