import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileDown, Globe2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Motion";
import { siteConfig } from "@/config/site";

export const steps = [
  {
    n: "01",
    t: "Share Your Requirements",
    d: "Buyers share product preferences, quantity, quality specifications and destination.",
  },
  {
    n: "02",
    t: "Discuss Product Specifications",
    d: "Discuss product availability, grades, packaging and commercial requirements.",
  },
  {
    n: "03",
    t: "Order Coordination",
    d: "Coordinate agreed order requirements and commercial arrangements.",
  },
  {
    n: "04",
    t: "Shipment Coordination",
    d: "Coordinate the next steps based on the agreed trading and shipping arrangements.",
  },
];

export function FinalCta() {
  return (
    <section className="container-page py-14 sm:py-20 md:py-24">
      <Reveal variant="scale-up">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-5 py-12 text-center text-primary-foreground shadow-lift sm:px-10 sm:py-16 md:px-16 md:py-20">
          {/* Ambient radial highlights for depth */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-gold/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-leaf/25 blur-3xl"
            aria-hidden
          />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur-sm">
              <Sparkles className="size-3.5" /> Start Your Trade Partnership
            </span>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight md:text-5xl">
              Let&apos;s Build a Fresh Business Connection.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 md:text-lg">
              Looking for a dependable fresh-produce trading partner? Share your product
              specifications and destination with NOVASPARK for clear, responsive commercial
              coordination.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-primary-foreground/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-400" /> Buyer-Spec Grading
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-gold" /> Custom Export Packaging
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="size-4 text-sky-300" /> Sea &amp; Air Freight Coordination
              </span>
            </div>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <Button asChild size="lg" variant="gold" className="btn-sheen w-full sm:w-auto">
                <Link to="/contact" search={{ product: undefined }}>
                  Request a Quote <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/35 bg-white/5 text-primary-foreground hover:bg-white/15 hover:text-primary-foreground sm:w-auto"
              >
                <Link to="/products">Explore All Produce</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-gold/50 bg-gold/10 text-gold hover:bg-gold hover:text-primary sm:w-auto"
              >
                <a href={siteConfig.brochureUrl} target="_blank" rel="noopener noreferrer">
                  <FileDown className="size-4" /> Company Brochure (PDF)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
