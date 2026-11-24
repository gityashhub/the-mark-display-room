export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <section className="border-b border-border bg-surface">
      <div className="container-page py-16 md:py-24 fade-up">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-primary md:text-6xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{description}</p>}
      </div>
    </section>
  );
}
