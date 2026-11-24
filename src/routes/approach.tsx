import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Sprout, BadgeCheck, Package, FileCheck2, Ship } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { FinalCta, steps } from "@/components/site/shared";
import logistics from "@/assets/logistics.jpg";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Our Approach to Fresh Produce Trading | NOVASPARK" },
      { name: "description", content: "How NOVASPARK works with international buyers: requirements, sourcing, quality, packaging and shipment coordination." },
      { property: "og:title", content: "Our Approach | NOVASPARK" },
      { property: "og:description", content: "A clear, transparent process for international fresh-produce buyers." },
    ],
  }),
  component: Approach,
});

const pillars = [
  { i: ClipboardList, t: "Understanding buyer requirements", d: "We begin by listening — product, volume, destination market and any specific standards the buyer works to." },
  { i: Sprout, t: "Product sourcing discussions", d: "We discuss sourcing options and current availability against the buyer's requirements." },
  { i: BadgeCheck, t: "Quality and grade requirements", d: "Grades, sizes and quality expectations are agreed clearly before anything moves forward." },
  { i: Package, t: "Packaging discussions", d: "Packaging type, labelling and carton or bag specifications are discussed to suit the buyer's market." },
  { i: FileCheck2, t: "Order coordination", d: "Agreed requirements and commercial arrangements are confirmed and coordinated." },
  { i: Ship, t: "Trade and shipment coordination", d: "Next steps are coordinated based on the agreed trading and shipping arrangements." },
];

function Approach() {
  return (
    <>
      <PageHeader eyebrow="Our Approach" title="Our Approach to Fresh Produce Trading" description="Transparent, buyer-focused coordination from the first enquiry onward." />
      <section className="container-page grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map(({ i: I, t, d }) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-soft">
            <I className="size-7 text-leaf" strokeWidth={1.5} />
            <h3 className="mt-5 text-lg font-bold text-primary">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
      <section className="bg-surface">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Getting Started</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">How to start working with NOVASPARK</h2>
            <ol className="mt-10 space-y-8 border-l border-border pl-8">
              {steps.map((s) => (
                <li key={s.n} className="relative">
                  <span className="absolute -left-[3.05rem] grid size-10 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{s.n}</span>
                  <h3 className="font-bold text-primary">{s.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <img src={logistics} alt="Port with shipping containers" loading="lazy" className="h-full min-h-80 w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
