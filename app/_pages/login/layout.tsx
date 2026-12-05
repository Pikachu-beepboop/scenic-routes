import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.login.*" in lib/i18n). Die Wrapper in
// app/<lang>/login/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("login", "/login", { noindex: true });

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
