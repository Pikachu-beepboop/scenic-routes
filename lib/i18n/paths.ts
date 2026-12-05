// Sprach-Präfix in Adressen (Issue #40): /de/…, /en/…, /ru/…
//
// Regel: Im App-Code werden interne Pfade OHNE Präfix gebaut ("/explore",
// routeHref(route), "/login?redirect=/plan" …). Den Präfix setzen erst
//   - <Link> und useRouter() aus lib/i18n/navigation.tsx (Client) bzw.
//   - localePath(lang, path) (Server, Supabase-Redirects, window.location).
// usePathname() aus lib/i18n/navigation.tsx liefert den Pfad ebenfalls ohne
// Präfix, damit Vergleiche wie pathname === "/explore" weiter stimmen.
//
// Keine Abhängigkeit auf React/Next – wird auch in middleware.ts (Edge) genutzt.

import type { Language } from "./index";

const LANGS: readonly Language[] = ["de", "en", "ru"];
const FALLBACK: Language = "en";

/** Cookie mit der zuletzt gewählten Sprache (setLang(), Middleware). */
export const LANG_COOKIE = "lang";
export const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 Jahr

/** Adressen, die NIE einen Sprach-Präfix bekommen. */
const UNLOCALIZED_PREFIXES = ["/admin", "/api", "/og", "/_next"];
const UNLOCALIZED_FILES = ["/sitemap.xml", "/robots.txt", "/favicon.ico"];

function splitPath(path: string): { pathname: string; rest: string } {
  const cut = path.search(/[?#]/);
  return cut === -1
    ? { pathname: path, rest: "" }
    : { pathname: path.slice(0, cut), rest: path.slice(cut) };
}

/** Sprache aus dem ersten Pfad-Segment ("/de/explore" → "de"), sonst null. */
export function localeFromPath(path: string): Language | null {
  const first = splitPath(path).pathname.split("/")[1] ?? "";
  return (LANGS as readonly string[]).includes(first) ? (first as Language) : null;
}

/** true für /admin, /api, statische Dateien usw. (bleiben ohne Präfix). */
export function isUnlocalizedPath(path: string): boolean {
  const { pathname } = splitPath(path);
  if (UNLOCALIZED_FILES.includes(pathname)) return true;
  if (UNLOCALIZED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return true;
  // Dateien (Bilder, Schriften …): letztes Segment mit Endung
  const last = pathname.split("/").pop() ?? "";
  return /\.[a-z0-9]+$/i.test(last);
}

/** Entfernt einen vorhandenen Sprach-Präfix: "/de/explore?x=1" → "/explore?x=1". */
export function stripLocale(path: string): string {
  const { pathname, rest } = splitPath(path);
  const lang = localeFromPath(pathname);
  if (!lang) return path;
  const stripped = pathname.slice(lang.length + 1) || "/";
  return stripped + rest;
}

/**
 * Interner Pfad → Adresse mit Sprach-Präfix.
 *   localePath("de", "/explore?q=1") → "/de/explore?q=1"
 *   localePath("de", "/")            → "/de"
 * Unverändert bleiben: externe/relative Links ("https://…", "#id", "mailto:"),
 * Pfade, die schon einen Präfix haben, und /admin, /api, Dateien.
 */
export function localePath(lang: Language, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (localeFromPath(path) || isUnlocalizedPath(path)) return path;
  const { pathname, rest } = splitPath(path);
  return `/${lang}${pathname === "/" ? "" : pathname}${rest}`;
}

/** Dieselbe Seite in einer anderen Sprache: "/de/explore?x=1" → "/en/explore?x=1". */
export function switchLocalePath(lang: Language, path: string): string {
  return localePath(lang, stripLocale(path));
}

/**
 * Sprache aus Cookie bzw. Accept-Language wählen (Reihenfolge: Cookie →
 * Browser-Sprache nach q-Wert → Englisch).
 */
export function pickLanguage(cookieValue: string | undefined | null, acceptLanguage: string | null): Language {
  if (cookieValue && (LANGS as readonly string[]).includes(cookieValue)) return cookieValue as Language;
  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(",")
      .map((part, index) => {
        const [tag, ...params] = part.trim().split(";");
        const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
        const quality = q ? Number.parseFloat(q.slice(2)) : 1;
        return { base: tag.trim().toLowerCase().split("-")[0], quality: Number.isFinite(quality) ? quality : 0, index };
      })
      .filter((entry) => entry.base && entry.quality > 0)
      .sort((a, b) => b.quality - a.quality || a.index - b.index);
    for (const entry of ranked) {
      if ((LANGS as readonly string[]).includes(entry.base)) return entry.base as Language;
    }
  }
  return FALLBACK;
}
