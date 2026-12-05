import HomePage from "./HomePage";
import { serializeJsonLd, siteJsonLd } from "../../lib/routeSeo";
import { pageMetadata } from "../../lib/seo";
import { translate, type Language } from "../../lib/i18n";

// Startseite: dünne Server-Hülle um die bisherige Client-Seite (HomePage.tsx),
// damit das JSON-LD (Organization + WebSite, Issue #34 Block 6) serverseitig
// im HTML steht. Gemeinsamer Code für /de, /en, /ru (Issue #40): die Wrapper
// app/<lang>/page.tsx rufen homePage("<lang>") und homeMetadata("<lang>") auf.

/** Titel/Beschreibung der Startseite pro Sprache + Canonical /<lang> + hreflang. */
export function homeMetadata(lang: Language) {
  return pageMetadata({
    lang,
    path: "/",
    title: translate(lang, "seo.home.title"),
    description: translate(lang, "seo.home.description"),
    absoluteTitle: true,
  });
}

export function homePage(lang: Language) {
  return function Page() {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteJsonLd(lang, translate(lang, "seo.home.description"))),
          }}
        />
        <HomePage />
      </>
    );
  };
}
