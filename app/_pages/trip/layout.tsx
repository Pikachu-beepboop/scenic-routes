import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.trip.*" in lib/i18n). Die Wrapper in
// app/<lang>/trip/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("trip", "/trip", { noindex: true });

export default function TripLayout({ children }: { children: ReactNode }) {
  return children;
}
