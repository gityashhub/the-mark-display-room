import { Link } from "@tanstack/react-router";
import logo from "@/assets/novaspark-logo.jpg.asset.json";
import { siteConfig } from "@/config/site";
import { products } from "@/lib/products";

export function SiteFooter() {
  const c = siteConfig.contact;
  const details = [
    ["Address", c.address],
    ["Email", c.email],
    ["Phone", c.phone],
    ["WhatsApp", c.whatsapp],
    ["Hours", c.hours],
  ].filter(([, v]) => v);
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src={logo.url} alt="NOVASPARK logo" className="h-16 w-auto rounded-md" />
          <p className="mt-4 font-semibold text-primary">{siteConfig.tagline}</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-primary">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/products" className="hover:text-primary">Products</Link></li>
            <li><Link to="/approach" className="hover:text-primary">Our Approach</Link></li>
            <li><Link to="/contact" search={{ product: undefined }} className="hover:text-primary">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-primary">Products</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {products.map((p) => (
              <li key={p.name}><Link to="/contact" search={{ product: p.name }} className="hover:text-primary">{p.name}</Link></li>
            ))}
          </ul>
          {details.length > 0 && (
            <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
              {details.map(([k, v]) => <li key={k}>{k}: {v}</li>)}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
