import { getWhatsAppUrl } from "@/config/site";

/**
 * Global floating WhatsApp enquiry button scaled cleanly across mobile,
 * tablet, and desktop viewports with safe-area support.
 */
export function WhatsAppButton() {
  const href = getWhatsAppUrl();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire via WhatsApp"
      className="notranslate group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center sm:bottom-6 sm:right-6"
      translate="no"
    >
      <span className="pointer-events-none hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full border border-border bg-card py-1.5 text-xs font-bold text-primary opacity-0 shadow-soft transition-all duration-300 lg:mr-2.5 lg:inline-block lg:group-hover:max-w-44 lg:group-hover:px-3.5 lg:group-hover:opacity-100">
        WhatsApp Enquiry
      </span>
      <span className="grid size-11 place-items-center rounded-full bg-[#25D366] text-white shadow-lift ring-2 ring-white transition-all duration-300 active:scale-95 group-hover:-translate-y-1 group-hover:bg-[#1EBE5D] sm:size-12 lg:size-[52px]">
        <svg viewBox="0 0 32 32" fill="currentColor" className="size-5.5 sm:size-6 lg:size-6.5" aria-hidden="true">
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.54 1.74 6.52L3 29l6.66-1.74A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.02 0-4-.54-5.73-1.56l-.41-.24-3.95 1.03 1.06-3.85-.27-.43A10.58 10.58 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.82-7.94c-.32-.16-1.88-.93-2.17-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.29.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2-.13.61-.37 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </span>
    </a>
  );
}
