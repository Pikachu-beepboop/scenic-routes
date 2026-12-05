import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Explore Scenic Driving Routes",
  description:
    "Browse scenic drives worldwide – filter alpine passes, coastal roads and road trips by country, duration and scenery.",
  path: "/explore",
});

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return children;
}
