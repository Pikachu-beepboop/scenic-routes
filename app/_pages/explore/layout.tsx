import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.explore.*" in lib/i18n). Die Wrapper in
// app/<lang>/explore/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("explore", "/explore");

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return children;
}
