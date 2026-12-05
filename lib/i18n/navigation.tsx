"use client";

// Sprach-bewusste Ersatzteile für next/link und next/navigation (Issue #40).
//
//   import Link from "@/lib/i18n/navigation";                  // statt next/link
//   import { useRouter, usePathname } from "@/lib/i18n/navigation";
//
// Hrefs werden wie bisher OHNE Sprach-Präfix geschrieben ("/explore",
// routeHref(route), "/login?redirect=…"); Link und router.push/replace setzen
// den Präfix der aktuellen Sprache davor. usePathname() liefert den Pfad
// ohne Präfix. Regeln und Ausnahmen (/admin, /api, Dateien): lib/i18n/paths.ts

import NextLink from "next/link";
import { usePathname as useNextPathname, useRouter as useNextRouter } from "next/navigation";
import { useMemo, type ComponentProps } from "react";
import { useLanguage } from "../../app/LanguageContext";
import type { Language } from "./index";
import { localePath, stripLocale } from "./paths";

type NextLinkProps = ComponentProps<typeof NextLink>;
type Href = NextLinkProps["href"];

function localizeHref(lang: Language, href: Href): Href {
  if (typeof href === "string") return localePath(lang, href);
  if (href && typeof href === "object" && typeof href.pathname === "string") {
    return { ...href, pathname: localePath(lang, href.pathname) };
  }
  return href;
}

/**
 * Wie next/link, aber mit Sprach-Präfix. prefetch ist standardmäßig AUS:
 * Alle Seiten unter /[lang] laufen in der Edge-Runtime und werden pro Request
 * gerendert – es gibt keine vorgerenderten Prefetch-Payloads, Hintergrund-
 * Prefetches würden auf Cloudflare Pages in einen 404 laufen (ROUTING.md).
 * prefetch={false} bei Routen-Links trotzdem explizit setzen.
 */
export default function Link({ href, prefetch = false, ...rest }: NextLinkProps) {
  const { lang } = useLanguage();
  return <NextLink href={localizeHref(lang, href)} prefetch={prefetch} {...rest} />;
}

/** Wie useRouter() aus next/navigation; push/replace/prefetch setzen den Sprach-Präfix. */
export function useRouter() {
  const router = useNextRouter();
  const { lang } = useLanguage();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(localePath(lang, href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(localePath(lang, href), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) =>
        router.prefetch(localePath(lang, href), options),
    }),
    [router, lang]
  );
}

/** Aktueller Pfad OHNE Sprach-Präfix ("/de/explore" → "/explore"). */
export function usePathname(): string {
  return stripLocale(useNextPathname() ?? "/");
}

/** Pfad → Adresse in der aktuellen Sprache (für window.location, Supabase-Redirects …). */
export function useLocalePath() {
  const { lang } = useLanguage();
  return (path: string) => localePath(lang, path);
}
