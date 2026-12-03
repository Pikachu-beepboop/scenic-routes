import type { Metadata } from "next";

// Zentrale SEO-Konstanten. Titel/Beschreibungen der einzelnen Seiten stehen in
// den jeweiligen layout.tsx (bzw. page.tsx bei Server-Komponenten).
//
// Sprache: Die Seiten rendern serverseitig auf Englisch (LanguageContext-Default
// "en"), deshalb sind die Metadaten ebenfalls englisch. Die rechtlichen Seiten
// sind inhaltlich deutsch und bekommen deutsche Metadaten. Sobald Block 5 aus
// Issue #34 (Sprach-URLs / hreflang) entschieden ist, wird das hier angepasst.

export const SITE_URL = "https://explorescenicroutes.com";
export const SITE_NAME = "Scenic Routes";
export const SITE_DESCRIPTION =
  "Discover the world's most breathtaking driving routes – alpine passes, coastal roads and scenic drives with maps, highlights and travel tips.";

// Standard-Vorschaubild (1200×630, JPEG, ~90 KB). Bewusst eine statische Datei
// statt app/opengraph-image.tsx: ein generiertes Root-Bild würde in die
// Edge-Runtime von /routedetail/[id] mitgebündelt und dort am fehlenden
// node:fs scheitern. Routen haben ein eigenes, generiertes Bild:
// app/routedetail/[id]/opengraph-image.tsx
export const DEFAULT_OG_IMAGE = {
  url: "/og/scenic_routes_og.jpg",
  width: 1200,
  height: 630,
  alt: "Scenic Routes – the world's most beautiful driving routes",
  type: "image/jpeg",
};

type PageMetaInput = {
  /** Seitentitel ohne " | Scenic Routes" – das ergänzt das Title-Template. */
  title: string;
  description: string;
  /** Pfad relativ zu SITE_URL, z. B. "/explore". */
  path: string;
  /** Private Seiten: nicht indexieren, Links aber folgen. */
  noindex?: boolean;
  locale?: "en_US" | "de_DE";
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  locale = "en_US",
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: noindex ? undefined : { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale,
      url: path,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
