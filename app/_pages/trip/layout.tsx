import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Trip Builder",
  description:
    "Build and edit your road trip day by day.",
  path: "/trip",
  noindex: true,
});

export default function TripLayout({ children }: { children: ReactNode }) {
  return children;
}
