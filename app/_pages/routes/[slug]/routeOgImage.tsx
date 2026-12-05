import { headers } from "next/headers";
import { supabasePublic, withTimeout } from "../../../../lib/supabase";
import { SITE_URL } from "../../../../lib/seo";
import { isUuid } from "../../../../lib/routeHref";
import { renderOgImage, toDataUrl } from "../../../../lib/ogImage";
import type { Language } from "../../../../lib/i18n";

// Vorschaubild pro Route: Routenfoto + Titel + Land.
// Ausgeliefert von app/og/routes/[slug]/route.tsx (eine Edge-Funktion für alle
// Sprachen, pro Request erzeugt). Die Routenseite verlinkt es in
// generateMetadata als og:image und twitter:image.

// Satori (next/og) kann nur JPEG/PNG/GIF dekodieren, kein WebP/AVIF.
const SUPPORTED_MIME = ["image/jpeg", "image/png", "image/gif"];
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

type OgRoute = {
  title?: string | null;
  title_en?: string | null;
  title_de?: string | null;
  title_ru?: string | null;
  country?: string | null;
  image_url?: string | null;
  description_en?: string | null;
  description_de?: string | null;
  description_ru?: string | null;
  description?: string | null;
};

/** Text in der Sprache des Bildes, Fallback Englisch → alte Spalte → Deutsch. */
function pick(route: OgRoute | null, field: "title" | "description", lang: Language): string {
  if (!route) return "";
  const value =
    route[`${field}_${lang}` as keyof OgRoute] ||
    route[`${field}_en`] ||
    route[field] ||
    route[`${field}_de`];
  return typeof value === "string" ? value.trim() : "";
}

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

async function siteOrigin(): Promise<string> {
  try {
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host");
    if (host) {
      const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
      return `${proto}://${host}`;
    }
  } catch {
    // kein Request-Kontext
  }
  return SITE_URL;
}

async function loadPhoto(imageUrl: string | null | undefined): Promise<string | null> {
  if (!imageUrl) return null;
  try {
    const src = /^https?:\/\//i.test(imageUrl)
      ? imageUrl
      : `${await siteOrigin()}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
    const res = await withTimeout(fetch(src), 6000);
    if (!res.ok) return null;
    const mime = (res.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    if (!SUPPORTED_MIME.includes(mime)) return null;
    const buffer = await res.arrayBuffer();
    if (buffer.byteLength > MAX_PHOTO_BYTES) return null;
    return toDataUrl(buffer, mime);
  } catch {
    return null;
  }
}

/** Slug oder Datenbank-ID (alte Links) → PNG-Vorschaubild mit Texten in `lang`. */
export async function renderRouteOgImage(slug: string, lang: Language = "en") {
  let route: OgRoute | null = null;
  try {
    const { data } = await withTimeout(
      supabasePublic
        .from("routes")
        // "*": *_ru-Spalten sind nicht bei jeder Route-Tabelle sicher vorhanden – eine
        // explizite Spaltenliste würde dann mit Fehler statt mit Fallback enden.
        .select("*")
        .eq(isUuid(slug) ? "id" : "slug", slug)
        .maybeSingle(),
      8000
    );
    route = (data as OgRoute | null) ?? null;
  } catch {
    route = null;
  }

  const title = pick(route, "title", lang) || "Scenic Routes";
  const description = pick(route, "description", lang);
  const photo = await loadPhoto(route?.image_url);

  return renderOgImage({
    title: truncate(title, 70),
    kicker: route?.country ?? undefined,
    subtitle: description ? truncate(description, 110) : undefined,
    photo,
  });
}
