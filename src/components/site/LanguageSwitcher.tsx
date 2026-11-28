import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouterState } from "@tanstack/react-router";
import { Check, ChevronDown, Globe2, Loader2, RotateCcw, Search, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { getSavedLanguage, translatePageTo } from "@/lib/dom-translator";
import { LANGUAGES, type LanguageItem } from "@/lib/languages";
import { cn } from "@/lib/utils";

/**
 * Custom searchable global language explorer that translates the entire
 * NOVASPARK site smoothly across routes without breaking React DOM nodes.
 */
export function LanguageSwitcher() {
  const searchRef = useRef<HTMLInputElement | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCode, setActiveCode] = useState<string>("en");
  const [translating, setTranslating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const saved = getSavedLanguage();
    if (saved && saved !== "en") {
      setActiveCode(saved);
      setTranslating(true);
      void translatePageTo(saved)
        .catch(() => {})
        .finally(() => setTranslating(false));
    }
  }, []);

  // Re-apply translation seamlessly whenever navigating to another route
  useEffect(() => {
    if (!mounted || activeCode === "en") return;
    const timer = window.setTimeout(() => {
      void translatePageTo(activeCode).catch(() => {});
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, activeCode, mounted]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => searchRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open]);

  const popularLanguages = useMemo(() => LANGUAGES.filter((l) => l.popular), []);

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.native.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q) ||
        (l.keywords && l.keywords.toLowerCase().includes(q)),
    );
  }, [query]);

  const currentLang = useMemo(
    () => LANGUAGES.find((l) => l.code === activeCode) ?? LANGUAGES[0],
    [activeCode],
  );

  const selectLanguage = async (lang: LanguageItem) => {
    setErrorMsg(null);
    setActiveCode(lang.code);
    setOpen(false);

    if (lang.code === "en") {
      await translatePageTo("en");
      toast.success("Showing original English site");
      return;
    }

    setTranslating(true);
    try {
      await translatePageTo(lang.code);
      toast.success(`Website translated to ${lang.name}`);
    } catch {
      setErrorMsg("Unable to reach translation service right now. Please check your connection and try again.");
      toast.error("Could not translate the page right now. Please try again.");
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div className="notranslate relative inline-flex items-center" translate="no">
      {/* Sleek Navbar Trigger Button */}
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setErrorMsg(null);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Choose website language"
        className={cn(
          "group inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold shadow-xs transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70",
          activeCode !== "en"
            ? "border-gold/60 bg-gold-soft/85 text-primary hover:bg-gold-soft"
            : "border-border bg-background text-primary hover:border-gold hover:bg-gold-soft/45",
        )}
      >
        {translating ? (
          <Loader2 className="size-4 shrink-0 animate-spin text-gold-deep" />
        ) : (
          <Globe2 className="size-4 shrink-0 text-ocean transition-transform duration-300 group-hover:rotate-12" />
        )}
        <span className="hidden max-w-[110px] truncate sm:inline">
          {translating ? "Translating…" : activeCode === "en" ? "Language" : (currentLang?.name ?? "Translated")}
        </span>
        <ChevronDown className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:text-primary" />
      </button>

      {/* Searchable Language Explorer Modal */}
      {mounted &&
        open &&
        createPortal(
          <div
            className="notranslate fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            translate="no"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lang-dialog-title"
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-primary/55 backdrop-blur-sm transition-opacity"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Modal Container */}
            <div className="fade-up relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:rounded-3xl">
              {/* Top Navy Accent Header */}
              <div className="border-b border-border bg-hero-mesh px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      <Sparkles className="size-3 text-gold-deep" /> Global Trade Accessibility
                    </span>
                    <h2 id="lang-dialog-title" className="mt-2 text-xl font-extrabold text-primary sm:text-2xl">
                      Explore NOVASPARK in Your Language
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      Search and select any language below to translate the entire website immediately.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close language selector"
                    className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-background/90 text-primary transition-colors hover:border-gold hover:bg-gold-soft"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                {/* Live Search Bar */}
                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && filteredLanguages.length === 1 && filteredLanguages[0]) {
                        void selectLanguage(filteredLanguages[0]);
                      }
                    }}
                    placeholder="Search language, script, or country (e.g. Arabic, Spanish, China, Dubai, 한국어)…"
                    className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-10 text-sm font-medium text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        searchRef.current?.focus();
                      }}
                      aria-label="Clear language search"
                      className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-surface hover:text-primary"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Scrollable Languages Area */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                {/* Popular Markets Pills (shown when search is empty) */}
                {!query.trim() && (
                  <div className="mb-6">
                    <div className="mb-2.5 flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-deep">
                        Popular Global Trade Languages
                      </p>
                      {activeCode !== "en" && (
                        <button
                          type="button"
                          onClick={() => void selectLanguage(LANGUAGES[0]!)}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:text-gold-deep"
                        >
                          <RotateCcw className="size-3" /> Reset to English
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {popularLanguages.map((lang) => {
                        const isSelected = lang.code === activeCode;
                        return (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => void selectLanguage(lang)}
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150",
                              isSelected
                                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                                : "border-border bg-surface text-primary hover:border-gold hover:bg-gold-soft/75",
                            )}
                          >
                            {isSelected && <Check className="size-3 text-gold" />}
                            <span>{lang.name}</span>
                            {lang.code !== "en" && (
                              <span
                                className={cn(
                                  "text-[11px]",
                                  isSelected ? "text-primary-foreground/75" : "text-muted-foreground",
                                )}
                              >
                                · {lang.native}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Full Searchable Multi-Column Grid */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      {query.trim()
                        ? `Matching Languages (${filteredLanguages.length})`
                        : `All Supported Languages (${LANGUAGES.length})`}
                    </p>
                  </div>

                  {filteredLanguages.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-10 text-center">
                      <Globe2 className="mx-auto size-8 text-muted-foreground/70" />
                      <p className="mt-3 text-sm font-bold text-primary">No languages match &ldquo;{query}&rdquo;</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Try searching by language name (e.g., French, Arabic) or country.
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="mt-4 cursor-pointer text-xs font-bold text-gold-deep hover:underline"
                      >
                        Show all languages
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:grid-cols-3">
                      {filteredLanguages.map((lang) => {
                        const isSelected = lang.code === activeCode;
                        return (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => void selectLanguage(lang)}
                            className={cn(
                              "group flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150",
                              isSelected
                                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                                : "border-border/80 bg-background hover:border-gold hover:bg-gold-soft/45",
                            )}
                          >
                            <div className="min-w-0">
                              <p
                                className={cn(
                                  "truncate text-xs font-bold",
                                  isSelected ? "text-white" : "text-primary group-hover:text-gold-deep",
                                )}
                              >
                                {lang.name}
                              </p>
                              <p
                                className={cn(
                                  "truncate text-[11px]",
                                  isSelected ? "text-primary-foreground/80" : "text-muted-foreground",
                                )}
                              >
                                {lang.native}
                              </p>
                            </div>
                            {isSelected && <Check className="size-4 shrink-0 text-gold" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Status */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-6 py-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      errorMsg ? "bg-destructive" : translating ? "animate-pulse bg-gold" : "bg-leaf",
                    )}
                  />
                  {errorMsg
                    ? errorMsg
                    : translating
                      ? `Translating website into ${currentLang?.name ?? activeCode}…`
                      : activeCode === "en"
                        ? "Instant full-site translation ready"
                        : `Currently viewing in ${currentLang?.name ?? activeCode}`}
                </span>
                <span>{LANGUAGES.length}+ World Languages</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
