import banana from "@/assets/banana.jpg";
import pomegranate from "@/assets/pomegranate.jpg";
import onion from "@/assets/onion.jpg";
import chilli from "@/assets/chilli.jpg";

export const PRODUCT_OPTIONS = ["Banana", "Pomegranate", "Onion", "Chilli", "Multiple Products"] as const;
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
    name: "Banana",
    plural: "Bananas",
    image: banana,
    alt: "Fresh yellow banana bunches with green stems",
    short: "Fresh bananas for wholesale and international trading requirements.",
    overview:
      "Bananas are one of the world's most widely traded fresh fruits. We work directly with buyers to understand their requirements and quantity expectations before discussing supply.",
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
