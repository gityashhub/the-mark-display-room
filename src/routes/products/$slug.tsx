import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Motion";
import { FinalCta } from "@/components/site/shared";
import { getWhatsAppUrl } from "@/config/site";
import { galleryItems } from "@/lib/gallery";
import { getProductBySlug, products, type Product } from "@/lib/products";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }): { product: Product } => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) {
      return buildSeoHead({
        title: "Product Not Found | NOVASPARK AGRI EXIM LLP",
        description: "Explore NOVASPARK AGRI EXIM LLP's Indian fresh produce catalogue.",
        path: "/products",
        keywords: "NOVASPARK AGRI EXIM LLP, fresh produce India",
      });
    }

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return buildSeoHead({
      title: p.seoTitle,
      description: p.seoDescription,
      path: `/products/${p.slug}`,
      keywords: p.seoKeywords,
      ogTitle: p.headline,
      ogDescription: p.short,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: p.headline,
          description: p.seoDescription,
          url: `${SITE_URL}/products/${p.slug}`,
          about: {
            "@type": "Thing",
            name: `Indian ${p.name}`,
          },
        },
        faqSchema,
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: p.name, path: `/products/${p.slug}` },
        ]),
      ],
    });
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  if (!product) return null;

  const waUrl = getWhatsAppUrl(
    `Hello NOVASPARK AGRI EXIM LLP, I would like to enquire about exporting Indian ${product.name}.`,
  );
  const relatedPhotos = galleryItems.filter((g) => g.product === product.name).slice(0, 4);
  const otherProducts = products.filter((p) => p.slug !== product.slug);

  return (
    <div className="animate-page-enter">
      {/* Header / Hero Band */}
      <section className="relative overflow-hidden border-b border-border bg-hero-mesh">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          aria-hidden
        />
        <div className="container-page relative py-10 sm:py-14 md:py-16">
          <nav
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3.5 text-gold-deep" />
            <Link to="/products" className="transition-colors hover:text-primary">
              Products
            </Link>
            <ChevronRight className="size-3.5 text-gold-deep" />
            <span className="text-primary">{product.name}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  Indian Export Line
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-leaf/30 bg-leaf-soft px-3 py-1 text-xs font-semibold text-leaf">
                  <ShieldCheck className="size-3.5" /> APEDA &amp; FSSAI Compliant
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] text-primary sm:text-4xl lg:text-5xl">
                {product.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                {product.tradeIntro}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button asChild size="lg" className="btn-sheen w-full sm:w-auto">
                  <Link to="/contact" search={{ product: product.name }}>
                    Request {product.name} Quote <ArrowRight className="size-4" />
                  </Link>
                </Button>
                {waUrl && (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-[#25D366]/40 bg-white font-bold text-primary hover:border-[#25D366] hover:bg-[#25D366]/10 sm:w-auto"
                  >
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-4 text-[#25D366]" /> WhatsApp Trade Desk
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-lift">
                <img
                  src={product.image}
                  alt={product.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trade Details Grid */}
      <section className="container-page py-12 sm:py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-10 place-items-center rounded-xl bg-gold-soft text-gold-deep">
                <MapPin className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-primary">Pan-India Sourcing Belts</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {product.sourcingRegions.map((region) => (
                  <li key={region} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <span>{region}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-10 place-items-center rounded-xl bg-leaf-soft text-leaf">
                <CheckCircle2 className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-primary">Varieties &amp; Grading</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {product.varietiesAndGrades.map((grade) => (
                  <li key={grade} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <span>{grade}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                <PackageCheck className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-primary">Packaging &amp; Dispatch</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {product.packingAndLogistics.map((pack) => (
                  <li key={pack} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <span>{pack}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Availability Strip */}
        <Reveal delay={100}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/35 bg-gold-soft/50 px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-gold">
                <Calendar className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                  Seasonal Supply Window
                </p>
                <p className="text-sm font-bold text-primary">{product.seasonality}</p>
              </div>
            </div>
            <Link
              to="/guides/$slug"
              params={{ slug: "indian-harvest-calendar-raw-banana-onion-pomegranate-chilli" }}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary hover:text-gold-deep"
            >
              View India Harvest Guide <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Related Gallery Photos */}
      {relatedPhotos.length > 0 && (
        <section className="border-y border-border/70 bg-surface">
          <div className="container-page py-12 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Real Yard &amp; Packhouse Visuals</p>
                <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">
                  {product.name} Export Handling Photos
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-gold-deep"
              >
                Open Full Gallery <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {relatedPhotos.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product FAQs & Cross Links */}
      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Buyer Questions</p>
            <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">
              {product.name} Export FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {product.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-border bg-card p-5 shadow-xs">
                  <h3 className="text-base font-bold text-primary">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">Other Export Produce</p>
            <h2 className="mt-2 text-2xl font-extrabold text-primary">Explore More Lines</h2>
            <div className="mt-6 space-y-3">
              {otherProducts.map((other) => (
                <Link
                  key={other.slug}
                  to="/products/$slug"
                  params={{ slug: other.slug }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5 transition-all hover:border-gold hover:bg-gold-soft/35"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={other.image}
                      alt={other.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-12 shrink-0 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-extrabold text-primary">{other.name}</p>
                      <p className="text-xs text-muted-foreground">View export specifications</p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-gold-deep" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
