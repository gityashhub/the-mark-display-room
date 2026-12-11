import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
} from "lucide-react";
import logoMark from "@/assets/novaspark-mark.png";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { products } from "@/lib/products";

export function SiteFooter() {
  const c = siteConfig.contact;
  const waUrl = getWhatsAppUrl();
  const details = [
    ["Address", c.address],
    ["Email", c.email],
    ["Phone", c.phone],
    ["WhatsApp", c.whatsapp],
    ["Hours", c.hours],
  ].filter(([, v]) => v);

  return (
    <footer className="relative border-t-4 border-gold bg-primary text-primary-foreground">
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-12">
        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Link
            to="/"
            className="group inline-flex items-center gap-3.5 rounded-2xl transition-transform duration-300 hover:scale-[1.01]"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white p-1.5 shadow-soft sm:size-16 sm:p-2">
              <img src={logoMark} alt="NOVASPARK emblem" className="h-full w-full object-contain" />
            </span>
            <div className="notranslate flex flex-col" translate="no">
              <span className="font-display text-xl font-extrabold leading-none tracking-[0.04em] text-white sm:text-2xl">
                NOVASPARK
              </span>
              <span className="mt-1.5 text-[11px] font-bold uppercase leading-none tracking-[0.22em] text-gold">
                AGRI EXIM LLP
              </span>
            </div>
          </Link>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Excellence in Export • Trust Across Borders
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/80">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="sm" className="rounded-lg px-4">
              <Link to="/contact" search={{ product: undefined }}>
                Request Trade Quote <ArrowRight className="size-3.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-lg border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/products">View Produce Catalogue</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-lg border-gold/45 bg-gold/10 text-gold hover:bg-gold hover:text-primary"
            >
              <a href={siteConfig.brochureUrl} target="_blank" rel="noopener noreferrer">
                <FileDown className="size-3.5" /> Company Brochure (PDF)
              </a>
            </Button>
          </div>
        </div>

        {/* Navigation links */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {[
              { to: "/" as const, label: "Home" },
              { to: "/about" as const, label: "About Us" },
              { to: "/products" as const, label: "Our Products" },
              { to: "/gallery" as const, label: "Products Gallery" },
              { to: "/guides" as const, label: "Export Guides" },
              { to: "/certifications" as const, label: "Certifications" },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                search={{ product: undefined }}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
              >
                <span>Contact Us</span>
              </Link>
            </li>
            <li>
              <a
                href={siteConfig.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-gold transition-colors hover:underline"
              >
                <FileDown className="size-3.5" />
                <span>Brochure (PDF)</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Produce shortcuts */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Fresh Produce</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {products.map((p) => (
              <li key={p.name}>
                <Link
                  to="/contact"
                  search={{ product: p.name }}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                >
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span>{p.plural}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                search={{ product: "Multiple Products" }}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
              >
                <span className="size-1.5 rounded-full bg-gold" />
                <span>Mixed Orders</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Contact & Trade Assurance */}
        <div className="sm:col-span-2 lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Contact &amp; Office
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
            {c.phone && (
              <li>
                <a
                  href={`tel:${c.phone.replace(/\s+/g, "")}`}
                  className="notranslate inline-flex items-center gap-2.5 font-semibold transition-colors hover:text-gold"
                  translate="no"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-primary">
                    <Phone className="size-3.5" />
                  </span>
                  <span>{c.phone}</span>
                </a>
              </li>
            )}
            {waUrl && c.whatsapp && (
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="notranslate inline-flex items-center gap-2.5 font-semibold transition-colors hover:text-[#25D366]"
                  translate="no"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="size-3.5" />
                  </span>
                  <span>WhatsApp: {c.whatsapp}</span>
                </a>
              </li>
            )}
            {c.email && (
              <li>
                <a
                  href={`mailto:${c.email}`}
                  className="notranslate inline-flex items-center gap-2.5 break-all font-semibold transition-colors hover:text-gold"
                  translate="no"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-primary">
                    <Mail className="size-3.5" />
                  </span>
                  <span>{c.email}</span>
                </a>
              </li>
            )}
            {c.address && (
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-primary-foreground/80">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gold text-primary">
                  <MapPin className="size-3.5" />
                </span>
                <span>{c.address}</span>
              </li>
            )}
          </ul>
          <ul className="mt-5 space-y-2 border-t border-primary-foreground/15 pt-4 text-xs text-primary-foreground/75">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 shrink-0 text-emerald-400" />
              <span>Buyer-matched quality &amp; sorting</span>
            </li>
            <li className="flex items-center gap-2">
              <PackageCheck className="size-3.5 shrink-0 text-gold" />
              <span>Export cartons, mesh &amp; jute packs</span>
            </li>
            <li className="flex items-center gap-2">
              <Globe2 className="size-3.5 shrink-0 text-sky-300" />
              <span>Sea reefer &amp; air freight ready</span>
            </li>
          </ul>
          {details.filter(([k]) => !["Address", "Email", "Phone", "WhatsApp"].includes(String(k)))
            .length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-primary-foreground/75">
              {details
                .filter(([k]) => !["Address", "Email", "Phone", "WhatsApp"].includes(String(k)))
                .map(([k, v]) => (
                  <li key={k}>
                    <span className="font-semibold text-gold">{k}:</span> {v}
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-primary-foreground/15 bg-black/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Fresh Produce Trading • Worldwide Wholesale &amp; Commercial Export</p>
        </div>
      </div>
    </footer>
  );
}
