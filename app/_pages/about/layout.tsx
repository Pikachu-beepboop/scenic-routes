import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "The story behind Scenic Routes: a hand-picked collection of the world's most beautiful roads, curated by people who love to drive.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
