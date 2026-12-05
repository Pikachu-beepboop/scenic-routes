import { renderRouteOgImage } from "../../../_pages/routes/[slug]/routeOgImage";

// Vorschaubild einer Route (og:image / twitter:image) unter /og/routes/<slug>.
// Eine einzige Edge-Funktion für alle Sprachen – statt opengraph-image.tsx und
// twitter-image.tsx in jedem Sprachordner (je eine eigene Funktion, sprengt das
// 25-MiB-Limit der Cloudflare Pages Functions). Siehe ROUTING.md.
// /og ist in der Middleware und in lib/i18n/paths.ts von der
// Sprach-Weiterleitung ausgenommen.
export const runtime = "edge";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderRouteOgImage(slug);
}
