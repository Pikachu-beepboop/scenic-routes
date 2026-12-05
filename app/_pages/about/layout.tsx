import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.about.*" in lib/i18n). Die Wrapper in
// app/<lang>/about/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("about", "/about");

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
