import type { ReactNode } from "react";
import RootDocument, { rootMetadataFor } from "../RootDocument";

// Root-Layout für alle Seiten unter /ru (Issue #40). Die Seiten selbst liegen
// einmalig in app/_pages; die Dateien in app/ru sind nur dünne Wrapper, damit
// Next.js sie als statisches HTML vorrendert (kein dynamisches [lang]-Segment).
// Aufbau und Regeln: ROUTING.md
export const metadata = rootMetadataFor("ru");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument lang="ru">{children}</RootDocument>;
}
