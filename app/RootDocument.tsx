import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { UnitProvider } from "./UnitContext";
import { LanguageProvider } from "./LanguageContext";
import CookieBanner from "./components/CookieBanner";
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/seo";
import type { Language } from "../lib/i18n";

// Gemeinsames HTML-Gerüst der beiden Root-Layouts (Issue #40):
//   app/[lang]/layout.tsx  – alle Seiten unter /de, /en, /ru (<html lang> aus der Adresse)
//   app/admin/layout.tsx   – Admin ohne Sprach-Präfix
// Next.js erlaubt kein Root-Layout oberhalb von [lang], das den Parameter
// kennt; deshalb zwei Root-Layouts mit diesem gemeinsamen Gerüst.

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Startseite nutzt `default`, alle Unterseiten das Template.
  title: {
    default: `${SITE_NAME} – The World's Most Beautiful Driving Routes`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Bewusst KEIN canonical / og:url hier: beides würde an alle Unterseiten
  // vererbt (auch an /routes/… (früher /routedetail/…), die erst mit Block 2 aus Issue #34 eigene
  // Metadaten bekommen) und sie alle als Duplikat der Startseite markieren.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: `${SITE_NAME} – The World's Most Beautiful Driving Routes`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} – The World's Most Beautiful Driving Routes`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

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