import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { UnitProvider } from "./UnitContext";
import { LanguageProvider } from "./LanguageContext";
import CookieBanner from "./components/CookieBanner";
import { OG_LOCALES, SITE_NAME, SITE_URL, defaultOgImage } from "../lib/seo";
import { translate, type Language } from "../lib/i18n";

// Gemeinsames HTML-Gerüst aller Root-Layouts (Issue #40):
//   app/de/layout.tsx, app/en/layout.tsx, app/ru/layout.tsx – je eine Sprache
//   app/admin/layout.tsx – Admin ohne Sprach-Präfix
// Feste Sprachordner statt eines [lang]-Segments, damit die Seiten statisch
// vorgerendert werden (siehe ROUTING.md).

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Metadaten des Root-Layouts pro Sprache (app/<lang>/layout.tsx). Titel und
 * Beschreibung kommen aus lib/i18n ("seo.home.*"). Die Seiten setzen darüber
 * eigene Titel, Canonical und hreflang (lib/seo.ts → pageMetadata).
 */
export function rootMetadataFor(lang: Language): Metadata {
  const title = translate(lang, "seo.home.title");
  const description = translate(lang, "seo.home.description");
  const image = defaultOgImage(lang);
  return {
    metadataBase: new URL(SITE_URL),
    // Startseite nutzt `default`, alle Unterseiten das Template.
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    // Bewusst KEIN canonical / og:url / hreflang hier: beides würde an alle
    // Unterseiten vererbt und sie als Duplikat der Startseite markieren.
    // Jede Seite setzt das selbst (pageMetadata in lib/seo.ts).
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALES[lang],
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Englische Fassung (Admin, Fallbacks). */
export const rootMetadata: Metadata = rootMetadataFor("en");

export default function RootDocument({
  lang,
  children,
}: Readonly<{
  lang: Language;
  children: ReactNode;
}>) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <UnitProvider>
            <LanguageProvider lang={lang}>
              {children}
              <CookieBanner />
            </LanguageProvider>
          </UnitProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}