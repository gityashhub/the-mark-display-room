import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Eye,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Motion";
import { PageHeader } from "@/components/site/PageHeader";
import { FinalCta } from "@/components/site/shared";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";
import hero from "@/assets/hero-produce.jpg";
import onion from "@/assets/onion.jpg";

export const Route = createFileRoute("/about")({
  head: () =>
    buildSeoHead({
      title: "About NOVASPARK AGRI EXIM LLP — Fresh Produce Exporter in India",
      description:
        "Learn about NOVASPARK AGRI EXIM LLP, an APEDA-registered agricultural merchant exporter sourcing fresh fruits and vegetables across India for wholesale and global trade.",
      path: "/about",
      keywords:
        "NOVASPARK AGRI EXIM LLP, agricultural exporter India, fresh fruit vegetable merchant exporter Gujarat Maharashtra India, pan-India farm sourcing export company, wholesale produce trader",
      ogTitle: "About NOVASPARK AGRI EXIM LLP — Driven by Global Connections",
      ogDescription:
        "Indian agricultural export partner connecting farm-gate harvests across India with commercial buyers worldwide.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About NOVASPARK AGRI EXIM LLP",
          url: `${SITE_URL}/about`,
        },
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]),
      ],
    }),
  component: About,
});

const values = [
  {
    i: CheckCircle2,
    t: "Quality Consciousness",
    d: "Careful attention to grading, freshness, sizing, and visual presentation before every shipment.",
    tone: "bg-leaf-soft text-leaf",
  },
  {
    i: Eye,
    t: "Transparency",
    d: "Clear, honest discussions around seasonal availability, grades, packing, and trade terms.",
    tone: "bg-gold-soft text-gold-deep",
  },
  {
    i: Briefcase,
    t: "Professionalism",
    d: "Structured commercial documentation and responsive follow-through tailored to B2B importers.",
    tone: "bg-secondary text-primary",
  },
  {
    i: ShieldCheck,
    t: "Reliability",
    d: "Consistent coordination from initial specification review through packing and dispatch.",
    tone: "bg-leaf-soft text-leaf",
  },
  {
    i: Handshake,
    t: "Long-Term Relationships",
    d: "Focus on enduring repeat partnerships rather than one-off commercial transactions.",
    tone: "bg-gold-soft text-gold-deep",
  },
];

function About() {
  return (
    <div className="animate-page-enter">
      <PageHeader
        crumb="About Us"
        eyebrow="About NOVASPARK"
        badge="NOVASPARK AGRI EXIM LLP"
        title="Focused on Fresh Produce. Driven by Global Connections."
        description="Connecting commercial buyers, importers, and wholesalers worldwide with quality agricultural produce through disciplined coordination and trust."
      />

      {/* Company Overview */}
      <section className="container-page grid items-center gap-10 py-14 sm:py-18 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="slide-left">
          <div>
            <p className="eyebrow">Company Overview</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
              Your Dependable Partner in International Produce Trade
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              NOVASPARK AGRI EXIM LLP is a fresh-produce trading enterprise focused on bridging
              quality agricultural harvests with commercial demand across international markets.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every successful trade relationship rests on trust, responsiveness, and specification
              accuracy. We prioritize clear communication from day one so importers, distributors,
              and wholesale buyers can source with confidence.
            </p>
            {siteConfig.contact.address && (
              <div className="mt-6 rounded-2xl border border-border bg-surface p-4 text-xs">
                <p className="font-bold uppercase tracking-wider text-gold-deep">
                  Registered Office
                </p>
                <p className="mt-1 flex items-start gap-2 font-medium text-primary">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold-deep" />
                  <span>{siteConfig.contact.address}</span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-4">
                  {siteConfig.contact.phone && (
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="notranslate inline-flex items-center gap-1.5 font-bold text-primary hover:text-gold-deep"
                      translate="no"
                    >
                      <Phone className="size-3.5 text-leaf" /> {siteConfig.contact.phone}
                    </a>
                  )}
                  {siteConfig.contact.email && (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="notranslate inline-flex items-center gap-1.5 font-bold text-primary hover:text-gold-deep"
                      translate="no"
                    >
                      <Mail className="size-3.5 text-gold-deep" /> {siteConfig.contact.email}
                    </a>
                  )}
                </div>
              </div>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/products">
                  Explore Produce Range <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/certifications">View Our Certifications</Link>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal variant="slide-right">
          <div className="relative mb-6 sm:mb-8 lg:mb-0">
            <img
              src={hero}
              alt="Fresh produce selection"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl border border-border object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-3 right-3 rounded-2xl border border-gold/40 bg-primary px-4 py-3 text-primary-foreground shadow-lift sm:left-auto sm:right-5 sm:px-5 sm:py-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                Trade Identity
              </p>
              <p className="mt-0.5 text-xs font-extrabold sm:text-sm">
                Excellence in Export • Trust Across Borders
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-border/70 bg-surface">
        <div className="container-page grid gap-6 py-14 sm:py-20 md:grid-cols-2">
          <Reveal delay={0}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground shadow-lift sm:p-10">
              <div
                className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-gold/15 blur-2xl"
                aria-hidden
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">
                <Compass className="size-3.5" /> Our Vision
              </span>
              <p className="mt-6 text-xl font-bold leading-snug sm:text-2xl md:text-3xl">
                To build meaningful, enduring connections between agricultural produce suppliers and
                buyers across global markets.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:border-gold/50 hover:shadow-lift sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-leaf-soft px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-leaf">
                <Sparkles className="size-3.5" /> Our Mission
              </span>
              <p className="mt-6 text-xl font-bold leading-snug text-primary sm:text-2xl md:text-3xl">
                To make fresh-produce trading clearer and more dependable through disciplined
                coordination, transparent communication, and buyer-focused partnerships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-page py-14 sm:py-20 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Guiding Principles</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-3 text-muted-foreground">
              Five practical commitments that shape every conversation, quote, and shipment we
              coordinate.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {values.map(({ i: I, t, d, tone }, idx) => (
            <Reveal
              key={t}
              delay={idx * 70}
              className={idx === values.length - 1 ? "sm:col-span-2 md:col-span-1" : ""}
            >
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-lift">
                <span
                  className={`grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${tone}`}
                >
                  <I className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-base font-extrabold text-primary">{t}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Business Approach Split */}
      <section className="container-page pb-8">
        <div className="grid items-center gap-12 rounded-3xl border border-border bg-surface p-6 md:p-12 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <img
              src={onion}
              alt="Fresh onions in a jute basket"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
            />
          </Reveal>

          <Reveal variant="slide-right">
            <div>
              <p className="eyebrow">Our Business Approach</p>
              <h2 className="mt-3 text-3xl font-extrabold text-primary">
                Buyer Requirements Come First
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Every enquiry begins with careful listening — understanding your desired produce
                line, grade expectations, packaging style, volume, and destination port. From there,
                we align availability and coordinate every agreed milestone openly.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Direct alignment on sizing, colour, maturity stage, and grading expectations",
                  "Packaging adapted to retail shelf or wholesale bulk distribution",
                  "Responsive updates from quote review through shipment planning",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-semibold text-primary"
                  >
                    <Leaf className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="gold" className="mt-7">
                <Link to="/contact" search={{ product: undefined }}>
                  Start a Trade Discussion <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
