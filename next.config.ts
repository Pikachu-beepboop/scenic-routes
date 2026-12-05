import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Alte Adresse /<lang>/routedetail/<uuid> (bis Issue #37) → /<lang>/routes/<uuid>;
  // die Routenseite leitet von dort per 308 auf /<lang>/routes/<slug> um.
  // Als statische Umleitung statt eigener Edge-Funktion pro Sprache
  // (Größenlimit der Cloudflare Pages Functions, Issue #40). Die Variante
  // ohne Sprach-Präfix behandelt middleware.ts.
  async redirects() {
    return [
      {
        source: "/:lang(de|en|ru)/routedetail/:id([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})",
        destination: "/:lang/routes/:id",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;