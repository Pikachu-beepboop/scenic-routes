import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Profile",
  description:
    "Manage your Scenic Routes profile and settings.",
  path: "/profile",
  noindex: true,
});

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
