import { siteConfig } from "@/config/site";

export const SITE_URL = siteConfig.url;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;
const ALTERNATE_OG_LOCALES = ["en_US", "en_GB", "en_AE", "en_SG"] as const;

type SeoHeadOptions = {
  title: string;
  description: string;
  path: string;
  keywords: string;
  ogType?: "website" | "article";
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function buildSeoHead({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = "Fresh Indian raw green bananas, red pomegranates, red onions, and green chillies for wholesale export by NOVASPARK AGRI EXIM LLP",
  jsonLd,
}: SeoHeadOptions) {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;
  const socialTitle = ogTitle ?? title;
  const socialDesc = ogDescription ?? description;

  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { property: "og:site_name", content: siteConfig.legalName },
      { property: "og:locale", content: "en_IN" },
      ...ALTERNATE_OG_LOCALES.map((locale) => ({
        property: "og:locale:alternate",
        content: locale,
      })),
      { property: "og:type", content: ogType },
      { property: "og:url", content: canonicalUrl },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDesc },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: ogImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: socialDesc },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: ogImageAlt },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      { rel: "alternate", hrefLang: "en", href: canonicalUrl },
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl },
    ],
    scripts: ldArray.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.legalName,
    alternateName: ["NOVASPARK", "NOVASPARK Agri Exim"],
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    image: DEFAULT_OG_IMAGE,
    description:
      "APEDA-registered and FSSAI-licensed Indian agricultural exporter and wholesale supplier of fresh raw green banana, Bhagwa pomegranate, red onion, and green chilli across India and global markets.",
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "160, Bhakti Nagar, W 630, ORI - 393145, Amletha, Nandod",
      addressLocality: "Narmada",
      addressRegion: "Gujarat",
      postalCode: "393145",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Middle East" },
      { "@type": "Place", name: "Europe" },
      { "@type": "Place", name: "Southeast Asia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "APEDA RCMC",
        value: "RCMC/APEDA/34344/2026-2027",
      },
      {
        "@type": "PropertyValue",
        propertyID: "FSSAI Central License",
        value: "10726997001138",
      },
      {
        "@type": "PropertyValue",
        propertyID: "DGFT IEC",
        value: "ABAFN3333N",
      },
      {
        "@type": "PropertyValue",
        propertyID: "DPIIT Startup India",
        value: "DIPP280591",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      contactType: "sales",
      availableLanguage: ["English", "Hindi", "Gujarati", "Arabic"],
      areaServed: "Worldwide",
    },
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: siteConfig.legalName,
    alternateName: "NOVASPARK Fresh Produce Export",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}
