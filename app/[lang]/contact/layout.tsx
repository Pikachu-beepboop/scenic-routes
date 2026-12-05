import type { ReactNode } from "react";
import { pageMetadata } from "../../../lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with the Scenic Routes team – questions, feedback, route suggestions or press enquiries.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
