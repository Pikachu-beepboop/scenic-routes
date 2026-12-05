import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import RootDocument, { rootMetadata } from "../RootDocument";
import { LANGUAGES, isLanguage } from "../../lib/i18n";

// Root-Layout aller Seiten mit Sprach-Präfix (Issue #40): /de/…, /en/…, /ru/….
// Die Sprache kommt aus der Adresse und wird an <html lang> und den
// LanguageProvider weitergegeben – der Server liefert die Seite damit schon in
// der richtigen Sprache aus. Andere Werte als de/en/ru → 404.

export const metadata = rootMetadata;

// Edge-Runtime für ALLE Seiten unter /[lang] (gilt auch für die Unterseiten):
// @cloudflare/next-on-pages kann nur Edge-Funktionen ausführen, und
// vorgerenderte Seiten mit dynamischem [lang]-Segment lehnt der Adapter ab
// ("Invalid prerender config"). Deshalb kein generateStaticParams /
// dynamicParams – die Seiten werden pro Request gerendert. Unbekannte
// Sprachcodes liefern weiterhin 404 (notFound() unten).
export const runtime = "edge";

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
