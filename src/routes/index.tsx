import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Handshake, Globe2, Search, Users, MessagesSquare, Route as RouteIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/products";
import hero from "@/assets/hero-produce.jpg";
import logistics from "@/assets/logistics.jpg";
import pomegranate from "@/assets/pomegranate.jpg";
import { FinalCta, steps } from "@/components/site/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOVASPARK — Fresh Produce Trading for Global Markets" },
      { name: "description", content: "NOVASPARK connects fresh bananas, pomegranates, onions and chillies with importers, wholesalers and distributors worldwide." },
      { property: "og:title", content: "NOVASPARK — Connecting Freshness With Markets Around The World" },
      { property: "og:description", content: "Your partner in fresh produce trading for international buyers." },
    ],
  }),
  component: Home,
});

const why = [
  { icon: Search, t: "Product-Focused Sourcing", d: "We focus on understanding product requirements and sourcing expectations." },
  { icon: Users, t: "Buyer-Oriented Approach", d: "We understand the importance of quality specifications, packaging and quantities." },
  { icon: MessagesSquare, t: "Professional Communication", d: "We value clear communication and transparent business discussions." },
  { icon: RouteIcon, t: "Trade Coordination", d: "We focus on coordinating agreed requirements throughout the trading process." },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-surface">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
          <div className="fade-up">
            <p className="eyebrow">NOVASPARK | Fresh Produce Trading</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-primary md:text-6xl">
              Connecting Freshness With Markets Around The World.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Your partner in fresh produce trading. We connect quality agricultural products with businesses and markets across the globe through professional sourcing and trading relationships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/products">Explore Our Products <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/contact" search={{ product: undefined }}>Start a Business Enquiry</Link></Button>
            </div>
            <p className="mt-8 text-sm font-semibold tracking-wide text-leaf">Banana · Pomegranate · Onion · Chilli</p>
          </div>
          <div className="fade-up overflow-hidden rounded-3xl shadow-lift">
            <img src={hero} alt="Fresh bananas, pomegranates, onions and chillies" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-page py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Our Range</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">Our Fresh Produce</h2>
          <p className="mt-4 text-muted-foreground">Explore our selection of fresh fruits and vegetables for wholesale and international trading requirements.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.name} p={p} />)}
        </div>
      </section>

      {/* About */}
      <section className="bg-secondary/60">
        <div className="container-page grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
          <img src={pomegranate} alt="Fresh pomegranates" loading="lazy" className="aspect-[5/4] w-full rounded-3xl object-cover shadow-soft" />
          <div>
            <p className="eyebrow">About NOVASPARK</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">Building Connections Through Fresh Produce</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              At NOVASPARK, we focus on fresh-produce trading and building strong business relationships. Our goal is to connect agricultural products with buyers and markets through professional coordination and transparent communication.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { i: Leaf, t: "Quality Focus", d: "We prioritize product quality and buyer specifications throughout the trading process." },
                { i: Handshake, t: "Reliable Relationships", d: "We value transparent communication and long-term relationships with business partners." },
                { i: Globe2, t: "Global Trade Orientation", d: "We aim to connect fresh agricultural produce with commercial buyers across international markets." },
              ].map(({ i: I, t, d }) => (
                <div key={t} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background text-primary shadow-soft"><I className="size-5" /></span>
                  <div><h3 className="font-bold text-primary">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>
                </div>
              ))}
            </div>
            <Button asChild className="mt-8"><Link to="/about">Discover NOVASPARK <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="container-page py-20 md:py-28">
        <h2 className="text-center text-3xl font-extrabold text-primary md:text-5xl">Why Build a Partnership With Us?</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-leaf hover:shadow-soft">
              <I className="size-7 text-leaf" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-bold text-primary">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow">How It Works</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">From Product Enquiry to Global Trade</h2>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block" aria-hidden />
            {steps.map((s) => (
              <li key={s.n} className="relative">
                <span className="relative grid size-12 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{s.n}</span>
                <h3 className="mt-5 text-lg font-bold text-primary">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Global */}
      <section className="relative overflow-hidden">
        <img src={logistics} alt="Container ship at port" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/20" />
        <div className="container-page relative py-24 md:py-32">
          <div className="max-w-xl text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-80">Global Trade</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Connecting Fresh Produce With Global Markets</h2>
            <p className="mt-5 text-lg opacity-90">NOVASPARK aims to establish strong relationships with importers, wholesalers, distributors and commercial buyers around the world.</p>
            <Button asChild size="lg" variant="secondary" className="mt-8"><Link to="/contact" search={{ product: undefined }}>Explore Business Opportunities</Link></Button>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

