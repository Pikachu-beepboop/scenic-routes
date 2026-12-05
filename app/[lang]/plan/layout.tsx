import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Plan Your Road Trip",
  description:
    "Plan your road trip along the world's most scenic routes – combine passes, coastal roads and stops into your own itinerary.",
  path: "/plan",
});

export default function PlanLayout({ children }: { children: ReactNode }) {
  return children;
}
