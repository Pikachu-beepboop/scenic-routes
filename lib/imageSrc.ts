import type { SyntheticEvent } from "react";

/**
 * Vorschaubilder aus `public/thumbs/` (erzeugt von `npm run images:optimize`,
 * siehe IMAGES.md).
 *
 *   thumbSrc("/garden_route.jpg")  → "/thumbs/garden_route_jpg.webp"
 *
 * Unverändert zurück kommen: leere Werte, externe URLs (http/https, z. B.
 * Supabase Storage, auch `//host/…`), `data:`/`blob:`-URLs und Pfade mit
 * Unterordner (`/avatars/x.png`).
 */
const LOCAL_IMAGE = /^\/([^/?#]+)\.(jpe?g|png|webp|avif)$/i;

export function thumbSrc(url: string | null | undefined): string {
  if (!url) return url ?? "";
  const match = LOCAL_IMAGE.exec(url);
  if (!match) return url;
  return `/thumbs/${match[1]}_${match[2].toLowerCase()}.webp`;
}

/**
 * onError-Handler für eine Kette von Bildquellen, z. B.
 * Thumb → Original → bisheriger Fallback. Jede Stufe wird höchstens einmal
 * versucht (Duplikate entfallen), danach passiert nichts mehr – keine
 * Endlosschleife.
 */
export function imageFallbackChain(...sources: Array<string | null | undefined>) {
  const chain = sources.filter((s, i, all): s is string => Boolean(s) && all.indexOf(s) === i);
  return (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const current = img.getAttribute("src") ?? "";
    const index = chain.indexOf(current);
    const next = index === -1 ? chain[chain.length - 1] : chain[index + 1];
    if (next && next !== current) img.src = next;
  };
}

/**
 * Props für ein Routenbild in Karten/Listen: lädt das Thumb, fällt bei einem
 * Fehler auf das Original und danach auf `fallback` zurück.
 */
export function routeThumbProps(url: string | null | undefined, fallback: string) {
  const original = url || fallback;
  return {
    src: thumbSrc(original),
    onError: imageFallbackChain(thumbSrc(original), original, fallback),
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}
