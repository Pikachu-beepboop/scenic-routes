import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RouteDetailClient, { type Route } from "./RouteDetailClient";
import {
  loadRoute,
  routeJsonLd,
  routeMetaDescription,
  routePageTitle,
  routePath,
  serializeJsonLd,
} from "../../../lib/routeSeo";
import { SITE_NAME } from "../../../lib/seo";

// Server-Komponente der Route-Detailseite (Issue #34, Block 2):
// lädt die Route aus Supabase, liefert Metadaten + JSON-LD und rendert die
// bisherige Seite (RouteDetailClient) mit den Daten vor – Beschreibung,
// Kapitel und Highlights stehen damit im ausgelieferten HTML.
//
// Weiterhin die einzige dynamisch gerenderte Route der App: Cloudflare Pages
// verlangt dafür die Edge-Runtime, und es gibt keinen Prefetch-Payload ->
// Links hierher bleiben bei prefetch={false}. Hintergrund: ROUTING.md
export const runtime = "edge";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await loadRoute(id);
  const path = routePath(id);

  // 404: notFound() in der Seite übernimmt; hier nur ein neutraler Titel.
  if (result.status === "missing") {
    return { title: "Route not found", robots: { index: false, follow: true } };
  }

  // Supabase kurz nicht erreichbar: Seite lädt im Browser nach. Canonical
  // trotzdem setzen, damit keine Duplikate entstehen.
  if (result.status === "error") {
    return { alternates: { canonical: path }, openGraph: { url: path } };
  }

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

export default async function RouteDetailPage({ params }: PageProps) {
  const { id } = await params;
  const result = await loadRoute(id);

  if (result.status === "missing") notFound();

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
      <RouteDetailClient key={id} initialRoute={row as Route | null} />
    </>
  );
}
