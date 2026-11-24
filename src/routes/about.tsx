import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Eye, Briefcase, CheckCircle2, Handshake } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { FinalCta } from "@/components/site/shared";
import hero from "@/assets/hero-produce.jpg";
import onion from "@/assets/onion.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NOVASPARK — Fresh Produce Trading Company" },
      { name: "description", content: "NOVASPARK is a fresh-produce trading business connecting quality fruits and vegetables with commercial buyers." },
      { property: "og:title", content: "About NOVASPARK" },
      { property: "og:description", content: "Focused on Fresh Produce. Driven by Global Connections." },
    ],
  }),
  component: About,
});

const values = [
  { i: CheckCircle2, t: "Quality consciousness" },
  { i: Eye, t: "Transparency" },
  { i: Briefcase, t: "Professionalism" },
  { i: ShieldCheck, t: "Reliability" },
  { i: Handshake, t: "Long-term relationships" },
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About NOVASPARK" title="Focused on Fresh Produce. Driven by Global Connections." />
      <section className="container-page grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Company Overview</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary">About NOVASPARK</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            NOVASPARK is a fresh-produce trading business focused on connecting quality fruits and vegetables with commercial buyers. We aim to build professional business relationships through transparent communication and buyer-focused coordination.
          </p>
        </div>
        <img src={hero} alt="Fresh produce selection" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
      </section>
      <section className="bg-surface">
        <div className="container-page grid gap-6 py-20 md:grid-cols-2">
          <div className="rounded-3xl bg-primary p-10 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-75">Our Vision</p>
            <p className="mt-4 text-2xl font-bold leading-snug">To build meaningful connections between agricultural produce suppliers and buyers across global markets.</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-10">
            <p className="eyebrow">Our Mission</p>
            <p className="mt-4 text-2xl font-bold leading-snug text-primary">To make fresh-produce trading more accessible through professional coordination, transparent communication and buyer-focused business relationships.</p>
          </div>
        </div>
      </section>
      <section className="container-page py-20">
        <h2 className="text-3xl font-extrabold text-primary md:text-4xl">Our Values</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ i: I, t }) => (
            <div key={t} className="rounded-2xl border border-border p-6 transition-colors hover:border-leaf">
              <I className="size-6 text-leaf" strokeWidth={1.5} />
              <p className="mt-4 font-bold text-primary">{t}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-page grid items-center gap-12 pb-8 lg:grid-cols-2">
        <img src={onion} alt="Fresh onions in a jute basket" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        <div>
          <p className="eyebrow">Our Business Approach</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary">Buyer requirements come first</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Every enquiry starts with understanding what the buyer needs — product, grade, packaging, quantity and destination. From there we discuss availability and coordinate agreed requirements with clear, honest communication at every step.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
