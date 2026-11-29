import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactEnquirySchema, tradeInquirySchema } from "@/lib/inquiry";
import { sendContactEnquiryEmail } from "@/lib/emailjs";
import { PRODUCT_OPTIONS } from "@/lib/products";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, buildSeoHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { product: string | undefined } => ({
    product:
      typeof s["product"] === "string" &&
      (PRODUCT_OPTIONS as readonly string[]).includes(s["product"])
        ? s["product"]
        : undefined,
  }),
  head: () =>
    buildSeoHead({
      title: "Request Export Quote — Contact NOVASPARK AGRI EXIM LLP India",
      description:
        "Contact NOVASPARK AGRI EXIM LLP (+91 83203 27722 / WhatsApp) for wholesale pricing and export quotes on Indian raw banana, pomegranate, red onion, and green chilli.",
      path: "/contact",
      keywords:
        "contact Indian produce exporter, request export quote raw banana onion pomegranate chilli India, NOVASPARK AGRI EXIM LLP phone WhatsApp email, wholesale fruits vegetables supplier contact",
      ogTitle: "Request a Wholesale Export Quote | NOVASPARK AGRI EXIM LLP",
      ogDescription:
        "Connect directly with NOVASPARK's trade desk via enquiry form, phone, or WhatsApp for Indian fresh produce exports.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact NOVASPARK AGRI EXIM LLP",
          url: `${SITE_URL}/contact`,
        },
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]),
      ],
    }),
  component: Contact,
});

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-bold uppercase tracking-wide text-primary/85">
        {label}
        {required && <span className="text-gold-deep"> *</span>}
      </Label>
      {children}
      {error && <p className="text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}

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
    const parsed = contactEnquirySchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }

    const dbPayload = tradeInquirySchema.safeParse({
      full_name: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
      company_name: "Not specified",
      country: "Not specified",
      buyer_type: "Other",
      product: product ?? "Multiple Products",
      quantity: "",
      quantity_unit: "",
      packaging: "",
      destination: "",
      timeline: "",
    });
    if (!dbPayload.success) {
      toast.error("We couldn't validate your enquiry. Please try again.");
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const saveToSupabase = async () => {
        if (
          !import.meta.env["VITE_SUPABASE_URL"] ||
          !import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]
        ) {
          return { error: new Error("Supabase not configured") };
        }
        return supabase.from("trade_inquiries").insert(dbPayload.data);
      };

      const [dbResult, emailResult] = await Promise.allSettled([
        saveToSupabase(),
        sendContactEnquiryEmail(parsed.data),
      ]);

      const dbSaved = dbResult.status === "fulfilled" && !dbResult.value.error;
      const emailSent = emailResult.status === "fulfilled" && emailResult.value;

      if (!dbSaved && !emailSent) {
        toast.error("We couldn't send your enquiry. Please try again in a moment.");
        return;
      }

      setDone(true);
      toast.success("Your enquiry has been submitted.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("We couldn't send your enquiry. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  const c = siteConfig.contact;
  const details = [
    { i: Phone, k: "Phone", v: c.phone },
    { i: Mail, k: "Email", v: c.email },
    { i: MapPin, k: "Address", v: c.address },
    { i: MessageCircle, k: "WhatsApp", v: c.whatsapp },
    { i: Clock, k: "Business hours", v: c.hours },
  ].filter((d) => d.v);

  return (
    <section className="animate-page-enter relative overflow-hidden bg-hero-mesh">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_80%)]"
        aria-hidden
      />
      <div className="container-page relative grid items-start gap-8 py-10 sm:gap-10 sm:py-14 md:py-18 lg:grid-cols-12 lg:gap-12">
        {/* Left Trade Desk Information Column */}
        <div className="fade-up lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft/90 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <Sparkles className="size-3.5 text-gold-deep" /> Direct Trade Desk
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] text-primary sm:mt-5 sm:text-4xl md:text-5xl">
            Let&apos;s Start a Business Conversation
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Have a question or looking for a fresh-produce trading partner? Share your contact
            details and message below, and our team will reach out promptly.
          </p>

          {/* Direct Contact Details Card */}
          {details.length > 0 && (
            <ul className="mt-7 space-y-4 rounded-2xl border border-border bg-card/95 p-6 shadow-soft backdrop-blur-sm">
              {details.map(({ i: I, k, v }) => {
                const href =
                  k === "Phone"
                    ? `tel:${String(v).replace(/\s+/g, "")}`
                    : k === "Email"
                      ? `mailto:${v}`
                      : k === "WhatsApp"
                        ? (getWhatsAppUrl(
                            product
                              ? `Hello NOVASPARK AGRI EXIM LLP, I would like to enquire about ${product}.`
                              : undefined,
                          ) ?? undefined)
                        : undefined;
                const isExternal = k === "WhatsApp";
                return (
                  <li key={k} className="flex items-start gap-3.5">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full shadow-xs ${
                        isExternal ? "bg-[#25D366] text-white" : "bg-gold text-primary"
                      }`}
                    >
                      <I className="size-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        {k}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="notranslate mt-0.5 block break-all text-sm font-bold text-primary transition-colors hover:text-gold-deep"
                          translate="no"
                        >
                          {v}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm font-semibold leading-relaxed text-primary">
                          {v}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Trust assurances */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-card/85 px-4 py-3 text-xs font-bold text-primary">
              <ShieldCheck className="size-4 shrink-0 text-leaf" />
              <span>Zero-Obligation Enquiry</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-card/85 px-4 py-3 text-xs font-bold text-primary">
              <Globe2 className="size-4 shrink-0 text-ocean" />
              <span>Worldwide Trade Support</span>
            </div>
          </div>
        </div>

        {/* Right Simplified 4-Field Enquiry Form */}
        <div className="lg:col-span-7">
          {done ? (
            <div className="fade-up rounded-3xl border border-leaf/30 bg-card p-10 text-center shadow-lift md:p-14">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-leaf-soft text-leaf">
                <CheckCircle2 className="size-9" />
              </span>
              <h2 className="mt-6 text-2xl font-extrabold text-primary md:text-3xl">
                Thank you — your enquiry has been received.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                The NOVASPARK AGRI EXIM LLP team will review your message and get back to you
                shortly.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button variant="default" onClick={() => setDone(false)}>
                  Send Another Enquiry
                </Button>
                <Button asChild variant="outline">
                  <Link to="/products">Browse Products</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-lift sm:rounded-3xl sm:p-7 md:p-10"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              <div className="border-b border-border/70 pb-4">
                <h2 className="text-xl font-extrabold text-primary md:text-2xl">
                  Send Us an Enquiry
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill in your name, email, phone number, and message — we will respond promptly.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="full_name" label="Name" required error={errors["full_name"]}>
                  <Input
                    id="full_name"
                    name="full_name"
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </Field>
                <Field id="email" label="Email" required error={errors["email"]}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </Field>
              </div>

              <Field id="phone" label="Phone" required error={errors["phone"]}>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="e.g. +1 555 123 4567"
                  autoComplete="tel"
                />
              </Field>

              <Field id="message" label="Message" required error={errors["message"]}>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder={
                    product
                      ? `Share your enquiry about ${product}, required quantity, or any questions…`
                      : "Share the produce you're interested in, quantity, destination, or any questions…"
                  }
                />
              </Field>

              <div className="flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">
                  Your details are handled confidentially by the NOVASPARK trade desk.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  variant="gold"
                  disabled={loading}
                  className="btn-sheen w-full sm:w-auto"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="animate-spin" /> <span>Sending…</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <span>Submit Enquiry</span> <ArrowRight className="size-4" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
