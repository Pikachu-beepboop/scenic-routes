import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "My Trips",
  description:
    "Your saved scenic routes and planned road trips.",
  path: "/my-trips",
  noindex: true,
});

export default function MyTripsLayout({ children }: { children: ReactNode }) {
  return children;
}
