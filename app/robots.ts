import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";
import { LANGUAGES } from "../lib/i18n";

// Private Seiten gibt es seit Issue #40 unter jedem Sprach-Präfix
// (/de/profile, /en/profile, …). /admin und /api haben keinen Präfix.
const PRIVATE_PAGES = ["/profile", "/login", "/reset-password"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /my-trips und /trip sind absichtlich NICHT gesperrt, sondern per
      // <meta name="robots" content="noindex"> ausgeschlossen – ein Disallow
      // würde Google daran hindern, das noindex überhaupt zu sehen.
      disallow: [
        "/admin",
        "/api/",
        ...LANGUAGES.flatMap((lang) => PRIVATE_PAGES.map((page) => `/${lang}${page}`)),
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
