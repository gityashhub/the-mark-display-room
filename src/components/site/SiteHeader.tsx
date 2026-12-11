import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  FileDown,
  Mail,
  Menu,
  PackageCheck,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import logoMark from "@/assets/novaspark-mark.png";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Products Gallery" },
  { to: "/certifications", label: "Certifications" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 32);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top trade utility strip — scrolls away naturally so sticky navbar never jitters */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-page flex h-8 items-center justify-between gap-3 text-[11px] font-medium tracking-wide">
          <div className="flex min-w-0 items-center gap-2 truncate">
            <span className="relative flex size-2 shrink-0">
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">Global Fresh Produce Export • Direct Commercial Supply</span>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-primary-foreground/90 sm:gap-4">
            {siteConfig.contact.phone && (
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="notranslate inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold"
                translate="no"
              >
                <Phone className="size-3.5 text-gold" />
                <span className="hidden sm:inline">{siteConfig.contact.phone}</span>
              </a>
            )}
            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="notranslate hidden items-center gap-1.5 whitespace-nowrap transition-colors hover:text-gold lg:inline-flex"
                translate="no"
              >
                <Mail className="size-3.5 text-gold" />
                <span>{siteConfig.contact.email}</span>
              </a>
            )}
            <a
              href={siteConfig.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/45 bg-gold/15 px-2.5 py-0.5 text-[11px] font-bold text-gold transition-colors hover:bg-gold hover:text-primary"
            >
              <FileDown className="size-3" />
              <span className="sm:hidden">Brochure</span>
              <span className="hidden sm:inline">Brochure (PDF)</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/95 backdrop-blur-md transition-shadow duration-200",
          scrolled ? "border-border/90 shadow-soft" : "border-border/50",
        )}
      >
        {/* Main sticky navigation row — constant height prevents layout shift oscillation */}
        <div className="container-page flex h-16 items-center justify-between gap-2 sm:h-[72px] sm:gap-4">
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-1 transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 sm:gap-3"
            aria-label="NOVASPARK Agri Exim LLP home"
          >
            <img
              src={logoMark}
              alt="NOVASPARK emblem"
              className="size-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:size-12 lg:size-[52px]"
            />
            <div className="notranslate flex flex-col" translate="no">
              <span className="font-display text-base font-extrabold leading-none tracking-[0.04em] text-primary sm:text-lg xl:text-[19px]">
                NOVASPARK
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase leading-none tracking-[0.2em] text-gold-deep sm:text-[10px]">
                AGRI EXIM LLP
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {nav.map((n) => {
              const isActive = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              if (n.to === "/products") {
                return (
                  <div
                    key={n.to}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <Link
                      to={n.to}
                      className={cn(
                        "group relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-[12.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 xl:px-3.5 xl:text-sm",
                        isActive
                          ? "bg-gold-soft/75 text-primary"
                          : "text-foreground/75 hover:bg-surface hover:text-primary",
                      )}
                    >
                      <span>{n.label}</span>
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          productsOpen && "rotate-180 text-gold-deep",
                        )}
                      />
                      <span
                        className={cn(
                          "absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-gold transition-transform duration-300 xl:left-3.5 xl:right-3.5",
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>

                    {/* Interactive Products Mega-Dropdown */}
                    <div
                      className={cn(
                        "absolute left-1/2 top-full pt-2 transition-all duration-200 -translate-x-1/2",
                        productsOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-2 opacity-0",
                      )}
                    >
                      <div className="w-[460px] overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-lift">
                        <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2.5">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gold-deep">
                              Export Catalogue
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Select produce to inspect trade specifications
                            </p>
                          </div>
                          <Link
                            to="/products"
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-gold-deep"
                          >
                            All Products <ArrowRight className="size-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {products.map((p) => (
                            <Link
                              key={p.name}
                              to="/products/$slug"
                              params={{ slug: p.slug }}
                              className="group/item flex items-center gap-3 rounded-xl border border-transparent bg-surface/65 p-2.5 transition-all hover:border-gold/40 hover:bg-gold-soft/45"
                            >
                              <img
                                src={p.image}
                                alt={p.alt}
                                className="size-12 shrink-0 rounded-lg object-cover shadow-xs transition-transform duration-300 group-hover/item:scale-105"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-primary group-hover/item:text-gold-deep">
                                  {p.name}
                                </p>
                                <p className="truncate text-[11px] text-muted-foreground">
                                  Explore {p.plural.toLowerCase()}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center justify-between rounded-xl bg-primary px-3.5 py-2.5 text-xs text-primary-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <PackageCheck className="size-4 text-gold" /> Mixed container shipments
                            available
                          </span>
                          <Link
                            to="/contact"
                            search={{ product: "Multiple Products" }}
                            className="font-bold text-gold hover:underline"
                          >
                            Enquire →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className={cn(
                    "group relative whitespace-nowrap rounded-lg px-2 py-2 text-[12.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 xl:px-3.5 xl:text-sm",
                    isActive
                      ? "bg-gold-soft/75 text-primary"
                      : "text-foreground/75 hover:bg-surface hover:text-primary",
                  )}
                >
                  {n.label}
                  <span
                    className={cn(
                      "absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-gold transition-transform duration-300 xl:left-3.5 xl:right-3.5",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right actions: global language selector, primary quote CTA & mobile trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <LanguageSwitcher />
            <Button
              asChild
              size="default"
              className="btn-sheen hidden gap-1.5 rounded-xl bg-primary px-3.5 text-xs shadow-soft hover:-translate-y-0.5 hover:shadow-lift lg:inline-flex xl:gap-2 xl:px-5 xl:text-sm"
            >
              <Link to="/contact" search={{ product: undefined }}>
                <Sparkles className="hidden size-3.5 text-gold xl:inline" />
                <span>Request a Quote</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <div
          className={cn(
            "overflow-y-auto border-t border-border/70 bg-background transition-all duration-300 lg:hidden",
            open
              ? "max-h-[calc(100dvh-4rem)] opacity-100"
              : "max-h-0 overflow-hidden border-t-0 opacity-0",
          )}
        >
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {nav.map((n) => {
              const isActive = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-gold-soft/80 text-primary"
                      : "text-foreground/80 hover:bg-surface",
                  )}
                >
                  <span>{n.label}</span>
                  {isActive && <span className="size-2 rounded-full bg-gold" />}
                </Link>
              );
            })}

            <div className="mt-2 border-t border-border/70 pt-3">
              <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Quick Produce
              </p>
              <div className="grid grid-cols-2 gap-2">
                {products.map((p) => (
                  <Link
                    key={p.name}
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl border border-border/70 bg-surface/60 p-2 text-xs font-semibold text-primary"
                  >
                    <img src={p.image} alt={p.alt} className="size-8 rounded-md object-cover" />
                    <span>{p.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Button asChild size="lg" variant="gold" className="mt-4 w-full">
              <Link to="/contact" search={{ product: undefined }} onClick={() => setOpen(false)}>
                Request a Quote <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="mt-2 w-full border-primary/25 font-bold text-primary"
            >
              <a
                href={siteConfig.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <FileDown className="size-4 text-gold-deep" /> View Company Brochure (PDF)
              </a>
            </Button>

            {(siteConfig.contact.phone || siteConfig.contact.email) && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 border-t border-border/70 pt-3 text-xs font-semibold text-primary">
                {siteConfig.contact.phone && (
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="notranslate inline-flex items-center gap-1.5"
                    translate="no"
                  >
                    <Phone className="size-3.5 text-gold-deep" /> {siteConfig.contact.phone}
                  </a>
                )}
                {siteConfig.contact.email && (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="notranslate inline-flex items-center gap-1.5"
                    translate="no"
                  >
                    <Mail className="size-3.5 text-gold-deep" /> {siteConfig.contact.email}
                  </a>
                )}
              </div>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
