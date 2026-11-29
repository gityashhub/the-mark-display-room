import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Motion";
import { FinalCta } from "@/components/site/shared";
import { exportGuides } from "@/lib/guides";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/guides/")({
  head: () =>
    buildSeoHead({
      title: "Indian Agricultural Export Guides & Importer Resources | NOVASPARK",
      description:
        "Practical guides for fresh produce buyers and importers: Indian export documentation (APEDA, FSSAI, IEC), export packaging standards, and seasonal sourcing calendars.",
      path: "/guides",
      keywords:
        "Indian agricultural export guide, how to import fruits vegetables India, export packaging fresh produce, APEDA FSSAI IEC buyer guide",
      ogTitle: "Export Guides & Trade Resources | NOVASPARK AGRI EXIM LLP",
      ogDescription:
        "Step-by-step resources for importing Indian raw banana, pomegranate, red onion, and green chilli.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "NOVASPARK Agricultural Export Guides",
          url: `${SITE_URL}/guides`,
        },
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Export Guides", path: "/guides" },
        ]),
      ],
    }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <div className="animate-page-enter">
      <PageHeader
        crumb="Export Guides"
        eyebrow="Trade Resources"
        badge="For Importers & Buyers"
        title="Fresh Produce Export Guides"
        description="Practical guidance on Indian export compliance, packaging formats, logistics modes, and crop seasonality."
      />

      <section className="container-page py-12 sm:py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {exportGuides.map((guide, idx) => (
            <Reveal key={guide.slug} delay={idx * 80}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 font-bold text-primary">
                      <BookOpen className="size-3.5 text-gold-deep" /> {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
                      <Clock className="size-3.5" /> {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold leading-snug text-primary transition-colors group-hover:text-gold-deep">
                    <Link to="/guides/$slug" params={{ slug: guide.slug }}>
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border/70 pt-4">
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors group-hover:text-gold-deep"
                  >
                    Read Full Guide <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
