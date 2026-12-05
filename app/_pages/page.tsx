import HomePage from "./HomePage";
import { serializeJsonLd, siteJsonLd } from "../../lib/routeSeo";
import { SITE_DESCRIPTION } from "../../lib/seo";

// Startseite: dünne Server-Hülle um die bisherige Client-Seite (HomePage.tsx),
// damit das JSON-LD (Organization + WebSite, Issue #34 Block 6) serverseitig
// im HTML steht. Titel/Beschreibung der Startseite kommen aus app/layout.tsx.
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd(SITE_DESCRIPTION)) }}
      />
      <HomePage />
    </>
  );
}
