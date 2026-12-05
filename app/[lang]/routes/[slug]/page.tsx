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
import { SITE_NAME } from "../../../../lib/seo";
import { isUuid, routeHref, toQueryString, type SearchParams } from "../../../../lib/routeHref";
import { DEFAULT_LANGUAGE, isLanguage, type Language } from "../../../../lib/i18n";

// Server-Komponente der Route-Detailseite (Issue #34, Block 2; Adresse seit
// Issue #37: /routes/<slug>, Slug aus der Spalte routes.slug):
// lädt die Route aus Supabase, liefert Metadaten + JSON-LD und rendert die
// bisherige Seite (RouteDetailClient) mit den Daten vor – Beschreibung,
// Kapitel und Highlights stehen damit im ausgelieferten HTML.
//
// Weiterhin die einzige dynamisch gerenderte Route der App: Cloudflare Pages
// verlangt dafür die Edge-Runtime, und es gibt keinen Prefetch-Payload ->
// Links hierher bleiben bei prefetch={false}. Hintergrund: ROUTING.md
export const runtime = "edge";
// Slugs kommen zur Laufzeit aus Supabase – das [lang]-Layout setzt
// dynamicParams = false (nur de/en/ru), hier muss es wieder an sein.
export const dynamicParams = true;

type PageProps = { params: Promise<{ lang: string; slug: string }>; searchParams: Promise<SearchParams> };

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

/** Sprache aus der Adresse – das [lang]-Layout lässt nur de/en/ru durch. */
function langOf(value: string): Language {
  return isLanguage(value) ? value : DEFAULT_LANGUAGE;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug, lang } = await params;
  const result = await loadRoute(slug);
  await redirectIdToSlug(langOf(lang), slug, result, searchParams);

  // 404: notFound() in der Seite übernimmt; hier nur ein neutraler Titel.
  if (result.status === "missing") {
    return { title: "Route not found", robots: { index: false, follow: true } };
  }

  // Supabase kurz nicht erreichbar: Seite lädt im Browser nach. Canonical
  // trotzdem setzen (nur bei Slug-Adressen), damit keine Duplikate entstehen.
  if (result.status === "error") {
    if (isUuid(slug)) return { robots: { index: false, follow: true } };
    const fallbackPath = routeHref(slug);
    return { alternates: { canonical: fallbackPath }, openGraph: { url: fallbackPath } };
  }

  const path = routePath(result.route);

  const title = routePageTitle(result.route);
  const description = routeMetaDescription(result.route);
  const fullTitle = `${title} | ${SITE_NAME}`;

  // og:image / twitter:image kommen automatisch aus opengraph-image.tsx bzw.
  // twitter-image.tsx in diesem Ordner.
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export default async function RouteDetailPage({ params, searchParams }: PageProps) {
  const { slug, lang } = await params;
  const result = await loadRoute(slug);

  if (result.status === "missing") notFound();
  await redirectIdToSlug(langOf(lang), slug, result, searchParams);

  const row = result.status === "ok" ? result.route : null;

  return (
    <>
      {row && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(routeJsonLd(row)) }}
        />
      )}
      {/* key: beim Wechsel zwischen zwei Routen frischen Client-State erzwingen */}
      <RouteDetailClient key={slug} initialRoute={row as Route | null} />
    </>
  );
}
