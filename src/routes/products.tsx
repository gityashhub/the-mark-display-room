import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { products } from "@/lib/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products — Banana, Pomegranate, Onion, Chilli | NOVASPARK" },
      { name: "description", content: "Explore NOVASPARK's range of fresh fruits and vegetables for wholesale and international trade." },
      { property: "og:title", content: "Our Products | NOVASPARK" },
      { property: "og:description", content: "Fresh bananas, pomegranates, onions and chillies for international buyers." },
    ],
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHeader eyebrow="Product Catalogue" title="Our Products" description="Explore NOVASPARK's range of fresh fruits and vegetables for wholesale and international trade." />
      <div className="container-page space-y-24 py-20 md:py-28">
        {products.map((p, i) => (
          <article key={p.name} id={p.name.toLowerCase()} className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <img src={p.image} alt={p.alt} loading="lazy" className={`aspect-[4/3] w-full rounded-3xl object-cover shadow-soft ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <p className="eyebrow">Product 0{i + 1}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">{p.name}</h2>
              <p className="mt-3 font-medium text-foreground">{p.short}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.overview}</p>
              <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface text-sm">
                {p.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-5 gap-3 px-5 py-3">
                    <dt className="col-span-2 font-semibold text-primary">{s.label}</dt>
                    <dd className="col-span-3 text-muted-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <Button asChild size="lg" className="mt-6"><Link to="/contact" search={{ product: p.name }}>Request a Quote</Link></Button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
