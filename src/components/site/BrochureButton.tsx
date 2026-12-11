import { FileDown } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Global floating Company Brochure button positioned opposite WhatsApp
 * so visitors on any page or scroll depth can open or save the brochure PDF.
 */
export function BrochureButton() {
  return (
    <a
      href={siteConfig.brochureUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open NOVASPARK Company Brochure PDF"
      className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-gold/60 bg-primary pl-2 pr-3.5 text-primary-foreground shadow-lift ring-2 ring-white/90 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-primary/95 active:scale-95 sm:bottom-6 sm:left-6 sm:h-12 sm:pl-2.5 sm:pr-4"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-primary shadow-xs transition-transform duration-300 group-hover:scale-105 sm:size-8">
        <FileDown className="size-4" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-xs font-extrabold tracking-wide text-white sm:text-[13px]">
          <span className="sm:hidden">Brochure</span>
          <span className="hidden sm:inline">Company Brochure</span>
        </span>
        <span className="mt-0.5 hidden text-[9px] font-bold uppercase tracking-widest text-gold sm:block">
          PDF Profile
        </span>
      </span>
    </a>
  );
}
