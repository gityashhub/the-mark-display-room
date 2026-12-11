import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { exportGuides } from "@/lib/guides";
import { products } from "@/lib/products";
import { buildOrganizationSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

describe("SEO configuration and public files", () => {
  it("generates canonical URL, hreflang, Open Graph, Twitter, and JSON-LD tags", () => {
    const org = buildOrganizationSchema();
    const head = buildSeoHead({
      title: "Test Page | NOVASPARK",
      description: "Fresh Indian agricultural export.",
      path: "/products/red-onion",
      keywords: "raw banana exporter India, red onion wholesale",
      jsonLd: org,
    });

    expect(head.links).toEqual([
      { rel: "canonical", href: `${SITE_URL}/products/red-onion` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/products/red-onion` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/products/red-onion` },
    ]);
    expect(
      head.meta.some(
        (m) =>
          "property" in m &&
          m.property === "og:image" &&
          String(m.content).includes("novasparkagriexim.com/og-cover.jpg"),
      ),
    ).toBe(true);
    expect(
      head.meta.some(
        (m) => "property" in m && m.property === "og:locale:alternate" && m.content === "en_US",
      ),
    ).toBe(true);

    const orgText = JSON.stringify(org);
    expect(orgText).toContain("RCMC/APEDA/34344/2026-2027");
    expect(orgText).toContain("10726997001138");
    expect(orgText).toContain("ABAFN3333N");
    expect(orgText).toContain("DIPP280591");
    expect(orgText).not.toContain("EducationalOccupationalCredential");
  });

  it("includes all core, product detail, and guide URLs in sitemap.xml and robots.txt", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
    const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");

    const expectedPaths = [
      "/",
      "/products",
      ...products.map((p) => `/products/${p.slug}`),
      "/certifications",
      "/gallery",
      "/guides",
      ...exportGuides.map((g) => `/guides/${g.slug}`),
      "/about",
      "/contact",
    ];

    for (const routePath of expectedPaths) {
      const expected = routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
      expect(sitemap).toContain(`<loc>${expected}</loc>`);
    }
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(fs.existsSync(path.join(publicDir, "novaspark-brochure.pdf"))).toBe(true);
  });
});
