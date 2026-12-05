// Zentrale Adresse einer Routenseite (Issue #37): /routes/<slug>.
//
// Der Slug wird in der Datenbank (Spalte routes.slug) einmal erzeugt und
// bleibt danach stabil. Fehlt er (z. B. weil nur die ID bekannt ist), wird
// /routes/<id> verlinkt – die Seite leitet dann per 308 auf den Slug um.
//
// Links auf Routenseiten bekommen weiterhin prefetch={false} (siehe ROUTING.md).
//
// Sprach-Präfix (Issue #40): Ohne `lang` liefert routeHref den internen Pfad
// /routes/<slug> – <Link> und useRouter() aus lib/i18n/navigation.tsx setzen
// den Präfix der aktuellen Sprache davor. Mit `lang` (Server-Code,
// Umleitungen) kommt die fertige Adresse /<lang>/routes/<slug> zurück.

import { localePath } from "./i18n/paths";
import type { Language } from "./i18n";

export type RouteHrefInput = { id: string; slug?: string | null };

export function routeHref(route: RouteHrefInput | string, query?: string, lang?: Language): string {
  const key =
    typeof route === "string"
      ? route
      : (typeof route.slug === "string" && route.slug.trim()) || route.id;
  const suffix = query ? (query.startsWith("?") ? query : `?${query}`) : "";
  const path = `/routes/${encodeURIComponent(key)}${suffix}`;
  return lang ? localePath(lang, path) : path;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** true, wenn der Adress-Parameter eine Datenbank-ID (UUID) statt eines Slugs ist. */
export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

export type SearchParams = Record<string, string | string[] | undefined>;

/**
 * Query-Parameter (z. B. ?from=/plan…) für Umleitungen erhalten.
 * `omit`: Namen der dynamischen Segmente ("slug", "id") – die Edge-Runtime
 * reicht sie zusätzlich in searchParams durch, in die Ziel-URL gehören sie nicht.
 */
export function toQueryString(searchParams: SearchParams, omit: string[] = []): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (omit.includes(key)) continue;
    if (Array.isArray(value)) value.forEach((v) => query.append(key, v));
    else if (value !== undefined) query.append(key, value);
  }
  const text = query.toString();
  return text ? `?${text}` : "";
}
