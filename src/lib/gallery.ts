import chilliBulkLot from "@/assets/gallery/chilli-bulk-lot.jpg";
import chilliFreshGrade from "@/assets/gallery/chilli-fresh-grade.jpg";
import chilliHandSelection from "@/assets/gallery/chilli-hand-selection.jpg";
import chilliSortingYard from "@/assets/gallery/chilli-sorting-yard.jpg";
import onionExportBag from "@/assets/gallery/onion-export-bag.jpg";
import onionGradedCrate from "@/assets/gallery/onion-graded-crate.jpg";
import onionMeshPack from "@/assets/gallery/onion-mesh-pack.jpg";
import onionSackLot from "@/assets/gallery/onion-sack-lot.jpg";
import onionSelectedBasin from "@/assets/gallery/onion-selected-basin.jpg";
import onionSortingBaskets from "@/assets/gallery/onion-sorting-baskets.jpg";
import onionWarehouseLot from "@/assets/gallery/onion-warehouse-lot.jpg";
import pomegranateBoxPack from "@/assets/gallery/pomegranate-box-pack.jpg";
import pomegranateCartonClose from "@/assets/gallery/pomegranate-carton-close.jpg";
import pomegranateCrateLot from "@/assets/gallery/pomegranate-crate-lot.jpg";
import pomegranateSortingFloor from "@/assets/gallery/pomegranate-sorting-floor.jpg";
import rawBananaBoxPack from "@/assets/gallery/raw-banana-box-pack.jpg";
import rawBananaCutCheck from "@/assets/gallery/raw-banana-cut-check.jpg";
import rawBananaHand from "@/assets/gallery/raw-banana-hand.jpg";
import rawBananaSortingTable from "@/assets/gallery/raw-banana-sorting-table.jpg";

export const GALLERY_PRODUCTS = ["Raw Banana", "Pomegranate", "Onion", "Chilli"] as const;
export type GalleryProduct = (typeof GALLERY_PRODUCTS)[number];

export const GALLERY_FILTERS = ["All", ...GALLERY_PRODUCTS] as const;
export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export type GalleryItem = {
  id: string;
  product: GalleryProduct;
  image: string;
  alt: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "raw-banana-hand",
    product: "Raw Banana",
    image: rawBananaHand,
    alt: "Fresh unripe raw green banana bunch held after washing",
  },
  {
    id: "pomegranate-carton-close",
    product: "Pomegranate",
    image: pomegranateCartonClose,
    alt: "Bright red pomegranates arranged in tissue paper inside an export carton",
  },
  {
    id: "onion-warehouse-lot",
    product: "Onion",
    image: onionWarehouseLot,
    alt: "Bulk wholesale warehouse lot of cured red onions",
  },
  {
    id: "chilli-hand-selection",
    product: "Chilli",
    image: chilliHandSelection,
    alt: "Fresh green chillies held above wholesale grading lot",
  },
  {
    id: "raw-banana-sorting-table",
    product: "Raw Banana",
    image: rawBananaSortingTable,
    alt: "Washed hands of unripe green raw bananas arranged on a sorting table",
  },
  {
    id: "onion-sorting-baskets",
    product: "Onion",
    image: onionSortingBaskets,
    alt: "Sorted red onions graded in harvest baskets",
  },
  {
    id: "pomegranate-sorting-floor",
    product: "Pomegranate",
    image: pomegranateSortingFloor,
    alt: "Bulk wholesale pomegranate heap sorted inside packhouse",
  },
  {
    id: "chilli-sorting-yard",
    product: "Chilli",
    image: chilliSortingYard,
    alt: "Grading team sorting fresh green chillies on produce floor",
  },
  {
    id: "raw-banana-box-pack",
    product: "Raw Banana",
    image: rawBananaBoxPack,
    alt: "Unripe green raw bananas packed in liner inside corrugated carton",
  },
  {
    id: "onion-mesh-pack",
    product: "Onion",
    image: onionMeshPack,
    alt: "Red onions packed inside open red mesh sack",
  },
  {
    id: "pomegranate-box-pack",
    product: "Pomegranate",
    image: pomegranateBoxPack,
    alt: "Red pomegranates cushioned with tissue and shredded paper in carton",
  },
  {
    id: "chilli-fresh-grade",
    product: "Chilli",
    image: chilliFreshGrade,
    alt: "Fresh green chillies inspected by hand above sorted heap",
  },
  {
    id: "raw-banana-cut-check",
    product: "Raw Banana",
    image: rawBananaCutCheck,
    alt: "Sliced green raw banana cross-section check over wash tank",
  },
  {
    id: "onion-selected-basin",
    product: "Onion",
    image: onionSelectedBasin,
    alt: "Graded whole red onions gathered in sorting basin",
  },
  {
    id: "pomegranate-crate-lot",
    product: "Pomegranate",
    image: pomegranateCrateLot,
    alt: "Packed pomegranate cartons beside labeled export boxes",
  },
  {
    id: "chilli-bulk-lot",
    product: "Chilli",
    image: chilliBulkLot,
    alt: "Wholesale heap of fresh green chillies prepared for sorting",
  },
  {
    id: "onion-graded-crate",
    product: "Onion",
    image: onionGradedCrate,
    alt: "Sorted red onions prepared for bagging in blue crate",
  },
  {
    id: "onion-sack-lot",
    product: "Onion",
    image: onionSackLot,
    alt: "Red mesh sacks packed with graded red onions",
  },
  {
    id: "onion-export-bag",
    product: "Onion",
    image: onionExportBag,
    alt: "Packed red onions inspected inside ventilated mesh bag",
  },
];
