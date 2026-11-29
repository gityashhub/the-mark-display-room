import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Motion";
import { PageHeader } from "@/components/site/PageHeader";
import { FinalCta } from "@/components/site/shared";
import { products } from "@/lib/products";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

const productsCatalogueSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "NOVASPARK Fresh Indian Produce Export Catalogue",
  url: `${SITE_URL}/products`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Fresh Indian ${p.name}`,
      description: p.overview,
      url: `${SITE_URL}/products/${p.slug}`,
    })),
  },
};

export const Route = createFileRoute("/products/")({
  head: () =>
    buildSeoHead({
      title:
        "Fresh Produce Catalogue — Raw Banana, Pomegranate, Onion & Chilli Exporter India | NOVASPARK",
      description:
        "Wholesale Indian exporter of unripe Raw Green Banana (Grand Nain), Bhagwa Pomegranate, Red Onion (Nashik & Gujarat), and Fresh Green Chilli for domestic and global markets.",
      path: "/products",
      keywords:
        "raw banana exporter India, green banana supplier wholesale, Bhagwa pomegranate exporter India, red onion wholesale supplier Nashik Mahuva Gujarat Mumbai, green chilli G4 exporter India, fresh agricultural produce catalogue NOVASPARK",
      ogTitle: "Our Fresh Produce Export Range | NOVASPARK AGRI EXIM LLP",
      ogDescription:
        "Sourced across India: Wholesale Raw Banana, Pomegranate, Red Onion, and Fresh Chilli for commercial buyers & global importers.",
      jsonLd: [
        productsCatalogueSchema,
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]),
      ],
    }),
  component: Products,
});

function Products() {
  return (
    <div className="animate-page-enter">
      <PageHeader
        crumb="Products"
        eyebrow="Product Catalogue"
        badge="Fresh Produce Supply"
        title="Our Fresh Produce"
        description="Explore NOVASPARK's range of fresh fruits and vegetables for wholesale and international trade."
      />

      {/* Sticky Quick-Jump Product Anchor Bar */}
      <div className="sticky top-16 z-30 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="container-page flex items-center justify-between gap-2 py-2.5 sm:py-3">
          <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <span className="mr-1 hidden shrink-0 text-xs font-bold uppercase tracking-wider text-muted-foreground sm:inline">
              Products:
            </span>
            {products.map((p, idx) => (
              <a
                key={p.name}
                href={`#${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-primary transition-all hover:border-gold hover:bg-gold-soft/80 sm:px-3.5"
              >
                <span className="text-[10px] text-gold-deep">0{idx + 1}</span>
                <span>{p.name}</span>
              </a>
            ))}
          </div>
          <Button asChild size="sm" variant="gold" className="hidden shrink-0 sm:inline-flex">
            <Link to="/contact" search={{ product: "Multiple Products" }}>
              <Sparkles className="size-3.5" /> Mixed Product Quote
            </Link>
          </Button>
        </div>
      </div>

      {/* Product Showcase Sections: Clean Photo, Name, Brief Description & Enquiry CTA */}
      <div className="container-page space-y-10 py-12 sm:space-y-14 sm:py-16 md:space-y-20 md:py-20">
        {products.map((p, i) => (
          <Reveal key={p.name}>
            <article
              id={p.name.toLowerCase().replace(/\s+/g, "-")}
              className="scroll-mt-32 grid items-center gap-6 rounded-2xl border border-border/80 bg-card p-5 shadow-soft transition-all duration-300 hover:border-gold/50 hover:shadow-lift sm:gap-8 sm:rounded-3xl sm:p-8 md:p-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Product Photo */}
              <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group block overflow-hidden rounded-2xl border border-border bg-muted"
                >
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>

              {/* Name & Brief Description */}
              <div className="lg:col-span-6">
                <p className="eyebrow">Product 0{i + 1}</p>
                <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
                  <Link
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    className="transition-colors hover:text-gold-deep"
                  >
                    {p.name}
                  </Link>
                </h2>
                <p className="mt-4 text-base font-semibold leading-relaxed text-foreground md:text-lg">
                  {p.short}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {p.overview}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg" className="btn-sheen">
                    <Link to="/contact" search={{ product: p.name }}>
                      Request a Quote <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/products/$slug" params={{ slug: p.slug }}>
                      Export Details
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <FinalCta />
    </div>
  );
}
