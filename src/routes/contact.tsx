import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PRODUCT_OPTIONS } from "@/lib/products";
import { siteConfig } from "@/config/site";

const BUYER_TYPES = ["Importer", "Wholesaler", "Distributor", "Retailer", "Other"] as const;
const UNITS = ["KG", "MT", "Containers", "Other"] as const;

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { product: string | undefined } => ({
    product: typeof s["product"] === "string" && (PRODUCT_OPTIONS as readonly string[]).includes(s["product"]) ? s["product"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Request a Quote — Contact NOVASPARK" },
      { name: "description", content: "Share your fresh-produce requirements with NOVASPARK and start a business conversation." },
      { property: "og:title", content: "Request a Quote | NOVASPARK" },
      { property: "og:description", content: "Let's start a business conversation about your fresh-produce needs." },
    ],
  }),
  component: Contact,
});

const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));
const schema = z.object({
  full_name: z.string().trim().min(1, "Please enter your full name").max(120),
  company_name: z.string().trim().min(1, "Please enter your company name").max(160),
  email: z.string().trim().email("Please enter a valid business email").max(255),
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{5,30}$/, "Please enter a valid phone number with country code"),
  country: z.string().trim().min(1, "Please enter your country").max(80),
  buyer_type: z.enum(BUYER_TYPES, { message: "Please select a buyer type" }),
  product: z.enum(PRODUCT_OPTIONS, { message: "Please select a product" }),
  quantity: opt(60),
  quantity_unit: z.enum(UNITS).optional().or(z.literal("")).transform((v) => (v ? v : null)),
  packaging: opt(500),
  destination: opt(160),
  timeline: opt(120),
  message: opt(2000),
});

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-primary">{label}{required && <span className="text-leaf"> *</span>}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

const selectCls = "flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Contact() {
  const { product } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    setLoading(true);
    const { error } = await supabase.from("trade_inquiries").insert(parsed.data);
    setLoading(false);
    if (error) {
      toast.error("We couldn't send your enquiry. Please try again in a moment.");
      return;
    }
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const c = siteConfig.contact;
  const details = [
    { i: MapPin, k: "Address", v: c.address },
    { i: Mail, k: "Email", v: c.email },
    { i: Phone, k: "Phone", v: c.phone },
    { i: MessageCircle, k: "WhatsApp", v: c.whatsapp },
    { i: Clock, k: "Business hours", v: c.hours },
  ].filter((d) => d.v);

  return (
    <section className="bg-surface">
      <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-5">
        <div className="lg:col-span-2 fade-up">
          <p className="eyebrow">Request a Quote</p>
          <h1 className="mt-4 text-4xl font-extrabold text-primary md:text-5xl">Let's Start a Business Conversation</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Have a product requirement or looking for a fresh-produce trading partner? Share your requirements with NOVASPARK. Our team can discuss the next steps with you.
          </p>
          {details.length > 0 && (
            <ul className="mt-10 space-y-4">
              {details.map(({ i: I, k, v }) => (
                <li key={k} className="flex gap-3"><I className="mt-0.5 size-5 text-leaf" /><div><p className="text-sm font-semibold text-primary">{k}</p><p className="text-sm text-muted-foreground">{v}</p></div></li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-3">
          {done ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
              <CheckCircle2 className="mx-auto size-12 text-leaf" />
              <h2 className="mt-5 text-2xl font-bold text-primary">Thank you — your enquiry has been received.</h2>
              <p className="mt-3 text-muted-foreground">The NOVASPARK team will review your requirements and get back to you.</p>
              <Button className="mt-8" variant="outline" onClick={() => setDone(false)}>Send another enquiry</Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-8 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <fieldset className="grid gap-5 sm:grid-cols-2">
                <legend className="mb-4 text-sm font-bold uppercase tracking-widest text-leaf">Your details</legend>
                <Field id="full_name" label="Full Name" required error={errors["full_name"]}><Input id="full_name" name="full_name" autoComplete="name" /></Field>
                <Field id="company_name" label="Company Name" required error={errors["company_name"]}><Input id="company_name" name="company_name" autoComplete="organization" /></Field>
                <Field id="email" label="Business Email" required error={errors["email"]}><Input id="email" name="email" type="email" autoComplete="email" /></Field>
                <Field id="phone" label="Phone / WhatsApp Number" required error={errors["phone"]}><Input id="phone" name="phone" type="tel" inputMode="tel" placeholder="+1 555 123 4567" autoComplete="tel" /></Field>
                <Field id="country" label="Country" required error={errors["country"]}><Input id="country" name="country" autoComplete="country-name" /></Field>
                <Field id="buyer_type" label="Buyer Type" required error={errors["buyer_type"]}>
                  <select id="buyer_type" name="buyer_type" defaultValue="" className={selectCls}>
                    <option value="" disabled>Select…</option>
                    {BUYER_TYPES.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </Field>
              </fieldset>
              <fieldset className="grid gap-5 sm:grid-cols-2">
                <legend className="mb-4 text-sm font-bold uppercase tracking-widest text-leaf">Your requirement</legend>
                <Field id="product" label="Product Interested In" required error={errors["product"]}>
                  <select key={product} id="product" name="product" defaultValue={product ?? ""} className={selectCls}>
                    <option value="" disabled>Select…</option>
                    {PRODUCT_OPTIONS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field id="quantity" label="Required Quantity" error={errors["quantity"]}><Input id="quantity" name="quantity" /></Field>
                  <Field id="quantity_unit" label="Unit">
                    <select id="quantity_unit" name="quantity_unit" defaultValue="" className={selectCls}>
                      <option value="">—</option>
                      {UNITS.map((u) => <option key={u}>{u}</option>)}
                    </select>
                  </Field>
                </div>
                <Field id="packaging" label="Packaging Requirements" error={errors["packaging"]}><Input id="packaging" name="packaging" /></Field>
                <Field id="destination" label="Destination Country / Port" error={errors["destination"]}><Input id="destination" name="destination" /></Field>
                <Field id="timeline" label="Expected Delivery Timeline" error={errors["timeline"]}><Input id="timeline" name="timeline" /></Field>
                <div className="sm:col-span-2">
                  <Field id="message" label="Additional Message" error={errors["message"]}><Textarea id="message" name="message" rows={5} /></Field>
                </div>
              </fieldset>
              <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                {loading && <Loader2 className="animate-spin" />} {loading ? "Sending…" : "Submit Enquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
