import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import RouteDetailClient, { type Route } from "./RouteDetailClient";
import {
  loadRoute,
  routeJsonLd,
  routeMetaDescription,
  routePageTitle,
  routePath,
  serializeJsonLd,
  type RouteLoadResult,
} from "../../../../lib/routeSeo";
import { OG_LOCALES, SITE_NAME, languageAlternates } from "../../../../lib/seo";
import { rootMetadataFor } from "../../../RootDocument";
import { isUuid, routeHref, toQueryString, type SearchParams } from "../../../../lib/routeHref";
import { LANGUAGES, localePath, translate, type Language } from "../../../../lib/i18n";
import { OG_ALT, OG_CONTENT_TYPE, OG_SIZE } from "../../../../lib/ogImage";

// Server-Komponente der Route-Detailseite (Issue #34, Block 2; Adresse seit
// Issue #37: /routes/<slug>, Slug aus der Spalte routes.slug):
// lädt die Route aus Supabase, liefert Metadaten + JSON-LD und rendert die
// bisherige Seite (RouteDetailClient) mit den Daten vor – Beschreibung,
// Kapitel und Highlights stehen damit im ausgelieferten HTML.
//
// Gemeinsamer Code für /de, /en und /ru (Issue #40): Die eigentlichen
// Seiten-Dateien app/<lang>/routes/[slug]/page.tsx sind dünne Wrapper, die
// routeDetailPage("<lang>") aufrufen und die Edge-Runtime setzen.
// Dynamisch gerendert (Edge-Runtime), es gibt keinen Prefetch-Payload ->
// Links hierher bleiben bei prefetch={false}. Hintergrund: ROUTING.md

type PageProps = { params: Promise<{ slug: string }>; searchParams: Promise<SearchParams> };

/**
 * Wurde die Seite per Datenbank-ID aufgerufen (/routes/<uuid>, Fallback-Links
 * ohne Slug), dauerhaft (308) auf /routes/<slug> umleiten – inkl. Query.
 */
async function redirectIdToSlug(
  lang: Language,
  key: string,
  result: RouteLoadResult,
  searchParams: Promise<SearchParams>
) {
  if (result.status !== "ok" || !isUuid(key)) return;
  const slug = typeof result.route.slug === "string" ? result.route.slug.trim() : "";
  if (!slug || slug === key) return;
  permanentRedirect(routeHref({ id: result.route.id, slug }, toQueryString(await searchParams, ["slug", "lang"]), lang));
}

/**
 * Vorschaubild (og:image / twitter:image) – app/og/routes/[slug]/route.tsx.
 * ?lang=: Routenname/Beschreibung im Bild in der Sprache der Seite (Englisch ohne Parameter).
 */
function ogImages(slug: string, lang: Language) {
  const query = lang === "en" ? "" : `?lang=${lang}`;
  return [{ url: `/og/routes/${encodeURIComponent(slug)}${query}`, alt: OG_ALT, type: OG_CONTENT_TYPE, ...OG_SIZE }];
}

/** Canonical auf die eigene Sprachversion + hreflang (de, en, ru, x-default = en). `path` ohne Präfix. */
function routeAlternates(lang: Language, path: string) {
  return { canonical: localePath(lang, path), languages: languageAlternates(path) };
}

async function generateRouteMetadata(lang: Language, { params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadRoute(slug);
  await redirectIdToSlug(lang, slug, result, searchParams);

  // 404: notFound() in der Seite übernimmt; hier nur ein neutraler Titel.
  if (result.status === "missing") {
    return { title: translate(lang, "seo.route.notFound"), robots: { index: false, follow: true } };
  }

  // Supabase kurz nicht erreichbar: Seite lädt im Browser nach. Canonical
  // trotzdem setzen (nur bei Slug-Adressen), damit keine Duplikate entstehen.
  if (result.status === "error") {
    if (isUuid(slug)) return { robots: { index: false, follow: true } };
    const alternates = routeAlternates(lang, routeHref(slug));
    const images = ogImages(slug, lang);
    return {
      alternates,
      openGraph: { url: alternates.canonical, images },
      // Wie früher mit twitter-image.tsx: Titel/Beschreibung vom Root-Layout, nur das Bild pro Route.
      twitter: { ...rootMetadataFor(lang).twitter, images },
    };
  }

  const path = routePath(result.route);

  const alternates = routeAlternates(lang, path);
  const title = routePageTitle(result.route, lang);
  const description = routeMetaDescription(result.route, lang);
  const fullTitle = `${title} | ${SITE_NAME}`;

  // og:image / twitter:image: eigenes Vorschaubild pro Route. Bewusst eine
  // einzige Edge-Funktion für alle Sprachen statt opengraph-image.tsx /
  // twitter-image.tsx pro Sprachordner (Größenlimit der Pages Functions).
  const images = ogImages(typeof result.route.slug === "string" && result.route.slug.trim() ? result.route.slug.trim() : slug, lang);
  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: OG_LOCALES[lang],
      alternateLocale: LANGUAGES.filter((l) => l !== lang).map((l) => OG_LOCALES[l]),
      url: alternates.canonical,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

async function RouteDetailPage(lang: Language, { params, searchParams }: PageProps) {
  const { slug } = await params;
  const result = await loadRoute(slug);

  if (result.status === "missing") notFound();
  await redirectIdToSlug(lang, slug, result, searchParams);

  const row = result.status === "ok" ? result.route : null;

  return (
    <>
      {row && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(routeJsonLd(row, lang)) }}
        />
      )}
      {/* key: beim Wechsel zwischen zwei Routen frischen Client-State erzwingen */}
      <RouteDetailClient key={slug} initialRoute={row as Route | null} />
    </>
  );
}

/** Seite + Metadaten mit fester Sprache für app/<lang>/routes/[slug]/page.tsx. */
export function routeDetailPage(lang: Language) {
  return {
    generateMetadata: (props: PageProps) => generateRouteMetadata(lang, props),
    Page: (props: PageProps) => RouteDetailPage(lang, props),
  };
}
