import { headers } from "next/headers";
import { supabasePublic, withTimeout } from "../../../../lib/supabase";
import { SITE_URL } from "../../../../lib/seo";
import { isUuid } from "../../../../lib/routeHref";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage, toDataUrl } from "../../../../lib/ogImage";

// Vorschaubild pro Route: Routenfoto + Titel + Land.
// Wie die Detailseite selbst wird es pro Request erzeugt (Edge-Runtime, siehe
// ROUTING.md). Next.js setzt og:image / twitter:image automatisch.
export const runtime = "edge";

export const alt = "Scenic Routes – route preview";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Satori (next/og) kann nur JPEG/PNG/GIF dekodieren, kein WebP/AVIF.
const SUPPORTED_MIME = ["image/jpeg", "image/png", "image/gif"];
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

type OgRoute = {
  title?: string | null;
  title_en?: string | null;
  title_de?: string | null;
  country?: string | null;
  image_url?: string | null;
  description_en?: string | null;
  description_de?: string | null;
  description?: string | null;
};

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

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  // Adresse ist /routes/<slug>; alte/ID-Links (/routes/<uuid>) funktionieren ebenfalls.
  const { slug } = await params;

  let route: OgRoute | null = null;
  try {
    const { data } = await withTimeout(
      supabasePublic
        .from("routes")
        .select("title, title_en, title_de, country, image_url, description, description_en, description_de")
        .eq(isUuid(slug) ? "id" : "slug", slug)
        .maybeSingle(),
      8000
    );
    route = (data as OgRoute | null) ?? null;
  } catch {
    route = null;
  }

  const title = route?.title_en || route?.title || route?.title_de || "Scenic Routes";
  const description = route?.description_en || route?.description || route?.description_de || "";
  const photo = await loadPhoto(route?.image_url);

  return renderOgImage({
    title: truncate(title, 70),
    kicker: route?.country ?? undefined,
    subtitle: description ? truncate(description, 110) : undefined,
    photo,
  });
}
