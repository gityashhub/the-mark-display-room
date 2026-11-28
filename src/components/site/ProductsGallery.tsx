import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Reveal } from "@/components/site/Motion";
import { Button } from "@/components/ui/button";
import {
  GALLERY_FILTERS,
  galleryItems,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/gallery";
import { cn } from "@/lib/utils";

/** Pure responsive masonry photo gallery with filter tabs and lightbox inspection. */
export function ProductsGallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("All");
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayedItems = useMemo<GalleryItem[]>(() => {
    if (activeFilter === "All") {
      return galleryItems;
    }
    return galleryItems.filter((item) => item.product === activeFilter);
  }, [activeFilter]);

  const activeIndex = activeItemId ? displayedItems.findIndex((item) => item.id === activeItemId) : -1;
  const activeItem = activeIndex >= 0 ? displayedItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveItemId(null);
      } else if (e.key === "ArrowRight" && displayedItems.length > 1) {
        const next = displayedItems[(activeIndex + 1) % displayedItems.length];
        if (next) setActiveItemId(next.id);
      } else if (e.key === "ArrowLeft" && displayedItems.length > 1) {
        const prev = displayedItems[(activeIndex - 1 + displayedItems.length) % displayedItems.length];
        if (prev) setActiveItemId(prev.id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, activeItem, displayedItems]);

  const handleStep = (delta: number) => {
    if (displayedItems.length <= 1 || activeIndex < 0) return;
    const target = displayedItems[(activeIndex + delta + displayedItems.length) % displayedItems.length];
    if (target) setActiveItemId(target.id);
  };

  return (
    <section className="container-page py-12 sm:py-16 md:py-20">
      {/* Filter Tabs */}
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter produce photos">
            {GALLERY_FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm",
                    selected
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border bg-card text-primary hover:border-gold hover:bg-gold-soft/70",
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold text-muted-foreground">
            Click any photo to view full size
          </p>
        </div>
      </Reveal>

      {/* Pure Masonry Photo Gallery Grid (no name labels overlaid on photos) */}
      <div className="mt-8 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4 lg:gap-5">
        {displayedItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItemId(item.id)}
            aria-label={`View gallery photo (${item.alt})`}
            className="group relative mb-3 block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mb-4 lg:mb-5"
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span
              className="pointer-events-none absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full border border-white/30 bg-primary/70 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:text-gold"
              aria-hidden="true"
            >
              <Expand className="size-3.5" />
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {mounted &&
        activeItem &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
          >
            <div
              className="fixed inset-0 bg-primary/80 backdrop-blur-sm"
              onClick={() => setActiveItemId(null)}
              aria-hidden="true"
            />
            <div className="fade-up relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:rounded-3xl">
              <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p id="gallery-lightbox-title" className="truncate text-sm font-extrabold text-primary sm:text-base">
                    Products Gallery &middot; {activeIndex + 1} / {displayedItems.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItemId(null)}
                  aria-label="Close gallery photo viewer"
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-background text-primary transition-colors hover:border-gold hover:bg-gold-soft"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-neutral-950/95 p-3 sm:p-6">
                {displayedItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous gallery photo"
                    className="absolute left-2.5 top-1/2 z-10 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/25 bg-primary/80 text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:left-4 sm:size-10"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                )}

                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="mx-auto max-h-[68dvh] w-auto rounded-xl object-contain shadow-soft sm:max-h-[72dvh]"
                />

                {displayedItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next gallery photo"
                    className="absolute right-2.5 top-1/2 z-10 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/25 bg-primary/80 text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:right-4 sm:size-10"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
                <p className="text-xs font-bold text-primary">NOVASPARK AGRI EXIM LLP</p>
                <Button asChild size="sm" variant="gold" onClick={() => setActiveItemId(null)}>
                  <Link to="/contact" search={{ product: activeItem.product }}>
                    Request a Quote <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
