import banana from "@/assets/banana.jpg";
import pomegranate from "@/assets/pomegranate.jpg";
import onion from "@/assets/onion.jpg";
import chilli from "@/assets/chilli.jpg";

export const PRODUCT_OPTIONS = ["Banana", "Pomegranate", "Onion", "Chilli", "Multiple Products"] as const;
export type ProductOption = (typeof PRODUCT_OPTIONS)[number];

const TBC = "Contact us for current specifications and availability.";

export type Product = {
  name: Exclude<ProductOption, "Multiple Products">;
  plural: string;
  image: string;
  alt: string;
  short: string;
  overview: string;
  // Editable specification fields — replace TBC with confirmed details.
  specs: { label: string; value: string }[];
};

const specFields = (): Product["specs"] =>
  [
    "Product origin",
    "Varieties",
    "Available grades",
    "Size specifications",
    "Packaging options",
    "Seasonal availability",
    "Minimum order quantity",
    "Additional buyer requirements",
  ].map((label) => ({ label, value: TBC }));

export const products: Product[] = [
  {
    name: "Banana",
    plural: "Bananas",
    image: banana,
    alt: "Fresh yellow banana bunches with green stems",
    short: "Fresh bananas for wholesale and international trading requirements.",
    overview:
      "Bananas are one of the world's most traded fresh fruits. We work with buyers to understand their grade, ripeness, packaging and quantity expectations before discussing supply.",
    specs: specFields(),
  },
  {
    name: "Pomegranate",
    plural: "Pomegranates",
    image: pomegranate,
    alt: "Whole and cut pomegranates showing ruby-red arils",
    short: "Fresh pomegranates for commercial produce markets and wholesale buyers.",
    overview:
      "Pomegranates are valued for their deep colour and juicy arils. We discuss size, colour, packaging and handling requirements with each buyer.",
    specs: specFields(),
  },
  {
    name: "Onion",
    plural: "Onions",
    image: onion,
    alt: "Fresh red and golden onions in a jute basket",
    short: "Quality onions for bulk supply and wholesale trading requirements.",
    overview:
      "Onions are a staple of bulk produce trade. We discuss variety, bulb size, packaging such as mesh or jute bags, and quantity requirements with buyers.",
    specs: specFields(),
  },
  {
    name: "Chilli",
    plural: "Chilli",
    image: chilli,
    alt: "Fresh green and red chillies with stems",
    short: "Fresh chillies for wholesale buyers and commercial produce requirements.",
    overview:
      "Fresh green and red chillies for commercial buyers. We discuss variety, length, pungency, colour and packaging expectations before any order.",
    specs: specFields(),
  },
];
