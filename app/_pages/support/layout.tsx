import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.support.*" in lib/i18n). Die Wrapper in
// app/<lang>/support/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("support", "/support");

export default function SupportLayout({ children }: { children: ReactNode }) {
  return children;
}
