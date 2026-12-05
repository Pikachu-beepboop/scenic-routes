<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Bilddateien

Alle Dateien in `public/` heissen ausschliesslich `kleinbuchstaben_mit_unterstrichen.ext`.
Cloudflare Pages ist gross-/kleinschreibungs-sensitiv, lokale Entwicklung meist
nicht — Abweichungen fallen erst nach dem Deploy als 404 auf. Regeln, Skript
(`npm run images:check`) und der Abgleich mit den Supabase-Spalten
`routes.image_url` / `routes.image1`–`image5` stehen in [IMAGES.md](IMAGES.md).

# Sprach-Adressen /de, /en, /ru (Issue #40)

Alle Seiten ausser `/admin` und `/api` liegen unter `app/[lang]/…` und sind nur
mit Präfix erreichbar (`/de/explore`). `middleware.ts` leitet Adressen ohne
Präfix um (Cookie `lang` → `Accept-Language` → `en`). Im Code interne Pfade
**ohne** Präfix schreiben und `Link`, `useRouter`, `usePathname` aus
`@/lib/i18n/navigation` statt aus `next/link` / `next/navigation` importieren –
die setzen bzw. entfernen den Präfix. Server-Code / Supabase-Redirects:
`localePath(lang, path)` aus `lib/i18n`. `Link` aus `@/lib/i18n/navigation` hat `prefetch={false}` als Standard.
Nicht auf `proxy.ts` umstellen
(Node-Runtime, laeuft nicht auf Cloudflare Pages). Details in [ROUTING.md](ROUTING.md).

# Links auf Route-Detailseiten

Routenseiten liegen unter `/<lang>/routes/<slug>` (Spalte `routes.slug`). Links immer
ueber `routeHref(route)` aus `lib/routeHref.ts` bauen (Fallback `/routes/<id>`,
die Seite leitet dann per 308 um) – nie `/routedetail/…` oder die ID von Hand.
Die alte Adresse `/routedetail/<id>` existiert nur noch als 308-Umleitung.

Jeder `<Link href={routeHref(…)}>` bekommt `prefetch={false}`.
Alle Seiten unter `app/[lang]` sind dynamisch gerendert (Edge-Runtime aus
`app/[lang]/layout.tsx`, kein `generateStaticParams`), deshalb existiert kein
Prefetch-Payload und Next.js' Hintergrund-Prefetch laeuft auf Cloudflare Pages in
einen 404. Details in [ROUTING.md](ROUTING.md).
