import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.myTrips.*" in lib/i18n). Die Wrapper in
// app/<lang>/my-trips/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("myTrips", "/my-trips", { noindex: true });

export default function MyTripsLayout({ children }: { children: ReactNode }) {
  return children;
}
