import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Admin",
  description:
    "Scenic Routes administration.",
  path: "/admin",
  noindex: true,
});

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
