const STORAGE_LANG_KEY = "novaspark_lang_v1";
const CACHE_PREFIX = "novaspark_tr_v1_";
const RTL_LANGS = new Set(["ar", "iw", "he", "fa", "ur", "ps", "sd", "ku"]);
const SKIP_SELECTOR = ".notranslate, [translate='no'], script, style, noscript, svg, code, pre, textarea, iframe";
const NON_TRANSLATABLE_RE = /^[\d\s.,%+\-/:©•·—–|()[\]]+$/;

const originalTextMap = new WeakMap<Text, string>();
const originalPlaceholderMap = new WeakMap<Element, string>();
const memoryCache = new Map<string, Map<string, string>>();
let originalDocumentTitle: string | null = null;
let currentTargetLang = "en";
let isApplyingDom = false;
let activeObserver: MutationObserver | null = null;
let debounceTimer: number | null = null;

function normalizeApiLang(code: string): string {
  if (code === "iw") return "he";
  if (code === "jw") return "jv";
  return code;
}

function getLangCache(lang: string): Map<string, string> {
  let map = memoryCache.get(lang);
  if (map) return map;

  map = new Map<string, string>();
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(`${CACHE_PREFIX}${lang}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        for (const [k, v] of Object.entries(parsed)) {
          map.set(k, v);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }
  memoryCache.set(lang, map);
  return map;
}

function persistLangCache(lang: string, map: Map<string, string>) {
  if (typeof window === "undefined") return;
  try {
    const entries = Array.from(map.entries()).slice(-500);
    window.localStorage.setItem(`${CACHE_PREFIX}${lang}`, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota issues
  }
}

export function getSavedLanguage(): string {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(STORAGE_LANG_KEY) || "en";
  } catch {
    return "en";
  }
}

function saveLanguage(lang: string) {
  if (typeof window === "undefined") return;
  try {
    if (lang === "en") {
      window.localStorage.removeItem(STORAGE_LANG_KEY);
    } else {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    }
  } catch {
    // Ignore storage issues
  }
}

function extractClients5Array(payload: unknown): string[] | null {
  if (!Array.isArray(payload)) return null;
  const out: string[] = [];
  for (const item of payload) {
    if (typeof item === "string") {
      out.push(item);
    } else if (Array.isArray(item) && typeof item[0] === "string") {
      out.push(item[0]);
    } else {
      return null;
    }
  }
  return out;
}

async function translateBatch(targetLang: string, items: string[]): Promise<string[]> {
  if (items.length === 0) return [];
  const apiLang = normalizeApiLang(targetLang);

  // Attempt 1: Direct CORS-enabled multi-query request to Google clients5 endpoint
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    const formBody = items.map((t) => `q=${encodeURIComponent(t)}`).join("&");
    const res = await fetch(
      `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(apiLang)}`,
      {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: formBody,
        signal: controller.signal,
      },
    );
    window.clearTimeout(timer);
    if (res.ok) {
      const json = (await res.json()) as unknown;
      const translations = extractClients5Array(json);
      if (translations && translations.length === items.length) {
        return translations;
      }
    }
  } catch {
    // Fall through to same-origin server proxy
  }

  // Attempt 2: Same-origin server proxy (/api/translate) with Google + MyMemory fallback
  const proxyRes = await fetch("/api/translate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ targetLang: apiLang, texts: items }),
  });
  if (!proxyRes.ok) {
    throw new Error(`Translation request failed (${proxyRes.status})`);
  }
  const proxyJson = (await proxyRes.json()) as { translations?: string[] };
  if (!Array.isArray(proxyJson.translations) || proxyJson.translations.length !== items.length) {
    throw new Error("Invalid translation payload");
  }
  return proxyJson.translations;
}

function collectTranslatableTargets() {
  const textEntries: { node: Text; lead: string; core: string; trail: string }[] = [];
  const placeholderEntries: { el: Element; core: string }[] = [];

  if (typeof document === "undefined" || !document.body) {
    return { textEntries, placeholderEntries };
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      const raw = originalTextMap.get(node as Text) ?? node.nodeValue ?? "";
      const core = raw.trim();
      if (!core || core.length < 2 || NON_TRANSLATABLE_RE.test(core)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    let original = originalTextMap.get(textNode);
    if (original === undefined) {
      original = textNode.nodeValue ?? "";
      originalTextMap.set(textNode, original);
    }
    const leadMatch = original.match(/^\s*/)?.[0] ?? "";
    const trailMatch = original.match(/\s*$/)?.[0] ?? "";
    const core = original.trim();
    textEntries.push({ node: textNode, lead: leadMatch, core, trail: trailMatch });
    current = walker.nextNode();
  }

  const inputs = document.body.querySelectorAll("input[placeholder], textarea[placeholder]");
  for (const el of Array.from(inputs)) {
    if (el.closest(SKIP_SELECTOR)) continue;
    let original = originalPlaceholderMap.get(el);
    if (original === undefined) {
      original = el.getAttribute("placeholder") ?? "";
      originalPlaceholderMap.set(el, original);
    }
    const core = original.trim();
    if (core && !NON_TRANSLATABLE_RE.test(core)) {
      placeholderEntries.push({ el, core });
    }
  }

  return { textEntries, placeholderEntries };
}

export function restoreOriginalEnglish() {
  currentTargetLang = "en";
  saveLanguage("en");
  stopTranslationObserver();

  if (typeof document === "undefined" || !document.body) return;

  isApplyingDom = true;
  try {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const textNode = node as Text;
      const orig = originalTextMap.get(textNode);
      if (orig !== undefined && textNode.nodeValue !== orig) {
        textNode.nodeValue = orig;
      }
      node = walker.nextNode();
    }

    const inputs = document.body.querySelectorAll("input[placeholder], textarea[placeholder]");
    for (const el of Array.from(inputs)) {
      const orig = originalPlaceholderMap.get(el);
      if (orig !== undefined && el.getAttribute("placeholder") !== orig) {
        el.setAttribute("placeholder", orig);
      }
    }

    if (originalDocumentTitle !== null) {
      document.title = originalDocumentTitle;
    }

    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  } finally {
    isApplyingDom = false;
  }
}

export async function translatePageTo(targetLang: string): Promise<void> {
  if (typeof document === "undefined") return;

  if (targetLang === "en") {
    restoreOriginalEnglish();
    return;
  }

  currentTargetLang = targetLang;
  saveLanguage(targetLang);

  if (originalDocumentTitle === null) {
    originalDocumentTitle = document.title;
  }

  const cache = getLangCache(targetLang);
  const { textEntries, placeholderEntries } = collectTranslatableTargets();

  const uniqueUncached = new Set<string>();
  for (const item of textEntries) {
    if (!cache.has(item.core)) uniqueUncached.add(item.core);
  }
  for (const item of placeholderEntries) {
    if (!cache.has(item.core)) uniqueUncached.add(item.core);
  }
  if (originalDocumentTitle && !cache.has(originalDocumentTitle)) {
    uniqueUncached.add(originalDocumentTitle);
  }

  // Group uncached strings into ~20-item / ~1500-char batches and translate in parallel
  const uncachedList = Array.from(uniqueUncached);
  if (uncachedList.length > 0) {
    const batches: string[][] = [];
    let batch: string[] = [];
    let batchLen = 0;

    for (const s of uncachedList) {
      if (batch.length >= 20 || (batch.length > 0 && batchLen + s.length > 1500)) {
        batches.push(batch);
        batch = [];
        batchLen = 0;
      }
      batch.push(s);
      batchLen += s.length;
    }
    if (batch.length > 0) batches.push(batch);

    const translatedBatches = await Promise.all(batches.map((b) => translateBatch(targetLang, b)));
    batches.forEach((b, bIdx) => {
      const outs = translatedBatches[bIdx] ?? [];
      b.forEach((src, sIdx) => {
        const res = outs[sIdx];
        if (res) cache.set(src, res);
      });
    });

    persistLangCache(targetLang, cache);
  }

  if (currentTargetLang !== targetLang) return;

  isApplyingDom = true;
  try {
    for (const item of textEntries) {
      const tr = cache.get(item.core);
      if (tr) {
        const nextVal = `${item.lead}${tr}${item.trail}`;
        if (item.node.nodeValue !== nextVal) {
          item.node.nodeValue = nextVal;
        }
      }
    }
    for (const item of placeholderEntries) {
      const tr = cache.get(item.core);
      if (tr && item.el.getAttribute("placeholder") !== tr) {
        item.el.setAttribute("placeholder", tr);
      }
    }
    if (originalDocumentTitle) {
      const trTitle = cache.get(originalDocumentTitle);
      if (trTitle) document.title = trTitle;
    }

    document.documentElement.lang = targetLang;
    document.documentElement.dir = RTL_LANGS.has(targetLang) ? "rtl" : "ltr";
  } finally {
    isApplyingDom = false;
  }

  startTranslationObserver();
}

function startTranslationObserver() {
  if (activeObserver || typeof document === "undefined" || !document.body) return;

  activeObserver = new MutationObserver((mutations) => {
    if (isApplyingDom || currentTargetLang === "en") return;
    const hasRelevantAdded = mutations.some(
      (m) =>
        m.type === "childList" &&
        m.addedNodes.length > 0 &&
        !(m.target instanceof Element && m.target.closest(SKIP_SELECTOR)),
    );
    if (!hasRelevantAdded) return;

    if (debounceTimer !== null) window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => {
      if (currentTargetLang !== "en") {
        void translatePageTo(currentTargetLang).catch(() => {});
      }
    }, 180);
  });

  activeObserver.observe(document.body, { childList: true, subtree: true });
}

function stopTranslationObserver() {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
    debounceTimer = null;
  }
}
