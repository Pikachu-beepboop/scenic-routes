import type { MetadataRoute } from "next";
import { supabasePublic, withTimeout } from "../lib/supabase";
import { absoluteSiteUrl, languageAlternates } from "../lib/seo";
import { LANGUAGES, localePath } from "../lib/i18n";
import { routeHref } from "../lib/routeHref";

// Wird pro Request erzeugt, damit neu angelegte Routen sofort in der Sitemap
// stehen (kein Rebuild nötig). Cloudflare Pages verlangt für dynamische Routen
// die Edge-Runtime – siehe ROUTING.md.
export const runtime = "edge";
export const dynamic = "force-dynamic";

// Jede Seite in allen drei Sprachen (/de, /en, /ru), jeweils mit hreflang-
// Verweisen auf die anderen (x-default = /en). Rechtstexte gibt es nur auf
// Deutsch: nur /de/legal/…, ohne hreflang (Issue #40).
type Page = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  /** nur Deutsch, keine Sprachvarianten */
  legal?: boolean;
};

const STATIC_PAGES: Page[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/explore", changeFrequency: "daily", priority: 0.9 },
  { path: "/plan", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.3 },
  { path: "/support", changeFrequency: "yearly", priority: 0.3 },
  { path: "/legal/imprint", changeFrequency: "yearly", priority: 0.1, legal: true },
  { path: "/legal/privacy", changeFrequency: "yearly", priority: 0.1, legal: true },
  { path: "/legal/terms", changeFrequency: "yearly", priority: 0.1, legal: true },
];

type RouteRow = { id: string; slug?: string | null; updated_at?: string | null; created_at?: string | null };

/**
 * Lädt alle Routen-IDs und -Slugs (Adresse /routes/<slug>, Issue #37). Alle Zeilen in `routes` sind öffentlich (Explore zeigt
 * sie ungefiltert), es gibt keine Entwurfs-Spalte. Für `lastModified` wird
 * `updated_at` bzw. `created_at` genutzt, falls die Spalte existiert – sonst
 * bleibt das Feld leer, statt ein falsches Datum zu behaupten.
 */
async function loadRoutes(): Promise<RouteRow[]> {
  for (const columns of [
    "id, slug, updated_at",
    "id, slug, created_at",
    "id, slug",
    // Fallback, falls die slug-Spalte (Migration routes_slug) noch fehlt:
    // dann /routes/<id>, die Seite leitet um.
    "id",
  ]) {
    try {
      const { data, error } = await withTimeout(
        supabasePublic.from("routes").select(columns),
        10000
      );
      if (!error) return (data ?? []) as unknown as RouteRow[];
    } catch (err) {
      console.error("sitemap: routes konnten nicht geladen werden:", err);
      return [];
    }
  }
  return [];
}

type EntryFields = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

/** Ein Eintrag pro Sprache für einen Pfad ohne Präfix, alle mit denselben hreflang-Verweisen. */
function localizedEntries(path: string, fields: EntryFields): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([hreflang, href]) => [hreflang, absoluteSiteUrl(href)])
  );
  return LANGUAGES.map((lang) => ({
    url: absoluteSiteUrl(localePath(lang, path)),
    ...fields,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await loadRoutes();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.flatMap((page) =>
    page.legal
      ? [
          {
            url: absoluteSiteUrl(localePath("de", page.path)),
            changeFrequency: page.changeFrequency,
            priority: page.priority,
          },
        ]
      : localizedEntries(page.path, {
          changeFrequency: page.changeFrequency,
          priority: page.priority,
        })
  );

  const routeEntries: MetadataRoute.Sitemap = routes.flatMap((route) => {
    const modified = route.updated_at ?? route.created_at;
    return localizedEntries(routeHref(route), {
      ...(modified ? { lastModified: new Date(modified) } : {}),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  });

  return [...staticEntries, ...routeEntries];
}
