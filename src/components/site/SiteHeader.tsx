import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/novaspark-logo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/approach", label: "Our Approach" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background/95 backdrop-blur transition-all duration-300",
        scrolled ? "border-border shadow-soft" : "border-transparent",
      )}
    >
      <div className={cn("container-page flex items-center justify-between gap-6 transition-all duration-300", scrolled ? "h-16" : "h-20")}>
        <Link to="/" className="shrink-0" aria-label="NOVASPARK home">
          <img src={logo.url} alt="NOVASPARK Agri Exim LLP logo" className={cn("w-auto transition-all duration-300", scrolled ? "h-11" : "h-14")} />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-primary data-[status=active]:text-primary"
            >
              {n.label}
            </Link>
          ))}
          <Button asChild>
            <Link to="/contact" search={{ product: undefined }}>Request a Quote</Link>
          </Button>
        </nav>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>
      {open && (
        <nav className="container-page flex flex-col gap-1 border-t border-border pb-5 pt-3 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 font-medium hover:bg-secondary">
              {n.label}
            </Link>
          ))}
          <Button asChild className="mt-2">
            <Link to="/contact" search={{ product: undefined }} onClick={() => setOpen(false)}>Request a Quote</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
