import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private Bereiche. /my-trips und /trip sind absichtlich NICHT gesperrt,
      // sondern per <meta name="robots" content="noindex"> ausgeschlossen –
      // ein Disallow würde Google daran hindern, das noindex überhaupt zu sehen.
      disallow: ["/admin", "/profile", "/login", "/reset-password", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
