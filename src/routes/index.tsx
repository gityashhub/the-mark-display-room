import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileDown,
  Globe2,
  Handshake,
  Leaf,
  MessagesSquare,
  PackageCheck,
  Phone,
  Route as RouteIcon,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AnimatedCounter, Reveal } from "@/components/site/Motion";
import { ProductCard } from "@/components/site/ProductCard";
import { FinalCta, steps } from "@/components/site/shared";
import { siteConfig } from "@/config/site";
import { products } from "@/lib/products";
import { buildOrganizationSchema, buildSeoHead, buildWebSiteSchema } from "@/lib/seo";
import hero from "@/assets/hero-produce.jpg";
import logistics from "@/assets/logistics.jpg";
import pomegranate from "@/assets/pomegranate.jpg";

const faqs = [
  {
    q: "What order volumes and quantities can buyers enquire for?",
    a: "We work with commercial importers, wholesalers, and distributors across India and overseas for air cargo pallets and full container loads (FCL). Share your target volume and unit on our enquiry form and we will align sourcing options.",
  },
  {
    q: "Can packaging, weights, and labelling be customized?",
    a: "Yes. Carton types, ventilated liners, mesh or jute bags, weight denominations, and buyer labelling preferences are discussed and finalized to suit your destination market.",
  },
  {
    q: "How are produce grades, sizing, and quality expectations verified?",
    a: "Before any order moves forward, we align clearly on variety, grade, size/count calibration, harvest maturity or curing state, and handling conditions so expectations remain transparent.",
  },
  {
    q: "Which shipping modes and Indian export ports do you coordinate?",
    a: "Depending on crop shelf life, volume, and destination urgency, we source from premier agricultural regions across India and coordinate reefer sea freight, ventilated dry containers, or temperature-controlled air cargo via major ports including Mundra and Nhava Sheva (Mumbai).",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export const Route = createFileRoute("/")({
  head: () =>
    buildSeoHead({
      title: "NOVASPARK AGRI EXIM LLP — Indian Fresh Produce Exporter & Wholesale Supplier",
      description:
        "APEDA-registered and FSSAI-licensed Indian exporter of fresh raw green banana, Bhagwa pomegranate, red onion, and green chilli. Pan-India sourcing & worldwide wholesale supply.",
      path: "/",
      keywords:
        "fresh produce exporter India, raw banana exporter India, green banana supplier India, red onion exporter India, pomegranate exporter India, green chilli exporter India, APEDA registered exporter Gujarat Mumbai Delhi Chennai Bengaluru Ahmedabad, NOVASPARK AGRI EXIM LLP, wholesale fruits vegetables supplier India",
      ogTitle: "NOVASPARK AGRI EXIM LLP — Reliable Global Supply of Fresh Indian Produce",
      ogDescription:
        "Wholesale export & pan-India supply of Raw Banana, Pomegranate, Onion, and Chilli backed by APEDA, FSSAI, DGFT IEC & DPIIT credentials.",
      jsonLd: [buildOrganizationSchema(), buildWebSiteSchema(), faqSchema],
    }),
  component: Home,
});

const why = [
  {
    icon: Search,
    n: "01",
    t: "Product-Focused Sourcing",
    d: "We begin with your exact product expectations, cultivar preferences, and destination standards.",
  },
  {
    icon: Users,
    n: "02",
    t: "Buyer-Oriented Approach",
    d: "Quality grades, sizing calibration, packaging styles, and quantities are tailored to your market.",
  },
  {
    icon: MessagesSquare,
    n: "03",
    t: "Transparent Communication",
    d: "Clear, timely updates and straightforward commercial discussions at every milestone.",
  },
  {
    icon: RouteIcon,
    n: "04",
    t: "End-to-End Coordination",
    d: "From sorting and export packing to container dispatch, every agreed requirement is aligned.",
  },
];

function Home() {
  return (
    <div className="animate-page-enter">
      {/* Executive Corporate Export Hero */}
      <section className="border-b border-border bg-[#FAF9F6] lg:flex lg:min-h-[calc(100svh-9.75rem)] lg:items-center">
        <div className="container-page grid items-center gap-8 py-8 sm:py-10 md:py-12 lg:grid-cols-12 lg:gap-12 lg:py-10">
          {/* Left Business Copy & Credentials */}
          <div className="fade-up lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-gold-deep" aria-hidden />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary/80">
                NOVASPARK AGRI EXIM LLP · INDIA
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-primary sm:text-4xl lg:text-[2.85rem] xl:text-[3.25rem]">
              Reliable Global Supply of Fresh Indian Produce.
            </h1>

            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-foreground/85 lg:text-[1.06rem]">
              We export wholesale{" "}
              <span className="font-semibold text-primary">
                Raw Banana, Pomegranate, Onion, and Chilli
              </span>{" "}
              sourced across India&apos;s prime agricultural belts for domestic wholesalers and
              global importers—backed by verified statutory trade compliance.
            </p>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-11 w-full rounded-lg bg-primary px-6 font-bold shadow-sm hover:bg-primary/92 sm:w-auto"
              >
                <Link to="/contact" search={{ product: undefined }}>
                  Request Export Quote <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 w-full rounded-lg border-primary/25 bg-white px-5 font-bold text-primary hover:border-primary/50 hover:bg-surface sm:w-auto"
              >
                <Link to="/products">View Catalogue</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 w-full rounded-lg border-gold/60 bg-gold-soft/75 px-5 font-bold text-primary hover:border-gold hover:bg-gold-soft sm:w-auto"
              >
                <a href={siteConfig.brochureUrl} target="_blank" rel="noopener noreferrer">
                  <FileDown className="size-4 text-gold-deep" /> Company Brochure
                </a>
              </Button>
              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="notranslate inline-flex h-10 items-center justify-center gap-2 px-2 text-sm font-bold text-primary transition-colors hover:text-gold-deep sm:h-11 sm:justify-start"
                  translate="no"
                >
                  <Phone className="size-4 text-gold-deep" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              )}
            </div>

            {/* Grounded Corporate Credential Strip */}
            <div className="mt-7 grid grid-cols-1 divide-y divide-primary/15 border-t border-primary/15 pt-5 sm:grid-cols-3 sm:gap-4 sm:divide-x sm:divide-y-0">
              <div className="pb-3 sm:pb-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-deep">
                  APEDA Registered
                </p>
                <p className="mt-1 text-[15px] font-extrabold text-primary">Merchant Exporter</p>
                <p className="mt-0.5 text-xs font-semibold text-foreground">
                  Fruits &amp; Vegetables
                </p>
              </div>
              <div className="py-3 sm:py-0 sm:pl-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-deep">
                  FSSAI Central
                </p>
                <p
                  className="notranslate mt-1 text-[15px] font-extrabold text-primary"
                  translate="no"
                >
                  Lic. 10726997001138
                </p>
                <p className="mt-0.5 text-xs font-semibold text-foreground">
                  Export &amp; Wholesale
                </p>
              </div>
              <div className="pt-3 sm:pt-0 sm:pl-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-deep">
                  DGFT IEC Code
                </p>
                <p
                  className="notranslate mt-1 text-[15px] font-extrabold text-primary"
                  translate="no"
                >
                  ABAFN3333N
                </p>
                <p className="mt-0.5 text-xs font-semibold text-foreground">Ministry of Commerce</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual & Trade Fact Bar */}
          <div className="fade-up lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-soft">
              <div className="overflow-hidden rounded-xl bg-muted">
                <img
                  src={hero}
                  alt="Fresh Indian raw green bananas, red pomegranates, onions and green chillies for wholesale export"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] max-h-[360px] w-full object-cover transition-transform duration-700 hover:scale-[1.02] xl:max-h-[395px]"
                />
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2.5 divide-y divide-primary-foreground/15 rounded-xl bg-primary px-4 py-3 text-primary-foreground sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-y-0">
                <div className="pb-2 sm:pb-0 sm:pr-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                    Core Produce
                  </p>
                  <p className="mt-0.5 text-xs font-bold leading-snug">
                    Raw Banana · Pomegranate · Onion · Chilli
                  </p>
                </div>
                <div className="pt-2 sm:px-3 sm:pt-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                    Sourcing Reach
                  </p>
                  <p className="mt-0.5 text-xs font-bold leading-snug">Pan-India Origin Belts</p>
                </div>
                <div className="pt-2 sm:pl-3 sm:pt-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                    Trade Channels
                  </p>
                  <p className="mt-0.5 text-xs font-bold leading-snug">
                    Sea Reefer &amp; Air Freight
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Static Institutional Accreditation Bar */}
      <div className="border-b border-primary/20 bg-primary text-primary-foreground">
        <div className="container-page grid grid-cols-1 gap-2.5 py-3.5 text-xs font-semibold sm:grid-cols-2 sm:gap-3 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6 lg:gap-y-2 lg:py-3">
          <Link
            to="/certifications"
            hash="apeda"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <BadgeCheck className="size-4 text-gold" />
            <span>
              APEDA RCMC:{" "}
              <span className="notranslate font-bold" translate="no">
                RCMC/APEDA/34344/2026-2027
              </span>
            </span>
          </Link>
          <Link
            to="/certifications"
            hash="fssai"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <ShieldCheck className="size-4 text-emerald-400" />
            <span>
              FSSAI Central:{" "}
              <span className="notranslate font-bold" translate="no">
                10726997001138
              </span>
            </span>
          </Link>
          <Link
            to="/certifications"
            hash="iec"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <Globe2 className="size-4 text-sky-300" />
            <span>
              DGFT IEC:{" "}
              <span className="notranslate font-bold" translate="no">
                ABAFN3333N
              </span>
            </span>
          </Link>
          <Link
            to="/certifications"
            hash="dpiit"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <BadgeCheck className="size-4 text-amber-300" />
            <span>
              DPIIT Startup India:{" "}
              <span className="notranslate font-bold" translate="no">
                DIPP280591
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Our Fresh Produce Section */}
      <section className="container-page py-14 sm:py-20 md:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Our Export Range</p>
              <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">
                Fresh Produce Crafted for Global Demand
              </h2>
              <p className="mt-4 text-base text-muted-foreground md:text-lg">
                Explore our core agricultural produce lines curated for wholesalers, supermarkets,
                and commercial importers worldwide.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="w-fit shrink-0 border-primary/25 font-bold text-primary hover:border-gold"
            >
              <Link to="/products">
                Explore All Products <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, idx) => (
            <Reveal key={p.name} delay={idx * 90}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>

        {/* Multi-product conversion prompt */}
        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-gold-soft/55 px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-gold">
                <PackageCheck className="size-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-primary">
                  Sourcing multiple produce lines in one shipment?
                </p>
                <p className="text-xs text-muted-foreground">
                  Discuss consolidated or multi-product commercial enquiries with our trade team.
                </p>
              </div>
            </div>
            <Button asChild size="sm" variant="default" className="shrink-0">
              <Link to="/contact" search={{ product: "Multiple Products" }}>
                Enquire Multiple Products <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Verified Export Credentials Trust Bar */}
      <section className="border-y border-border/70 bg-surface">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Official Accreditations</p>
                <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-4xl">
                  Government Registered &amp; Export Certified
                </h2>
              </div>
              <Link
                to="/certifications"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-gold-deep"
              >
                Inspect All Certificates <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                badge: "APEDA RCMC",
                code: "RCMC/APEDA/34344/2026-2027",
                desc: "Registered Merchant Exporter for Fruits & Vegetables under APEDA, Govt. of India.",
                href: "/certifications#apeda",
              },
              {
                badge: "FSSAI Central License",
                code: "10726997001138",
                desc: "Central Food Safety Authority License covering Export & Wholesale Agricultural Trade.",
                href: "/certifications#fssai",
              },
              {
                badge: "DGFT Importer-Exporter Code",
                code: "ABAFN3333N",
                desc: "Issued by the Directorate General of Foreign Trade, Ministry of Commerce & Industry.",
                href: "/certifications#iec",
              },
              {
                badge: "DPIIT Startup India",
                code: "DIPP280591",
                desc: "Recognized startup under Startup India initiative by DPIIT, Ministry of Commerce & Industry.",
                href: "/certifications#dpiit",
              },
            ].map((cred, idx) => (
              <Reveal key={cred.badge} delay={idx * 80}>
                <Link
                  to="/certifications"
                  hash={cred.href.split("#")[1]!}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lift"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft px-3 py-1 text-xs font-bold text-leaf">
                        <BadgeCheck className="size-3.5" /> {cred.badge}
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-deep" />
                    </div>
                    <p
                      className="notranslate mt-4 text-base font-extrabold text-primary"
                      translate="no"
                    >
                      {cred.code}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {cred.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                to: 4,
                padZero: true,
                suffix: "",
                label: "Core Export Lines",
                sub: "Raw Banana, Pomegranate, Onion & Chilli",
                accent: "text-gold-deep",
              },
              {
                to: 100,
                padZero: false,
                suffix: "%",
                label: "Spec-Driven Matching",
                sub: "Grade, sizing & packing tailored to buyers",
                accent: "text-leaf",
              },
              {
                to: 24,
                padZero: false,
                suffix: "h",
                label: "Prompt Trade Desk",
                sub: "Clear commercial response & discussion",
                accent: "text-ocean",
              },
              {
                to: 365,
                padZero: false,
                suffix: "",
                label: "Days Sourcing Focus",
                sub: "Coordinated across seasonal harvest cycles",
                accent: "text-primary",
              },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 80}>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                  <p
                    className={`font-display text-4xl font-extrabold tracking-tight md:text-5xl ${stat.accent}`}
                  >
                    <AnimatedCounter to={stat.to} padZero={stat.padZero} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-base font-bold text-primary">{stat.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About NOVASPARK Split Section */}
      <section className="bg-secondary/35">
        <div className="container-page grid items-center gap-12 py-14 sm:py-20 md:py-24 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <div className="relative mb-6 sm:mb-8 lg:mb-0">
              <img
                src={pomegranate}
                alt="Fresh Indian Bhagwa pomegranates sorted for wholesale export"
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full rounded-3xl border border-border object-cover shadow-lift"
              />
              <div className="absolute -bottom-5 left-3 right-3 rounded-2xl border border-border bg-background/95 p-3.5 shadow-lift backdrop-blur-md sm:left-6 sm:right-auto sm:max-w-xs sm:p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-soft text-gold-deep">
                    <Handshake className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-primary">
                      Buyer-First Trade Philosophy
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Built on clear dialogue &amp; consistent follow-through
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right">
            <div>
              <p className="eyebrow">About NOVASPARK</p>
              <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
                Building Lasting Connections Through Fresh Produce
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                At NOVASPARK AGRI EXIM LLP, we focus on fresh-produce trading and cultivating
                dependable commercial partnerships. Every discussion begins with clarity on buyer
                specifications, packing needs, and transparent coordination.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    i: Leaf,
                    t: "Uncompromising Quality Focus",
                    d: "We prioritize produce freshness, grading uniformity, and buyer specifications throughout sourcing.",
                    bg: "bg-leaf-soft text-leaf",
                  },
                  {
                    i: Handshake,
                    t: "Reliable Trade Relationships",
                    d: "We value honest communication, mutual trust, and long-term continuity with commercial partners.",
                    bg: "bg-gold-soft text-gold-deep",
                  },
                  {
                    i: Globe2,
                    t: "Global Market Orientation",
                    d: "We connect quality agricultural crops with commercial importers across global trading corridors.",
                    bg: "bg-secondary text-primary",
                  },
                ].map(({ i: I, t, d, bg }) => (
                  <div
                    key={t}
                    className="flex gap-4 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:border-border hover:bg-background/80"
                  >
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl shadow-xs ${bg}`}
                    >
                      <I className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-primary">{t}</h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="mt-8">
                <Link to="/about">
                  Discover NOVASPARK <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="container-page py-14 sm:py-20 md:py-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Partner With NOVASPARK</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">
              Trade Confidence Built Into Every Step
            </h2>
            <p className="mt-4 text-muted-foreground">
              International buyers rely on clarity, consistency, and communication. Here is how we
              bring peace of mind to produce procurement.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ icon: I, n, t, d }, idx) => (
            <Reveal key={t} delay={idx * 90}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-lift">
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-gold to-leaf transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gold-soft text-primary transition-colors group-hover:bg-primary group-hover:text-gold">
                    <I className="size-6" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-muted-foreground/60">
                    {n}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-extrabold text-primary">{t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How It Works Process Timeline */}
      <section className="border-y border-border/70 bg-surface">
        <div className="container-page py-14 sm:py-20 md:py-24">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">How It Works</p>
                <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">
                  From Product Enquiry to Global Trade
                </h2>
              </div>
              <Link
                to="/certifications"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-gold-deep"
              >
                View Official Certifications <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div
              className="pointer-events-none absolute left-10 right-10 top-6 hidden h-0.5 bg-gradient-to-r from-primary/20 via-gold/50 to-leaf/40 md:block"
              aria-hidden
            />
            {steps.map((s, idx) => (
              <Reveal key={s.n} delay={idx * 100}>
                <li className="group relative rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift">
                  <span className="relative grid size-12 place-items-center rounded-2xl bg-primary text-sm font-extrabold text-gold shadow-soft transition-transform duration-300 group-hover:scale-105">
                    {s.n}
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-primary">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Buyer Confidence & Trade FAQs */}
      <section className="container-page py-14 sm:py-20 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <p className="eyebrow">Buyer Clarity</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
              Clear Answers Before You Request a Quote
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We believe confident commercial trade starts with transparency. Review how we align
              product specs, packing, and shipping with your team.
            </p>
            <div className="mt-7 space-y-3">
              {[
                "Honest product & availability discussions",
                "Export packaging tailored to destination shelf life",
                "Seamless coordination from enquiry to dispatch",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-semibold text-primary"
                >
                  <CheckCircle2 className="size-4.5 shrink-0 text-leaf" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="rounded-3xl border border-border bg-card px-6 py-2 shadow-soft"
            >
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-border/70 last:border-b-0"
                >
                  <AccordionTrigger className="py-5 text-base font-bold text-primary hover:no-underline hover:text-gold-deep">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Global Logistics Banner */}
      <section className="relative overflow-hidden">
        <img
          src={logistics}
          alt="Export container vessel handling Indian agricultural cargo at sea port"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/35" />
        <div className="container-page relative py-16 sm:py-24 md:py-28">
          <Reveal>
            <div className="max-w-2xl text-primary-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur-sm">
                <Globe2 className="size-3.5" /> Pan-India Sourcing · Global Reach
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
                Connecting Indian Fresh Produce With Global Markets
              </h2>
              <p className="mt-5 text-base leading-relaxed text-primary-foreground/85 md:text-lg">
                NOVASPARK sources across Gujarat, Maharashtra, and India&apos;s prime agricultural
                belts—partnering with domestic wholesalers, importers, retail chains, and food
                distributors worldwide via sea reefer and air freight corridors including Mundra and
                Nhava Sheva.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold">
                {[
                  "Reefer Sea Containers",
                  "Air Cargo Dispatch",
                  "Custom Export Packing",
                  "Commercial Incoterms",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="gold" className="btn-sheen">
                  <Link to="/contact" search={{ product: undefined }}>
                    Explore Business Opportunities <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
