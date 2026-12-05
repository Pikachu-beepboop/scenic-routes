import { cache } from "react";
import { supabasePublic, withTimeout } from "./supabase";
import { SITE_NAME, SITE_URL, absoluteSiteUrl } from "./seo";
import { isUuid, routeHref } from "./routeHref";
import { translate, type Language } from "./i18n";

// Serverseitige Helfer für /routes/[slug] (Issue #34, Block 2 + 6; Issue #37):
// Route laden, Metadaten-Texte bauen, JSON-LD erzeugen.
//
// Sprache (Issue #40): die Sprache der Adresse (/de, /en, /ru). Texte kommen –
// wie in RouteDetailClient (localizedRouteText) – aus der Spalte <feld>_<lang>,
// Fallback Englisch, dann Deutsch, dann die alte Spalte ohne Endung.

export type RouteRow = Record<string, unknown> & { id: string };

export type RouteLoadResult =
  | { status: "ok"; route: RouteRow }
  | { status: "missing" }
  | { status: "error" };

/**
 * Lädt eine Route genau einmal pro Request. `cache()` sorgt dafür, dass
 * generateMetadata() und die Seite selbst sich dieselbe Abfrage teilen.
 *
 * `key` ist der Slug aus der Adresse (/routes/<slug>) – oder eine UUID, dann
 * wird per ID gesucht (alte Links, Fallback-Links ohne Slug; die Seite leitet
 * anschließend auf den Slug um).
 *
 * - "missing": es gibt keine Route mit diesem Slug / dieser ID -> 404
 * - "error":   Supabase nicht erreichbar / Timeout -> Seite fällt auf das
 *              bisherige Laden im Browser zurück, statt fälschlich 404 zu melden
 */
export const loadRoute = cache(async (key: string): Promise<RouteLoadResult> => {
  const column = isUuid(key) ? "id" : "slug";
  try {
    const { data, error } = await withTimeout(
      supabasePublic.from("routes").select("*").eq(column, key).maybeSingle(),
      10000
    );
    if (error) {
      // 22P02 = "invalid input syntax for type uuid" -> diese Route gibt es nicht
      if (error.code === "22P02") return { status: "missing" };
      console.error("routes: loadRoute failed:", error);
      return { status: "error" };
    }
    if (!data) return { status: "missing" };
    return { status: "ok", route: data as RouteRow };
  } catch (err) {
    console.error("routes: loadRoute failed:", err);
    return { status: "error" };
  }
});

/** Liefert einen sauberen String oder "" (auch für "NULL"-Platzhalter aus dem Import). */
function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.replace(/\s+/g, " ").trim();
  return trimmed.toUpperCase() === "NULL" ? "" : trimmed;
}

/** Erster gepflegter Wert: Sprache der Seite, dann Englisch, Deutsch, alte Spalte (wie localizedRouteText). */
function localizedText(route: RouteRow, field: string, lang: Language): string {
  return (
    clean(route[`${field}_${lang}`]) ||
    clean(route[`${field}_en`]) ||
    clean(route[`${field}_de`]) ||
    clean(route[field])
  );
}

/** Kürzt auf max. `max` Zeichen, an einer Wortgrenze, mit "…". */
export function truncateText(text: string, max = 155): string {
  const value = text.replace(/\s+/g, " ").trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const atWord = cut.replace(/\s+\S*$/, "");
  return `${(atWord.length > max * 0.6 ? atWord : cut).replace(/[\s,;:.–-]+$/, "")}…`;
}

export function routeName(route: RouteRow, lang: Language): string {
  return localizedText(route, "title", lang);
}

export function routeCountry(route: RouteRow): string {
  return clean(route.country);
}

/** "Großglockner High Alpine Road, Austria" – das Title-Template ergänzt " | Scenic Routes". */
export function routePageTitle(route: RouteRow, lang: Language): string {
  const name = routeName(route, lang);
  const country = routeCountry(route);
  if (name && country && !name.toLowerCase().includes(country.toLowerCase())) {
    return `${name}, ${country}`;
  }
  return name || country || "Scenic Route";
}

export function routeShortDescription(route: RouteRow, lang: Language): string {
  return localizedText(route, "description", lang);
}

export function routeMetaDescription(route: RouteRow, lang: Language): string {
  const description = routeShortDescription(route, lang);
  if (description) return truncateText(description, 155);
  const title = routePageTitle(route, lang);
  return truncateText(translate(lang, "seo.route.fallbackDescription").replace("{title}", title), 155);
}

/** Pfad einer Route OHNE Sprach-Präfix: /routes/<slug> (Fallback /routes/<id>). Mit Präfix: localePath(lang, routePath(route)). */
export function routePath(route: RouteRow): string {
  return routeHref({ id: route.id, slug: typeof route.slug === "string" ? route.slug : null });
}

/** Absolute Bild-URL (Bilder liegen meist relativ unter public/, z. B. "/amalfi_coast_road.jpg"). */
function absoluteUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`;
}

/** Wie localizedText, aber mit erhaltenen Zeilenumbrüchen (Kapitel, Highlights). */
function multilineText(route: RouteRow, field: string, lang: Language): string {
  const value = [route[`${field}_${lang}`], route[`${field}_en`], route[`${field}_de`], route[field]].find(
    (v) => typeof v === "string" && v.trim() !== ""
  );
  return typeof value === "string" ? value : "";
}

/** Kapitel wie in der Client-Komponente: 1. Zeile Titel, 2. Zeile Kurztext. */
function routeChapters(route: RouteRow, lang: Language): { title: string; text: string }[] {
  return [1, 2, 3, 4, 5]
    .map((n) => {
      const lines = multilineText(route, `chapter${n}`, lang)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      return { title: lines[0] ?? "", text: lines.slice(1).join(" ") };
    })
    .filter((c) => c.title);
}

/** JSON-LD für eine Route: TouristTrip mit Land (Place/Country) und Stopps als Itinerary, in der Sprache der Seite. */
export function routeJsonLd(route: RouteRow, lang: Language) {
  const url = absoluteSiteUrl(routeHref({ id: route.id, slug: typeof route.slug === "string" ? route.slug : null }, undefined, lang));
  const name = routeName(route, lang) || routePageTitle(route, lang);
  const description = routeShortDescription(route, lang);
  const country = routeCountry(route);
  const region = clean(route.region);
  const image = clean(route.image_url);
  const highlights = multilineText(route, "route_highlights", lang)
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s && s.toUpperCase() !== "NULL");
  const chapters = routeChapters(route, lang);
  const start = clean(route.start_point);
  const end = clean(route.end_point);

  const place = country
    ? {
        "@type": "Place",
        name: region ? `${region}, ${country}` : country,
        address: {
          "@type": "PostalAddress",
          addressCountry: country,
          ...(region ? { addressRegion: region } : {}),
        },
      }
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name,
    url,
    inLanguage: lang,
    ...(description ? { description } : {}),
    ...(image ? { image: absoluteUrl(image) } : {}),
    ...(place ? { touristType: "Road trip", contentLocation: place, location: place } : { touristType: "Road trip" }),
    ...(highlights.length ? { keywords: highlights.join(", ") } : {}),
    ...(chapters.length || start || end
      ? {
          itinerary: {
            "@type": "ItemList",
            itemListElement: [
              ...(start ? [{ "@type": "Place", name: start }] : []),
              ...chapters.map((c) => ({
                "@type": "Place",
                name: c.title,
                ...(c.text ? { description: c.text } : {}),
              })),
              ...(end ? [{ "@type": "Place", name: end }] : []),
            ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
          },
        }
      : {}),
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

/** JSON-LD für die Startseite (/<lang>): Organization + WebSite. */
export function siteJsonLd(lang: Language, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo2.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description,
        inLanguage: ["de", "en", "ru"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** Serialisiert JSON-LD sicher für ein <script>-Tag (kein "</script>"-Ausbruch). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
