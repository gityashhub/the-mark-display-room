# SEO Architecture & Launch Guide — NOVASPARK AGRI EXIM LLP

Domain: **`https://novasparkagriexim.com`**  
Stack: **TanStack Start + Nitro SSR** (pre-configured for Cloudflare Workers Edge)

---

## 1. What Was Implemented (On-Page, Technical & Speed SEO)

### A. Content Depth: 14 Indexable SEO Routes
1. **6 Core Pages:** `/`, `/products`, `/certifications`, `/gallery`, `/about`, `/contact`
2. **4 Dedicated Product Landing Pages (`src/routes/products/$slug.tsx`):**
   - `/products/raw-banana` — Raw Banana Exporter India (Unripe Green / Grand Nain Cavendish)
   - `/products/pomegranate` — Pomegranate Exporter India (Bhagwa Variety)
   - `/products/red-onion` — Red Onion Exporter India (Nashik & Gujarat Onions)
   - `/products/green-chilli` — Green Chilli Exporter India (G4 & Teja Grades)
   - Each includes pan-India sourcing belts, grading & varieties, packaging/shipping modes, seasonal supply window, crop gallery photos, buyer FAQs (`FAQPage` schema), WhatsApp CTA, and quote link.
3. **Export Guides Hub & 3 Importer Articles (`src/routes/guides/index.tsx`, `src/routes/guides/$slug.tsx`):**
   - `/guides` — Trade Resources index (linked from footer)
   - `/guides/indian-fresh-produce-export-process` — Compliance (APEDA, FSSAI, IEC), Grading & Dispatch
   - `/guides/export-packaging-and-cold-chain-standards` — Cartons, Mesh Bags & Reefer Cold-Chain Guide
   - `/guides/indian-harvest-calendar-raw-banana-onion-pomegranate-chilli` — India Harvest & Sourcing Calendar

### B. Crawlability, Sitemap & Web Manifest
- **`public/sitemap.xml`**: Lists all **14 canonical URLs** (`/`, `/products`, 4 product pages, `/certifications`, `/gallery`, `/guides`, 3 export guides, `/about`, `/contact`).
- **`public/robots.txt`**: Explicitly allows `Googlebot`, `Bingbot`, `Twitterbot`, `facebookexternalhit`, and `*`, and declares `Sitemap: https://novasparkagriexim.com/sitemap.xml`.
- **`public/site.webmanifest`**: Provides PWA/mobile icon metadata (`#0f2342` theme color and `/favicon.png`).
- **`src/routes/__root.tsx`**: Sets global `robots` directives (`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`), `theme-color`, `<html lang="en">`, and manifest link.

### C. Canonical URLs, International Targeting & Open Graph
- **`src/lib/seo.ts`**: Centralized `buildSeoHead()` helper outputting for every route:
  - Unique `<title>`, `<meta name="description">`, and `<meta name="keywords">`
  - `<link rel="canonical" href="https://novasparkagriexim.com/..." />`
  - `hreflang="en"` and `hreflang="x-default"` pointing to the canonical URL for global English searchers
  - Open Graph tags (`og:site_name`, `og:locale: en_IN`, `og:locale:alternate` for `en_US`, `en_GB`, `en_AE`, `en_SG`, `og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `1200×630` dimensions)
  - Full Twitter / X card tags (`summary_large_image`)
- **`public/og-cover.jpg`**: Dedicated `1200×630` (`133.4 KB`) social preview banner so sharing any link on **WhatsApp, LinkedIn, Facebook, or X** displays a crisp produce showcase card.

### D. Rich Results–Safe Schema.org Structured Data (JSON-LD)
Structured data avoids invalid consumer-retail triggers (such as retail `Product` snippets without fixed numeric prices or academic `EducationalOccupationalCredential` types) so Google Rich Results validates cleanly:

| Route | Schema Types Included |
| :--- | :--- |
| `/` (`src/routes/index.tsx`) | `WholesaleStore` (with verified `PropertyValue` identifiers), `WebSite`, `FAQPage` |
| `/products` (`src/routes/products/index.tsx`) | `CollectionPage` + `ItemList` of `ListItem` + `BreadcrumbList` |
| `/products/$slug` (`src/routes/products/$slug.tsx`) | `WebPage` + `FAQPage` + `BreadcrumbList` |
| `/guides` & `/guides/$slug` | `CollectionPage` / `Article` + `BreadcrumbList` |
| `/certifications` | `BreadcrumbList` |
| `/gallery`, `/about`, `/contact` | `ImageGallery` / `AboutPage` / `ContactPage` + `BreadcrumbList` |

- **Verified Credential Identifiers in `buildOrganizationSchema()` (`src/lib/seo.ts`):**
  - APEDA RCMC: `RCMC/APEDA/34344/2026-2027`
  - FSSAI Central License: `10726997001138`
  - DGFT IEC: `ABAFN3333N`
  - DPIIT Startup India: `DIPP280591`

### E. Core Web Vitals & Image Speed Optimization
- Oversized assets compressed while preserving visual crispness:
  - `src/assets/hero-produce.jpg`: `699.1 KB` → **`169.2 KB`** (`fetchPriority="high"`, `decoding="async"` on hero `<img>`)
  - `src/assets/logistics.jpg`: `547.1 KB` → **`182.7 KB`**
  - `src/assets/pomegranate.jpg`: `533.6 KB` → **`202.7 KB`**
  - `src/assets/onion.jpg`: `510.7 KB` → **`154.2 KB`**
  - `src/assets/chilli.jpg`: `434.9 KB` → **`129.8 KB`**
- Below-the-fold product, gallery, and certification images use `loading="lazy"` and `decoding="async"` inside fixed `aspect-*` containers to eliminate layout shift (CLS).

---

## 2. Verification Commands

Run these anytime after editing routes, SEO metadata, or public files:

```sh
npx tsc --noEmit
npx vitest run
npm run build
```

Automated tests in **`src/test/seo.test.ts`** and **`src/test/app-routing.test.tsx`** verify canonical tags, `hreflang`, `og:image`, `og:locale:alternate`, credential identifiers in JSON-LD, all 14 `public/sitemap.xml` URLs, `public/robots.txt`, and dynamic route matching.

---

## 3. Post-Launch Off-Page SEO Checklist (Required Outside Code)

A brand-new `.com` domain takes time to build authority. These external steps drive rankings and verify rich snippets live:

1. **Google Search Console (`search.google.com/search-console`)**
   - Add property **`https://novasparkagriexim.com`** (DNS TXT verification on Cloudflare takes ~1 minute).
   - Submit sitemap: **`https://novasparkagriexim.com/sitemap.xml`**.
   - Request indexing for `/`, `/products/raw-banana`, `/products/pomegranate`, `/products/red-onion`, `/products/green-chilli`, and `/guides`.
2. **Verify Live Rich Results & Previews After Deploy**
   - Run Google's **Rich Results Test** (`search.google.com/test/rich-results`) and **Schema Markup Validator** on `https://novasparkagriexim.com/` and `https://novasparkagriexim.com/products/red-onion`.
   - Test Open Graph cards on **Meta Sharing Debugger** (`developers.facebook.com/tools/debug/`) and **LinkedIn Post Inspector** (`linkedin.com/post-inspector/`).
3. **Google Business Profile (`business.google.com`)**
   - Create a verified profile for **NOVASPARK AGRI EXIM LLP** at your registered office (`Amletha, Nandod, Narmada, Gujarat 393145`), linking `https://novasparkagriexim.com` and `+91 83203 27722`.
4. **High-Trust Export Directory Backlinks**
   - Add `https://novasparkagriexim.com` to **APEDA**, **Startup India (`DIPP280591`)**, **FIEO**, **LinkedIn Company Page**, **IndiaMART**, and **TradeIndia**.
5. **Regional Landing Pages (Optional Future Expansion)**
   - If you later target specific regions with dedicated buyer specs/Incoterms (e.g., `/ae/` for UAE/GCC or `/eu/` for Europe), add country-specific `hreflang` pairs (`en-ae`, `en-gb`, etc.) alongside localized copy.
