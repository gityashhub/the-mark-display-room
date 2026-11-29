import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductsGallery } from "@/components/site/ProductsGallery";
import { FinalCta } from "@/components/site/shared";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    buildSeoHead({
      title: "Products Gallery — Harvest, Grading & Export Packing Photos | NOVASPARK",
      description:
        "Inspect authentic harvest yards, sorting tables, mesh bags, and export carton packing photos for Indian Raw Banana, Pomegranate, Red Onion, and Fresh Chilli.",
      path: "/gallery",
      keywords:
        "fresh produce export gallery India, raw banana carton packing photos, red onion mesh bag export India, pomegranate grading packhouse, green chilli wholesale yard photos",
      ogTitle: "Products Gallery | NOVASPARK AGRI EXIM LLP",
      ogDescription:
        "Real Indian field, grading floor, and export packhouse photographs across raw green bananas, pomegranates, onions, and chillies.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "NOVASPARK Fresh Produce Export Gallery",
          url: `${SITE_URL}/gallery`,
        },
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products Gallery", path: "/gallery" },
        ]),
      ],
    }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="animate-page-enter">
      <PageHeader
        crumb="Products Gallery"
        eyebrow="Trade Visuals"
        badge="Field & Packhouse Photos"
        title="Products Gallery"
        description="Explore genuine harvest lots, grading floors, and export packing across our fresh produce lines."
      />

      <ProductsGallery />

      <FinalCta />
    </div>
  );
}
