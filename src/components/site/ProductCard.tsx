import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-lift">
      <Link
        to="/products/$slug"
        params={{ slug: p.slug }}
        className="relative aspect-[4/3] overflow-hidden bg-muted"
      >
        <img
          src={p.image}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
          aria-hidden
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-primary transition-colors group-hover:text-gold-deep">
          <Link to="/products/$slug" params={{ slug: p.slug }}>
            {p.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.short}</p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
          <Link
            to="/contact"
            search={{ product: p.name }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-gold-deep"
          >
            Enquire About {p.plural}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
