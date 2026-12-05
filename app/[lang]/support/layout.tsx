import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Support",
  description:
    "Help and answers around Scenic Routes – your account, saved routes and trip planning.",
  path: "/support",
});

export default function SupportLayout({ children }: { children: ReactNode }) {
  return children;
}
