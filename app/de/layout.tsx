import type { ReactNode } from "react";
import RootDocument, { rootMetadataFor } from "../RootDocument";

// Root-Layout für alle Seiten unter /de (Issue #40). Die Seiten selbst liegen
// einmalig in app/_pages; die Dateien in app/de sind nur dünne Wrapper, damit
// Next.js sie als statisches HTML vorrendert (kein dynamisches [lang]-Segment).
// Aufbau und Regeln: ROUTING.md
export const metadata = rootMetadataFor("de");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument lang="de">{children}</RootDocument>;
}
