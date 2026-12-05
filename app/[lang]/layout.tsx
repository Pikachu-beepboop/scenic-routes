import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import RootDocument, { rootMetadata } from "../RootDocument";
import { LANGUAGES, isLanguage } from "../../lib/i18n";

// Root-Layout aller Seiten mit Sprach-Präfix (Issue #40): /de/…, /en/…, /ru/….
// Die Sprache kommt aus der Adresse und wird an <html lang> und den
// LanguageProvider weitergegeben – der Server liefert die Seite damit schon in
// der richtigen Sprache aus. Andere Werte als de/en/ru → 404.

export const metadata = rootMetadata;

// Seiten ohne eigenes dynamisches Segment werden pro Sprache vorgerendert.
// dynamicParams = false: unbekannte Sprachen liefern 404. (/routes/[slug] und
// /routedetail/[id] setzen dynamicParams = true für ihren eigenen Parameter.)
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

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
