import { cn } from "@/lib/utils";

interface BrandWordmarkProps {
  variant?: "header" | "footer";
}

/**
 * Renders the NOVASPARK AGRI EXIM wordmark styled to match the brand logo:
 * bold navy/white "NOV" + amber-orange stylized "A" with curved swoosh + "SPARK",
 * above wide-tracked amber-gold "AGRI EXIM" flanked by tapered horizontal bars.
 */
export function BrandWordmark({ variant = "header" }: BrandWordmarkProps) {
  const isFooter = variant === "footer";

  return (
    <div className="notranslate flex flex-col items-stretch" translate="no">
      <div
        className={cn(
          "flex items-baseline font-['Montserrat',var(--font-display)] font-black uppercase leading-[0.82] tracking-[0.03em]",
          isFooter ? "text-xl text-white sm:text-2xl" : "text-base text-[#081E47] sm:text-lg xl:text-[20px]",
        )}
      >
        <span>NOV</span>
        <span
          aria-hidden="true"
          className="relative mx-[0.02em] inline-block h-[0.74em] w-[0.82em] align-baseline"
        >
          {/* Exact stylized "A" traced from the NOVASPARK logo */}
          <svg
            viewBox="0 0 94 85"
            className="block h-full w-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Upper orange A (flat top, left leg & upper-right leg above swoosh) */}
            <path
              d="M41 0H54L69 27C64 29 60 30 56 31L48 17C37 35 27 45 15 53L41 0Z"
              fill="#F58B18"
            />
            {/* Lower-right orange leg below the swoosh */}
            <path
              d="M60 42C66 39 71 37 75 36L94 85H80L60 42Z"
              fill="#F58B18"
            />
            {/* Curved swoosh from bottom-left baseline foot up to sharp tip */}
            <path
              d="M0 85H21C34 59 58 40 90 25C56 33 26 49 2 70L0 85Z"
              fill={isFooter ? "#FFFFFF" : "#081E47"}
            />
          </svg>
        </span>
        <span className="sr-only">A</span>
        <span>SPARK</span>
      </div>

      <div
        className={cn(
          "flex items-center gap-1.5",
          isFooter ? "mt-[3px]" : "mt-[2px]",
        )}
      >
        <span
          aria-hidden="true"
          className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-transparent to-[#F4AE19]"
        />
        <span
          className={cn(
            "font-['Montserrat',var(--font-display)] font-extrabold uppercase leading-none tracking-[0.26em]",
            isFooter
              ? "text-[11px] text-[#F7B924]"
              : "text-[9px] text-[#E69D0E] sm:text-[10px]",
          )}
        >
          AGRI EXIM
        </span>
        <span
          aria-hidden="true"
          className="h-[2px] flex-1 rounded-full bg-gradient-to-l from-transparent to-[#F4AE19]"
        />
      </div>
    </div>
  );
}

