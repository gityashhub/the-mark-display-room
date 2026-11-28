import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

const LANG_CODE_RE = /^[a-zA-Z]{2,5}(-[a-zA-Z]{2,4})?$/;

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

async function handleTranslateProxy(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "content-type": "application/json" },
    });
  }
  try {
    const body = (await request.json()) as { targetLang?: unknown; texts?: unknown };
    const targetLang = typeof body.targetLang === "string" ? body.targetLang.trim() : "";
    const texts = Array.isArray(body.texts)
      ? body.texts.filter((t): t is string => typeof t === "string" && t.length > 0 && t.length <= 2500)
      : [];

    if (!LANG_CODE_RE.test(targetLang) || texts.length === 0 || texts.length > 40) {
      return new Response(JSON.stringify({ error: "Invalid translation request" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      });
    }

    const formBody = texts.map((t) => `q=${encodeURIComponent(t)}`).join("&");
    const clients5Url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(targetLang)}`;
    const upstream = await fetch(clients5Url, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: formBody,
    });

    if (upstream.ok) {
      const json = (await upstream.json()) as unknown;
      const translations = extractClients5Array(json);
      if (translations && translations.length === texts.length) {
        return new Response(JSON.stringify({ translations }), {
          status: 200,
          headers: { "content-type": "application/json; charset=utf-8" },
        });
      }
    }

    // Secondary fallback via MyMemory API when Google endpoints throttle
    const fallbackResults = await Promise.all(
      texts.map(async (item) => {
        try {
          const mmRes = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(item)}&langpair=en|${encodeURIComponent(targetLang)}`,
          );
          if (!mmRes.ok) return item;
          const mmJson = (await mmRes.json()) as { responseData?: { translatedText?: string } };
          return mmJson.responseData?.translatedText || item;
        } catch {
          return item;
        }
      }),
    );

    return new Response(JSON.stringify({ translations: fallbackResults }), {
      status: 200,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Translation request failed" }), {
      status: 502,
      headers: { "content-type": "application/json" },
    });
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/api/translate") {
        return await handleTranslateProxy(request);
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
