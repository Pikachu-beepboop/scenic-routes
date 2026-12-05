import type { Metadata } from "next";
import { LANGUAGES, DEFAULT_LANGUAGE, translate, type Language, type TranslationKey } from "./i18n";
import { localePath } from "./i18n/paths";

// Zentrale SEO-Konstanten und -Helfer (Issue #34, Sprach-Adressen: Issue #40).
//
// Jede Seite gibt es unter /de, /en und /ru. Die Metadaten jeder Seite
//   - stehen in der Sprache der Adresse (Texte: Keys "seo.*" in lib/i18n),
//   - setzen Canonical und og:url auf die eigene Sprachversion,
//   - verweisen per hreflang (alternates.languages) auf alle drei Sprachen,
//     x-default = Englisch.
// Ausnahme Rechtstexte (/legal/*): nur auf Deutsch vorhanden – Canonical immer
// auf /de/legal/…, keine hreflang-Verweise (siehe pageMetadata({ legal })).

export const SITE_URL = "https://explorescenicroutes.com";
export const SITE_NAME = "Scenic Routes";
/** Englische Standard-Beschreibung (Admin, Fallbacks). Pro Sprache: translate(lang, "seo.home.description"). */
export const SITE_DESCRIPTION = translate("en", "seo.home.description");

/** og:locale pro Sprache. */
export const OG_LOCALES: Record<Language, string> = {
  de: "de_DE",
  en: "en_US",
  ru: "ru_RU",
};

// Standard-Vorschaubild (1200×630, JPEG, ~90 KB). Bewusst eine statische Datei
// statt app/opengraph-image.tsx: ein generiertes Root-Bild würde in die
// Edge-Runtime von /routes/[slug] mitgebündelt und dort am fehlenden
// node:fs scheitern. Routen haben ein eigenes, generiertes Bild:
// app/og/routes/[slug]/route.tsx
export function defaultOgImage(lang: Language = DEFAULT_LANGUAGE) {
  return {
    url: "/og/scenic_routes_og.jpg",
    width: 1200,
    height: 630,
    alt: translate(lang, "seo.ogAlt"),
    type: "image/jpeg",
  };
}
export const DEFAULT_OG_IMAGE = defaultOgImage("en");

/**
 * hreflang-Verweise für einen internen Pfad ohne Präfix:
 *   languageAlternates("/explore") →
 *   { de: "/de/explore", en: "/en/explore", ru: "/ru/explore", "x-default": "/en/explore" }
 * (relativ – metadataBase bzw. die Sitemap machen absolute URLs daraus)
 */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const lang of LANGUAGES) languages[lang] = localePath(lang, path);
  languages["x-default"] = localePath(DEFAULT_LANGUAGE, path);
  return languages;
}

/** Absolute URL (Sitemap, JSON-LD). "/" wird zu SITE_URL ohne Schrägstrich. */
export function absoluteSiteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Seiten mit eigenen Texten in lib/i18n ("seo.<page>.title" / ".description"). */
export type SeoPage =
  | "explore"
  | "plan"
  | "about"
  | "contact"
  | "support"
  | "login"
  | "myTrips"
  | "profile"
  | "resetPassword"
  | "trip";

type PageMetaInput = {
  lang: Language;
  /** Pfad OHNE Sprach-Präfix, z. B. "/explore" oder "/". */
  path: string;
  /** Texte aus lib/i18n ("seo.<page>.*") … */
  page?: SeoPage;
  /** … oder direkt (z. B. Rechtstexte). Titel ohne " | Scenic Routes" – das ergänzt das Title-Template. */
  title?: string;
  description?: string;
  /** Titel ohne Template (Startseite). */
  absoluteTitle?: boolean;
  /** Private Seiten: nicht indexieren, Links aber folgen. Kein Canonical/hreflang. */
  noindex?: boolean;
  /**
   * Rechtstexte: Inhalt nur auf Deutsch. Canonical (und og:url) auf
   * /de/<path>, keine hreflang-Verweise, og:locale de_DE.
   */
  legal?: boolean;
};

export function pageMetadata({
  lang,
  path,
  page,
  title: titleInput,
  description: descriptionInput,
  absoluteTitle = false,
  noindex = false,
  legal = false,
}: PageMetaInput): Metadata {
  const title = titleInput ?? (page ? translate(lang, `seo.${page}.title` as TranslationKey) : SITE_NAME);
  const description =
    descriptionInput ?? (page ? translate(lang, `seo.${page}.description` as TranslationKey) : "");
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const contentLang: Language = legal ? "de" : lang;
  const url = localePath(contentLang, path);
  const image = defaultOgImage(lang);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: noindex
      ? undefined
      : legal
        ? { canonical: url }
        : { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALES[contentLang],
      ...(legal ? {} : { alternateLocale: LANGUAGES.filter((l) => l !== lang).map((l) => OG_LOCALES[l]) }),
      url,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** Metadaten einer Seite mit Texten aus lib/i18n – für die Wrapper in app/<lang>/…. */
export function seoPageMetadata(page: SeoPage, path: string, options: { noindex?: boolean } = {}) {
  return (lang: Language) => pageMetadata({ lang, page, path, ...options });
}
