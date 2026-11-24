import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export const steps = [
  { n: "01", t: "Share Your Requirements", d: "Buyers share product preferences, quantity, quality specifications and destination." },
  { n: "02", t: "Discuss Product Specifications", d: "Discuss product availability, grades, packaging and commercial requirements." },
  { n: "03", t: "Order Coordination", d: "Coordinate agreed order requirements and commercial arrangements." },
  { n: "04", t: "Shipment Coordination", d: "Coordinate the next steps based on the agreed trading and shipping arrangements." },
];

export function FinalCta() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
        <Leaf className="mx-auto size-8 opacity-70" strokeWidth={1.5} />
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold md:text-5xl">Let's Build a Fresh Business Connection.</h2>
        <p className="mx-auto mt-5 max-w-xl opacity-85">Looking for a fresh-produce trading partner? Get in touch with NOVASPARK and discuss your requirements.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="secondary"><Link to="/contact" search={{ product: undefined }}>Request a Quote</Link></Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/contact" search={{ product: undefined }}>Contact Us</Link></Button>
        </div>
      </div>
    </section>
  );
}
