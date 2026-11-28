import { Link } from "@tanstack/react-router";
import { ChevronRight, ShieldCheck } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  crumb,
  badge,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumb?: string;
  badge?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-hero-mesh">
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" aria-hidden />
      <div className="container-page relative py-10 sm:py-14 md:py-16 fade-up">
        {crumb && (
          <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground sm:mb-5" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-primary">Home</Link>
            <ChevronRight className="size-3.5 text-gold-deep" />
            <span className="text-primary">{crumb}</span>
          </nav>
        )}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:px-3.5 sm:text-xs sm:tracking-[0.16em]">
            <span className="size-1.5 rounded-full bg-gold-deep" />
            {eyebrow}
          </span>
          {badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-leaf/30 bg-leaf-soft px-3 py-1 text-[11px] font-semibold text-leaf sm:text-xs">
              <ShieldCheck className="size-3.5" /> {badge}
            </span>
          )}
        </div>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.1] text-primary sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
