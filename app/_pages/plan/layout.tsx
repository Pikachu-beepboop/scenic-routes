import type { ReactNode } from "react";
import { seoPageMetadata } from "../../../lib/seo";

// Metadaten pro Sprache (Texte: "seo.plan.*" in lib/i18n). Die Wrapper in
// app/<lang>/plan/layout.tsx rufen metadataFor("<lang>") auf.
export const metadataFor = seoPageMetadata("plan", "/plan");

export default function PlanLayout({ children }: { children: ReactNode }) {
  return children;
}
