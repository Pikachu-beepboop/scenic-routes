import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.contact.*" in lib/i18n). Die Wrapper in
// app/<lang>/contact/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("contact", "/contact");

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
