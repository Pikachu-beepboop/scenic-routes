import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, pickLanguage } from "./lib/i18n/paths";

// Sprach-Weiterleitung (Issue #40).
//
// Jede Seite liegt unter /de, /en oder /ru. Adressen OHNE Präfix ("/",
// "/explore", "/routes/road-to-hana", "/routedetail/<id>" …) werden auf
// dieselbe Seite mit Präfix umgeleitet, Query-Parameter bleiben erhalten.
// Sprache: Cookie "lang" → Accept-Language → Englisch.
//
// Adressen MIT Präfix erreichen diese Funktion gar nicht (siehe matcher) und
// werden deshalb nie auf eine andere Sprache umgeleitet – wichtig für Google.
// Ebenfalls ausgenommen: /admin, /api, /_next, /og, sitemap.xml, robots.txt
// und alle Dateien mit Endung (Bilder, Schriften, favicon …).
//
// Warum middleware.ts und nicht proxy.ts: In Next.js 16 läuft proxy.ts
// immer in der Node.js-Runtime (Segment-Config "runtime" ist dort verboten).
// Cloudflare Pages (@cloudflare/next-on-pages) kann nur Edge-Funktionen
// ausführen. middleware.ts ist in Next.js 16 zwar als "deprecated" markiert,
// läuft aber weiterhin in der Edge-Runtime und funktioniert dort.
// Umstellen auf proxy.ts erst, wenn das Deployment Node.js unterstützt
// (z. B. Wechsel auf @opennextjs/cloudflare).

const LEGACY_ROUTEDETAIL = /^\/routedetail\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i;

export function middleware(request: NextRequest) {
  const lang = pickLanguage(request.cookies.get(LANG_COOKIE)?.value, request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  // Alte Adresse /routedetail/<id> direkt auf /<lang>/routes/<id> – die
  // Routenseite leitet von dort per 308 auf den Slug um (inkl. Query).
  const legacy = url.pathname.match(LEGACY_ROUTEDETAIL);
  const path = legacy ? `/routes/${legacy[1]}` : url.pathname;
  url.pathname = `/${lang}${path === "/" ? "" : path}`;

  // 307: Ziel hängt von Cookie/Browser-Sprache ab, darf also nicht dauerhaft
  // gecacht werden.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Cookie, Accept-Language");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: [
    // Alles außer: Sprach-Präfix, /admin, /api, Next-Interna, /og, sitemap,
    // robots, favicon und Dateien mit Endung.
    "/((?!(?:de|en|ru)(?:/|$)|admin(?:/|$)|api(?:/|$)|_next/|og/|sitemap\\.xml|robots\\.txt|favicon\\.ico|.*\\.[A-Za-z0-9]+$).*)",
  ],
};
