import banana from "@/assets/banana.jpg";
import pomegranate from "@/assets/pomegranate.jpg";
import onion from "@/assets/onion.jpg";
import chilli from "@/assets/chilli.jpg";

export const PRODUCT_OPTIONS = ["Raw Banana", "Pomegranate", "Onion", "Chilli", "Multiple Products"] as const;
export type ProductOption = (typeof PRODUCT_OPTIONS)[number];

export type Product = {
  name: Exclude<ProductOption, "Multiple Products">;
  plural: string;
  image: string;
  alt: string;
  short: string;
  overview: string;
};

export const products: Product[] = [
  {
    name: "Raw Banana",
    plural: "Raw Bananas",
    image: banana,
    alt: "Fresh unripe raw green banana bunch harvested prior to ripening",
    short: "Fresh unripe raw green bananas for wholesale and international trading requirements.",
    overview:
      "Unripe raw green bananas are harvested firm before ripening for culinary, food-processing, and commercial produce markets. We work directly with buyers to align maturity stage, sizing, and quantity expectations prior to dispatch.",
  },
  {
    name: "Pomegranate",
    plural: "Pomegranates",
    image: pomegranate,
    alt: "Whole and cut pomegranates showing ruby-red arils",
    short: "Fresh pomegranates for commercial produce markets and wholesale buyers.",
    overview:
      "Pomegranates are valued across global markets for their vibrant colour and fresh flavour. We discuss general supply requirements directly with each buyer.",
  },
  {
    name: "Onion",
    plural: "Onions",
    image: onion,
    alt: "Fresh red and golden onions in a jute basket",
    short: "Quality onions for bulk supply and wholesale trading requirements.",
    overview:
      "Onions are an essential staple of international bulk produce trade. We coordinate supply requirements and quantities with importers and wholesale buyers.",
  },
  {
    name: "Chilli",
    plural: "Chilli",
    image: chilli,
    alt: "Fresh green and red chillies with stems",
    short: "Fresh chillies for wholesale buyers and commercial produce requirements.",
    overview:
      "Fresh green and red chillies tailored for wholesale and commercial buyers. We discuss general requirements and delivery expectations prior to any order.",
  },
];
