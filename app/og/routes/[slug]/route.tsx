import { renderRouteOgImage } from "../../../_pages/routes/[slug]/routeOgImage";
import { DEFAULT_LANGUAGE, isLanguage } from "../../../../lib/i18n";

// Vorschaubild einer Route (og:image / twitter:image) unter /og/routes/<slug>.
// Eine einzige Edge-Funktion für alle Sprachen – statt opengraph-image.tsx und
// twitter-image.tsx in jedem Sprachordner (je eine eigene Funktion, sprengt das
// 25-MiB-Limit der Cloudflare Pages Functions). Siehe ROUTING.md.
// /og ist in der Middleware und in lib/i18n/paths.ts von der
// Sprach-Weiterleitung ausgenommen. Sprache per ?lang=de|ru (ohne: Englisch) –
// die Routenseiten unter /de und /ru hängen den Parameter an (Issue #40).
export const runtime = "edge";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const langParam = new URL(request.url).searchParams.get("lang");
  return renderRouteOgImage(slug, isLanguage(langParam) ? langParam : DEFAULT_LANGUAGE);
}
