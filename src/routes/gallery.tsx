import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductsGallery } from "@/components/site/ProductsGallery";
import { FinalCta } from "@/components/site/shared";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Products Gallery — NOVASPARK AGRI EXIM LLP" },
      {
        name: "description",
        content:
          "Browse real field, grading, and packhouse photographs across raw green bananas, pomegranates, onions, and chillies.",
      },
      { property: "og:title", content: "Products Gallery | NOVASPARK" },
      {
        property: "og:description",
        content: "Real wholesale produce sorting, grading, and export packing visuals.",
      },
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
