// Central business details. Replace null values once confirmed — empty values are hidden on the site.
export const siteConfig = {
  name: "NOVASPARK",
  legalName: "NOVASPARK AGRI EXIM LLP",
  url: "https://novasparkagriexim.com",
  brochureUrl: "/novaspark-brochure.pdf",
  brochureFilename: "NOVASPARK-Agri-Exim-Brochure.pdf",
  tagline: "Fresh Produce. Global Connections.",
  description:
    "NOVASPARK AGRI EXIM LLP is an APEDA-registered Indian fresh produce exporter and wholesale supplier of raw green banana, pomegranate, red onion, and green chilli across India and global markets.",
  contact: {
    address: "160, Bhakti Nagar, W 630, ORI - 393145, Amletha, Nandod, Narmada (Gujarat) India" as
      string | null,
    email: "novasparkagriexim@gmail.com" as string | null,
    phone: "+91 83203 27722" as string | null,
    whatsapp: "+91 83203 27722" as string | null,
    hours: null as string | null, // [ADD BUSINESS HOURS LATER]
  },
};

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello NOVASPARK AGRI EXIM LLP, I would like to enquire about your fresh produce exports.";

/** Build an official wa.me enquiry URL using the configured WhatsApp number. */
export function getWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE): string | null {
  const raw = siteConfig.contact.whatsapp ?? siteConfig.contact.phone;
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
