import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.profile.*" in lib/i18n). Die Wrapper in
// app/<lang>/profile/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("profile", "/profile", { noindex: true });

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
