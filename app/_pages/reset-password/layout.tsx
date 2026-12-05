import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.resetPassword.*" in lib/i18n). Die Wrapper in
// app/<lang>/reset-password/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("resetPassword", "/reset-password", { noindex: true });

export default function ResetPasswordLayout({ children }: { children: ReactNode }) {
  return children;
}
