import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe2,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Motion";
import { PageHeader } from "@/components/site/PageHeader";
import { FinalCta } from "@/components/site/shared";
import { buildBreadcrumbSchema, buildSeoHead } from "@/lib/seo";
import certApeda from "@/assets/cert-apeda.jpg";
import certFssai from "@/assets/cert-fssai.png";
import certIec from "@/assets/cert-iec.png";
import certDpiit from "@/assets/cert-dpiit.png";

export const Route = createFileRoute("/certifications")({
  head: () =>
    buildSeoHead({
      title: "APEDA, FSSAI, DGFT IEC & DPIIT Startup India Certifications | NOVASPARK",
      description:
        "Verify NOVASPARK AGRI EXIM LLP's Government of India export credentials: APEDA RCMC (34344), FSSAI Central License (10726997001138), DGFT IEC (ABAFN3333N), and DPIIT Startup India (DIPP280591).",
      path: "/certifications",
      keywords:
        "APEDA registered exporter India, FSSAI central license fruits vegetables export, DGFT IEC ABAFN3333N, DPIIT Startup India agriculture exporter DIPP280591, verified Indian agri export company",
      ogTitle: "Official Export Certifications & Accreditations | NOVASPARK AGRI EXIM LLP",
      ogDescription:
        "Verified APEDA, FSSAI Central License, DGFT IEC, and DPIIT Startup India credentials for international produce importers.",
      jsonLd: buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Certifications", path: "/certifications" },
      ]),
    }),
  component: Certifications,
});

type CertificateItem = {
  id: string;
  shortTitle: string;
  title: string;
  authority: string;
  registrationLabel: string;
  registrationNumber: string;
  issuedOn: string;
  validity: string;
  summary: string;
  highlights: string[];
  image: string;
  alt: string;
  aspect: string;
};

const certificates: CertificateItem[] = [
  {
    id: "apeda",
    shortTitle: "APEDA RCMC",
    title: "Registration-Cum-Membership Certificate (APEDA)",
    authority:
      "Agricultural & Processed Food Products Export Development Authority — Govt. of India",
    registrationLabel: "Registration Number",
    registrationNumber: "RCMC/APEDA/34344/2026-2027",
    issuedOn: "15/09/2026",
    validity: "Valid upto 14/09/2031",
    summary:
      "Authorizes NOVASPARK AGRI EXIM LLP as a registered Merchant Exporter of scheduled fresh fruits and vegetables under India's Foreign Trade Policy.",
    highlights: [
      "Registered Merchant Exporter (Fruits & Vegetables)",
      "Linked with IEC ABAFN3333N & UDIN verified",
      "5-year active accreditation through September 2031",
    ],
    image: certApeda,
    alt: "APEDA Registration-Cum-Membership Certificate for NOVASPARK AGRI EXIM LLP",
    aspect: "aspect-[4/3]",
  },
  {
    id: "fssai",
    shortTitle: "FSSAI Central License",
    title: "Food Safety & Standards Authority of India — Form C",
    authority: "Government of India — Food Safety & Standards Act, 2006 (Central Licensing)",
    registrationLabel: "License Number",
    registrationNumber: "10726997001138",
    issuedOn: "06-10-2026",
    validity: "Active thru 05-10-2027",
    summary:
      "Central Food Safety License authorizing wholesale, merchant trading, and international export of agricultural food products under strict statutory food safety standards.",
    highlights: [
      "Central License category for Export & Wholesale Trade",
      "Registered Trade/Retail Wholesaler & Merchant Exporter",
      "Verifiable via official FSSAI Food Safety Connect QR",
    ],
    image: certFssai,
    alt: "FSSAI Central License Form C issued to NOVASPARK AGRI EXIM LLP",
    aspect: "aspect-[3/4]",
  },
  {
    id: "iec",
    shortTitle: "DGFT Importer-Exporter Code",
    title: "Importer-Exporter Code (IEC)",
    authority: "Ministry of Commerce & Industry — Directorate General of Foreign Trade (DGFT)",
    registrationLabel: "IEC / PAN Code",
    registrationNumber: "ABAFN3333N",
    issuedOn: "10/09/2026",
    validity: "Lifetime Statutory Registration",
    summary:
      "Official foreign trade identification issued by the Office of the Joint Director General of Foreign Trade, authorizing cross-border export clearance and international trade documentation.",
    highlights: [
      "Registered Limited Liability Partnership (LLP)",
      "Issued by Joint DGFT, Vadodara, Gujarat",
      "Verifiable directly on official dgft.gov.in portal",
    ],
    image: certIec,
    alt: "DGFT Importer-Exporter Code Certificate ABAFN3333N for NOVASPARK AGRI EXIM LLP",
    aspect: "aspect-[3/4]",
  },
  {
    id: "dpiit",
    shortTitle: "DPIIT Startup India",
    title: "Certificate of Recognition — Startup India (DPIIT)",
    authority:
      "Department for Promotion of Industry and Internal Trade — Ministry of Commerce & Industry, Govt. of India",
    registrationLabel: "Certificate Number",
    registrationNumber: "DIPP280591",
    issuedOn: "02-09-2026",
    validity: "Valid upto 19-07-2036",
    summary:
      "NOVASPARK AGRI EXIM LLP is officially recognized as a startup under the Startup India initiative by DPIIT, operating in the Agriculture Industry sector.",
    highlights: [
      "Recognized Startup under Startup India initiative",
      "Agriculture Industry & Others sector classification",
      "10-year recognition validity through July 2036",
    ],
    image: certDpiit,
    alt: "DPIIT Startup India Certificate of Recognition for NOVASPARK AGRI EXIM LLP",
    aspect: "aspect-[4/3]",
  },
];

const complianceAssurances = [
  {
    icon: Building2,
    t: "Verified Legal Entity",
    d: "Registered Limited Liability Partnership operating with transparent office records in Gujarat, India.",
    tone: "bg-gold-soft text-gold-deep",
  },
  {
    icon: ShieldCheck,
    t: "Central Food Safety Standards",
    d: "Licensed under FSS Act, 2006 for commercial wholesale and international agricultural exports.",
    tone: "bg-leaf-soft text-leaf",
  },
  {
    icon: FileCheck2,
    t: "Export Clearance Ready",
    d: "Active DGFT IEC and APEDA RCMC credentials supporting smooth customs and port documentation.",
    tone: "bg-secondary text-primary",
  },
  {
    icon: Globe2,
    t: "QR & Portal Verifiable",
    d: "Every statutory document includes official government reference numbers for buyer due diligence.",
    tone: "bg-gold-soft text-gold-deep",
  },
];

function Certifications() {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!previewCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [previewCert]);

  return (
    <div className="animate-page-enter">
      <PageHeader
        crumb="Certifications"
        eyebrow="Regulatory Compliance & Accreditations"
        badge="Government of India Verified"
        title="Certified for Global Agricultural Export"
        description="NOVASPARK AGRI EXIM LLP maintains active statutory registrations with APEDA, FSSAI, DGFT, and DPIIT Startup India—giving international importers and wholesale partners verifiable trust."
      />

      {/* Executive Credential Summary Strip */}
      <section className="border-b border-border/70 bg-background">
        <div className="container-page grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 70}>
              <a
                href={`#${cert.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/70 p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold-soft/40 hover:shadow-soft"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-gold shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <BadgeCheck className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                    {cert.shortTitle}
                  </p>
                  <p
                    className="notranslate truncate text-sm font-extrabold text-primary"
                    translate="no"
                  >
                    {cert.registrationNumber}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{cert.validity}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Main Certificate Showcase Sections */}
      <section className="container-page space-y-10 py-12 sm:space-y-14 sm:py-16 md:space-y-18 md:py-20">
        {certificates.map((cert, idx) => (
          <Reveal key={cert.id}>
            <article
              id={cert.id}
              className="scroll-mt-24 grid items-center gap-6 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:border-gold/55 hover:shadow-lift sm:gap-8 sm:rounded-3xl sm:p-8 md:p-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Certificate Document Visual */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  aria-label={`Inspect ${cert.shortTitle} full certificate`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface p-2.5 text-left shadow-xs transition-all duration-300 hover:border-gold sm:p-3"
                >
                  <div className={`relative overflow-hidden rounded-xl bg-white ${cert.aspect}`}>
                    <img
                      src={cert.image}
                      alt={cert.alt}
                      loading="lazy"
                      className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-primary/75 via-primary/20 to-transparent p-3 transition-opacity duration-300 md:inset-0 md:p-4 md:opacity-0 md:group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-primary shadow-lift sm:px-4 sm:py-2 sm:text-xs">
                        <ZoomIn className="size-3.5 text-gold-deep sm:size-4" /> View Full
                        Certificate
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Certificate Details & Buyer Trust Context */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                    <Award className="size-3.5 text-gold-deep" /> Credential 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft px-3 py-1 text-xs font-bold text-leaf">
                    <CheckCircle2 className="size-3.5" /> Active &amp; Verified
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold text-primary md:text-3xl">
                  {cert.title}
                </h2>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {cert.authority}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {cert.summary}
                </p>

                {/* Official Registry Metadata Grid */}
                <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface/80 p-4 md:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {cert.registrationLabel}
                    </p>
                    <p
                      className="notranslate mt-1 break-words text-sm font-extrabold text-primary"
                      translate="no"
                    >
                      {cert.registrationNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Issue Date
                    </p>
                    <p className="notranslate mt-1 text-sm font-bold text-primary" translate="no">
                      {cert.issuedOn}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Status / Validity
                    </p>
                    <p className="mt-1 text-sm font-bold text-leaf">{cert.validity}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {cert.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-primary"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    size="default"
                    variant="outline"
                    onClick={() => setPreviewCert(cert)}
                  >
                    <ZoomIn className="size-4" /> Inspect Full Document
                  </Button>
                  <Button asChild size="default" variant="gold" className="btn-sheen">
                    <Link to="/contact" search={{ product: undefined }}>
                      Request Trade Enquiry <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Why Compliance Matters */}
      <section className="border-t border-border/70 bg-surface">
        <div className="container-page py-20">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Buyer Confidence</p>
              <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
                Built on Statutory Transparency &amp; Export Readiness
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {complianceAssurances.map(({ icon: I, t, d, tone }, idx) => (
              <Reveal key={t} delay={idx * 80}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                  <span className={`grid size-11 place-items-center rounded-xl ${tone}`}>
                    <I className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-extrabold text-primary">{t}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />

      {/* Full-Resolution Document Lightbox Modal */}
      {mounted &&
        previewCert &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
          >
            <div
              className="fixed inset-0 bg-primary/75 backdrop-blur-sm"
              onClick={() => setPreviewCert(null)}
              aria-hidden="true"
            />
            <div className="fade-up relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:rounded-3xl">
              <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-6 py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                    {previewCert.shortTitle}
                  </p>
                  <h3
                    id="cert-lightbox-title"
                    className="truncate text-base font-extrabold text-primary sm:text-lg"
                  >
                    {previewCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close document viewer"
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-background text-primary transition-colors hover:border-gold hover:bg-gold-soft"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="flex-1 overflow-auto bg-neutral-100 p-4 sm:p-6">
                <img
                  src={previewCert.image}
                  alt={previewCert.alt}
                  className="mx-auto max-h-[74vh] w-auto rounded-xl border border-border bg-white object-contain shadow-soft"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-6 py-3 text-xs text-muted-foreground">
                <span className="notranslate font-bold text-primary" translate="no">
                  {previewCert.registrationLabel}: {previewCert.registrationNumber}
                </span>
                <span>NOVASPARK AGRI EXIM LLP • Verified Statutory Credential</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
