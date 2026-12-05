import type { ReactNode } from "react";
import RootDocument, { rootMetadata } from "../RootDocument";
import { SITE_NAME, pageMetadata } from "../../lib/seo";

// Eigenes Root-Layout: /admin hat keinen Sprach-Präfix (Issue #40) und bleibt
// englisch. Links "zurück zur Seite" zeigen auf "/" – die Middleware leitet
// von dort auf die Sprache des Besuchers (Cookie / Browser-Sprache) weiter.
const adminMeta = pageMetadata({
  title: "Admin",
  description:
    "Scenic Routes administration.",
  lang: "en",
  path: "/admin",
  noindex: true,
});

export const metadata = {
  ...rootMetadata,
  ...adminMeta,
  // Kein Title-Template oberhalb mehr – Titel deshalb hier vollständig.
  title: `Admin | ${SITE_NAME}`,
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
