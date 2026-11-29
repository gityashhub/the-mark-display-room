import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FinalCta } from "@/components/site/shared";
import { exportGuides, getGuideBySlug, type ExportGuide } from "@/lib/guides";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }): { guide: ExportGuide } => {
    const guide = getGuideBySlug(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    const g = loaderData?.guide;
    if (!g) {
      return buildSeoHead({
        title: "Export Guides | NOVASPARK AGRI EXIM LLP",
        description: "Indian agricultural export guides by NOVASPARK.",
        path: "/guides",
        keywords: "Indian fresh produce export guide",
      });
    }

    return buildSeoHead({
      title: g.seoTitle,
      description: g.description,
      path: `/guides/${g.slug}`,
      keywords: g.seoKeywords,
      ogType: "article",
      ogTitle: g.title,
      ogDescription: g.description,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: g.publishedAt,
          dateModified: g.publishedAt,
          mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
          author: {
            "@type": "Organization",
            name: "NOVASPARK AGRI EXIM LLP",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "NOVASPARK AGRI EXIM LLP",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}/favicon.png`,
            },
          },
        },
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Export Guides", path: "/guides" },
          { name: g.shortTitle, path: `/guides/${g.slug}` },
        ]),
      ],
    });
  },
  component: GuideDetailPage,
});

function GuideDetailPage() {
  const { slug } = Route.useParams();
  const guide = getGuideBySlug(slug);
  if (!guide) return null;

  const otherGuides = exportGuides.filter((g) => g.slug !== guide.slug);

  return (
    <div className="animate-page-enter">
      <section className="border-b border-border bg-hero-mesh">
        <div className="container-page py-10 sm:py-14">
          <nav
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5 text-gold-deep" />
            <Link to="/guides" className="transition-colors hover:text-primary">
              Export Guides
            </Link>
            <ChevronRight className="size-3.5 text-gold-deep" />
            <span className="text-primary">{guide.shortTitle}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Clock className="size-3.5" /> {guide.readTime}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.15] text-primary sm:text-4xl lg:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {guide.intro}
          </p>
        </div>
      </section>

      <article className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {guide.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
              >
                <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {section.body}
                </p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm font-medium text-primary"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/40 bg-gold-soft/50 p-6">
              <div>
                <p className="text-base font-extrabold text-primary">
                  Ready to discuss a fresh produce requirement?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share product specifications and destination port with NOVASPARK AGRI EXIM LLP.
                </p>
              </div>
              <Button asChild size="lg" className="btn-sheen">
                <Link to="/contact" search={{ product: undefined }}>
                  Request Quote <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="eyebrow">Related Resources</p>
              <h2 className="mt-2 text-lg font-extrabold text-primary">More Export Guides</h2>
              <div className="mt-4 space-y-3">
                {otherGuides.map((g) => (
                  <Link
                    key={g.slug}
                    to="/guides/$slug"
                    params={{ slug: g.slug }}
                    className="block rounded-xl border border-border bg-card p-4 transition-all hover:border-gold"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                      {g.category}
                    </p>
                    <p className="mt-1 text-sm font-bold text-primary">{g.shortTitle}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-5 border-t border-border pt-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-gold-deep"
                >
                  Browse Produce Catalogue <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <FinalCta />
    </div>
  );
}
