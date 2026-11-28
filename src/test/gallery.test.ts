import { describe, expect, it } from "vitest";
import { GALLERY_FILTERS, GALLERY_PRODUCTS, galleryItems } from "@/lib/gallery";

describe("Products gallery dataset", () => {
  it("contains unique IDs and non-empty metadata for all 19 photos", () => {
    const ids = galleryItems.map((item) => item.id);
    expect(galleryItems).toHaveLength(19);
    expect(new Set(ids).size).toBe(ids.length);

    for (const item of galleryItems) {
      expect(GALLERY_PRODUCTS).toContain(item.product);
      expect(item.alt.trim().length).toBeGreaterThan(10);
      expect(item.image.length).toBeGreaterThan(0);
    }
  });

  it("includes photos across all four export produce categories", () => {
    expect(GALLERY_FILTERS).toEqual(["All", "Raw Banana", "Pomegranate", "Onion", "Chilli"]);
    for (const product of GALLERY_PRODUCTS) {
      expect(galleryItems.some((item) => item.product === product)).toBe(true);
    }
  });
});
