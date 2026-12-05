# Routing & Prefetching auf Cloudflare Pages

> **Stand seit Issue #37:** Routenseiten liegen unter **`/routes/<slug>`**
> (`app/routes/[slug]/`), nicht mehr unter `/routedetail/<id>`. Die Abschnitte
> unten beschreiben die Historie mit den alten Pfaden; alles dort Gesagte zum
> Prefetching gilt fuer `/routes/[slug]` unveraendert. Siehe
> [Sprechende URLs](#sprechende-urls-routesslug-issue-37) am Ende.
>
> **Seit Issue #40** haben alle Seiten einen Sprach-Präfix (`/de/routes/<slug>`),
> Seiten-Code liegt in `app/_pages/`. Siehe die beiden letzten Abschnitte
> (Sprach-Präfix, SEO pro Sprache).

## Symptom

Auf `/explore` (und ueberall sonst, wo Route-Karten stehen) tauchten in der
Browser-Konsole 404er auf:

```
GET https://scenic-routes-a4j.pages.dev/routedetail/{uuid}?_rsc=2dl82 404
```

Ein echter Klick auf "VIEW ROUTE" lud die Seite dagegen einwandfrei.

## Ursache

`app/routedetail/[id]/page.tsx` ist die **einzige dynamisch gerenderte Route** der
App. Alle anderen Seiten (`/`, `/explore`, `/my-trips`, `/about`, …) liegen unter
statischen Segmenten und werden beim Build vorgerendert — auch wenn sie
`"use client"` sind. Fuer sie existieren die RSC-Payloads als echte Dateien im
Deployment.

`/routedetail/[id]` dagegen:

* hat ein dynamisches Segment `[id]`,
* hat **kein** `generateStaticParams()` (kann es auch nicht haben — die Datei ist
  ein Client-Component, und die IDs kommen ohnehin erst zur Laufzeit aus Supabase),
* traegt deshalb `export const runtime = 'edge'` (Commit `0facdd9`), weil der
  Cloudflare-Build sonst fehlschlaegt.

Damit wird die Seite pro Request gerendert und es gibt **keine vorgerenderte
Payload-Datei** fuer irgendeine `/routedetail/<uuid>`.

Entscheidend ist jetzt, dass der Next.js-Router zwei *verschiedene* Arten von
RSC-Requests schickt:

| Request | Header | Ziel im Build-Output | Ergebnis |
| --- | --- | --- | --- |
| echter Klick / Navigation | `RSC: 1` | dynamische Edge-Function | 200 |
| Hintergrund-Prefetch | `RSC: 1` **+ `Next-Router-Prefetch: 1`** | separates, vorgerendertes Prefetch-Artefakt | **404** |

Das Prefetch-Artefakt entsteht nur fuer vorgerenderte Routen. Fuer eine rein
dynamische Route existiert es nicht, und Cloudflare Pages liefert fuer den nicht
vorhandenen Pfad einen 404 — genau die Requests mit dem `_rsc=`-Cache-Buster.
Die echte Navigation nutzt den anderen Pfad und funktioniert deshalb weiter.

Ausgeschlossen wurden:

* **Routen-Daten**: alle 90 Zeilen in `routes` haben saubere UUIDs (36 Zeichen,
  kein Sonderzeichen), die 404er betreffen also alle IDs gleichermassen.
* **PR #21 ("einheitliche Bilddateinamen")**: dieser Commit (`5d4bbfb`) hat weder
  `app/routedetail/[id]/page.tsx` noch `app/explore/page.tsx` angefasst.
* **`_routes.json`**: existiert im Repo nicht, wird vom Cloudflare-Adapter
  generiert.

## Loesung: `prefetch={false}`

Ein "echter" Fix muesste die Detailseite vorrenderbar machen — das ginge nur mit
`generateStaticParams()` ueber alle Routen-IDs, also Build-Zeit-Zugriff auf
Supabase plus Rebuild bei jeder neuen Route. Das ist fuer diese Seite reine
Verschwendung, denn:

> Die Detailseite laedt **alle** Inhalte erst im Browser ueber Supabase
> (`useParams()` + `useEffect`). Die RSC-Payload enthaelt keinerlei
> routenspezifische Daten und ist fuer jede UUID identisch.

Prefetching bringt hier also selbst im Erfolgsfall nichts — es wuerde auf
`/explore` nur ~12 nutzlose Requests pro Seitenansicht erzeugen. Deshalb ist der
bewusste Kompromiss: **Prefetching fuer diese Links abschalten.**

```tsx
<Link href={`/routedetail/${route.id}`} prefetch={false}>…</Link>
```

Betroffene Stellen:

* `app/explore/page.tsx` — Kartenbild, Titel, "VIEW ROUTE"-Button
* `app/page.tsx` — "Popular routes"-Karte
* `app/my-trips/page.tsx` — Desktop- und Mobile-Liste (je Thumb, Titel, Open-Button)

`app/components/WorldMap.tsx` nutzt `router.push()` statt `<Link>` und prefetcht
daher ohnehin nicht.

## Folge daraus: neue Detailseiten bekommen kein dynamisches Segment

Der Trip Builder braucht ebenfalls eine "eine Ressource pro Aufruf"-Seite. Er
liegt trotzdem **nicht** unter `/trip/[id]`, sondern unter `/trip?id=<uuid>`:

* `/trip` ist ein statisches Segment, wird also ganz normal vorgerendert,
* die Trip-ID kommt per `useSearchParams()` zur Laufzeit,
* damit existiert ein Prefetch-Artefakt, und es gibt weder Edge-Runtime-Zwang
  noch die oben beschriebenen Konsolen-404er.

`useSearchParams()` braucht in einer vorgerenderten Seite eine
`<Suspense>`-Grenze — genauso wie auf `/explore`.

## Regel fuer neue Links

Jeder neue Link auf eine Routenseite (`<Link href={routeHref(route)}>`, frueher
`/routedetail/…`) bekommt `prefetch={false}`. Sonst kommen die Konsolen-404er
zurueck.

## Nachtrag: Detailseite wird serverseitig gerendert (Issue #34)

Seit Issue #34 (Block 2) ist `app/routedetail/[id]/page.tsx` eine
Server-Komponente: Sie laedt die Route pro Request aus Supabase
(`lib/routeSeo.ts`), setzt Titel/Beschreibung/Canonical per
`generateMetadata()`, rendert JSON-LD und uebergibt die Daten an
`RouteDetailClient.tsx` (der bisherige Client-Code). Unbekannte IDs liefern
`notFound()` (404).

Die Abschnitte oben ("laedt alle Inhalte erst im Browser") beschreiben den
Stand davor. **An der `prefetch={false}`-Regel aendert sich nichts:** Die Seite
laeuft weiterhin in der Edge-Runtime, ohne `generateStaticParams()`, und wird
pro Request gerendert. Es gibt also nach wie vor kein vorgerendertes
Prefetch-Artefakt, ein Hintergrund-Prefetch wuerde auf Cloudflare Pages
weiterhin im 404 landen. Die Regel faellt erst weg, wenn die Detailseiten
vorgerendert werden (z. B. `generateStaticParams()` ueber alle Routen-IDs).

## Sprechende URLs: `/routes/<slug>` (Issue #37)

* **Adresse:** `/routes/<slug>`, z. B. `/routes/road-to-hana`. Der Slug steht
  in der Spalte `routes.slug` (unique, not null) und wird **einmal** erzeugt –
  aendert sich ein Titel spaeter, bleibt die Adresse gleich. Quelle ist
  `title_en` (Fallback `title`); bei Duplikaten wird das Land angehaengt
  (`road-to-hana-usa`), danach `-2`, `-3`, ….
  Migration: `supabase/migrations/20261205200000_routes_slug.sql` (Funktion
  `public.slugify`, Trigger `routes_set_slug` fuer neue Routen / leeren Slug).
* **Seite:** `app/routes/[slug]/` (page.tsx, RouteDetailClient.tsx,
  opengraph-image.tsx, twitter-image.tsx), weiterhin Edge-Runtime ohne
  `generateStaticParams()` → **`prefetch={false}` bleibt Pflicht.**
* **Laden:** `loadRoute(key)` in `lib/routeSeo.ts` sucht per `slug`; ist der
  Parameter eine UUID, per `id` – und die Seite leitet dann mit
  `permanentRedirect` (308) auf `/routes/<slug>` um, Query-Parameter (z. B.
  `?from=…`) bleiben erhalten. Unbekannter Slug/ID → `notFound()` (404).
* **Canonical / og:url / JSON-LD** zeigen auf `/<lang>/routes/<slug>` (seit Issue #40, siehe unten).
* **Alte Adresse:** `app/routedetail/[id]/page.tsx` ist nur noch eine
  Umleitung `/routedetail/<id>` → 308 `/routes/<slug>` (inkl. Query),
  unbekannte ID → 404.
* **Links:** immer `routeHref(route)` aus `lib/routeHref.ts`
  (`/routes/<slug>`, ohne Slug `/routes/<id>` → Umleitung). Daten, aus denen
  Links gebaut werden, muessen deshalb `slug` mitladen (`select("*")`, bzw.
  explizit in `ROUTE_COLUMNS` (/plan) und `TRIP_SELECT` (lib/trips.ts)).
* **Intern** bleiben die IDs unveraendert: `saved_routes`, `trip_stops` usw.
  speichern weiter `route_id`; die Detailseite speichert per `route.id`.

## Sprach-Präfix: `/de`, `/en`, `/ru` (Issue #40)

* **Ordner:** feste Sprachordner `app/de`, `app/en`, `app/ru` – **kein**
  dynamisches `[lang]`-Segment. Jeder Sprachordner hat ein eigenes Root-Layout
  (`app/<lang>/layout.tsx`, `<html lang="…">`); `/admin` hat ein eigenes
  (`app/admin/layout.tsx`, englisch). Alle nutzen `app/RootDocument.tsx`.
* **Seiten-Code nur einmal:** in `app/_pages/…` (privater Ordner, kein
  Routing). Die Dateien in `app/<lang>/…` sind dünne Wrapper, z. B.
  `export { default } from "../../_pages/explore/page";` bzw.
  `export { default, metadata } from "../../_pages/explore/layout";`.
  **Neue Seite:** Code in `app/_pages/<seite>/` anlegen und in allen drei
  Sprachordnern denselben Wrapper ergänzen.
* **Statisch vs. Edge:** Die normalen Seiten haben weder `runtime = "edge"`
  noch `generateStaticParams` – Next.js rendert sie beim Build als statisches
  HTML vor, next-on-pages liefert sie als Dateien aus (keine Function).
  Edge-Funktionen gibt es nur für:
  `app/<lang>/routes/[slug]/page.tsx` (Wrapper um
  `app/_pages/routes/[slug]/RouteDetailPage.tsx`, `routeDetailPage("<lang>")`),
  `app/og/routes/[slug]/route.tsx` (Vorschaubild, eine Funktion für alle
  Sprachen), `app/api/*` und `app/sitemap.ts`.
* **Warum so (Größenlimit):** next-on-pages bündelt jede Edge-Route einzeln
  (ca. 0,5–2,3 MB pro Funktion), Cloudflare erlaubt insgesamt 25 MiB. Mit
  `runtime = "edge"` für alles unter `[lang]` waren es 21 Funktionen / 37 MB.
  Deshalb: kein `opengraph-image.tsx` / `twitter-image.tsx` pro Sprachordner
  (og:image/twitter:image setzt `generateMetadata` auf `/og/routes/<slug>`),
  und `/<lang>/routedetail/<uuid>` ist eine statische Umleitung in
  `next.config.ts` statt einer Seite. **Vor jeder neuen Edge-Route prüfen**,
  ob sie wirklich nötig ist (Build Summary von
  `npx @cloudflare/next-on-pages@1.13.16`).
* **Prefetch:** Die statischen Seiten haben wieder Prefetch-Payloads, `Link`
  aus `lib/i18n/navigation.tsx` verhält sich wie `next/link`.
  `prefetch={false}` bei Routen-Links bleibt Pflicht.
* **Sprachwechsel lädt die Seite neu:** /de → /en wechselt das Root-Layout,
  Next.js macht dabei eine vollständige Navigation statt eines
  Client-Übergangs.
* **Weiterleitung:** `middleware.ts` (bewusst nicht `proxy.ts`: der laeuft in
  Next.js 16 immer in Node.js, Cloudflare Pages kann nur Edge). Adressen ohne
  Präfix → 307 auf `/<lang>/…`, Query bleibt. Sprache: Cookie `lang` →
  `Accept-Language` → `en`. Adressen mit Präfix, `/admin`, `/api`, `/_next`,
  `/og`, `sitemap.xml`, `robots.txt` und Dateien laufen gar nicht durch die
  Middleware – also nie eine automatische Umleitung in eine andere Sprache.
* **Alte Adresse** `/routedetail/<uuid>` → Middleware → 307
  `/<lang>/routes/<uuid>` → 308 `/<lang>/routes/<slug>`.
  `/<lang>/routedetail/<uuid>` → 308 (`redirects()` in `next.config.ts`) →
  `/<lang>/routes/<uuid>` → 308 `/<lang>/routes/<slug>`. Query bleibt jeweils
  erhalten, unbekannte ID → 404.
* **Links:** interne Pfade ohne Präfix schreiben (`"/explore"`,
  `routeHref(route)`), `Link` / `useRouter` / `usePathname` aus
  `lib/i18n/navigation.tsx` setzen bzw. entfernen den Präfix. Server-Code:
  `localePath(lang, path)` bzw. `routeHref(route, query, lang)`.
  `prefetch={false}` bei Routen-Links bleibt Pflicht.
* **Sprachwechsel:** `setLang()` setzt das Cookie `lang` (1 Jahr) und wechselt
  auf dieselbe Seite in der anderen Sprache. Alte localStorage-Einstellung
  `language` wird einmalig ins Cookie übernommen.

## SEO pro Sprache: Canonical, hreflang, Sitemap (Issue #40, Block 5/6)

* **Metadaten pro Sprache:** Seitentitel und Beschreibungen stehen in
  `lib/i18n/{en,de,ru}.ts` (Abschnitt „SEO“, Keys `seo.<seite>.title` /
  `.description`). `pageMetadata({ lang, path, page })` aus `lib/seo.ts` baut
  daraus Titel, Beschreibung, Open Graph (`og:locale` `de_DE|en_US|ru_RU`),
  Canonical und hreflang. `path` immer **ohne** Präfix.
* **Wrapper:** `app/_pages/<seite>/layout.tsx` exportiert
  `metadataFor = seoPageMetadata("<key>", "/<seite>")`; die Wrapper
  `app/<lang>/<seite>/layout.tsx` setzen `export const metadata = metadataFor("<lang>")`.
  Startseite: `homeMetadata(lang)` / `homePage(lang)` aus `app/_pages/page.tsx`.
  Root-Layouts: `rootMetadataFor(lang)` aus `app/RootDocument.tsx`.
  **Neue Seite:** Texte in allen drei Wörterbüchern ergänzen, `SeoPage` in
  `lib/seo.ts` erweitern, Wrapper in allen drei Sprachordnern.
* **Canonical** zeigt auf die eigene Sprachversion (`/de/explore`),
  **hreflang** (`alternates.languages`) auf `de`, `en`, `ru` und
  `x-default` = `/en/…`. Private Seiten (`noindex`) haben beides nicht.
* **Routenseiten:** Titel/Beschreibung aus `title_<lang>` /
  `description_<lang>`, Fallback Englisch → Deutsch → alte Spalte (wie
  `localizedRouteText` im Client). JSON-LD (`TouristTrip`) mit `inLanguage`
  und der Adresse der Sprachversion.
* **Vorschaubild:** eine Edge-Funktion `/og/routes/<slug>`, Sprache per
  `?lang=de|ru` (ohne Parameter Englisch). Die Routenseiten unter `/de` und
  `/ru` hängen den Parameter in `og:image` an.
* **Rechtstexte** (`/legal/*`) gibt es nur auf Deutsch: unter allen drei
  Präfixen erreichbar, Canonical aber immer `/de/legal/…`, keine hreflang
  (`pageMetadata({ legal: true })`). Der Text trägt `lang="de"`.
* **Sitemap** (`app/sitemap.ts`): jede Seite und Route einmal pro Sprache,
  jeweils mit allen hreflang-Verweisen (`alternates.languages`).
  Rechtstexte nur als `/de/legal/…`. Private Seiten fehlen.
* **robots.txt** (`app/robots.ts`): gesperrt sind `/admin`, `/api/` sowie
  `/<lang>/profile`, `/<lang>/login`, `/<lang>/reset-password`.
  `/<lang>/my-trips` und `/<lang>/trip` bleiben erlaubt, damit Google ihr
  `noindex` sieht.
* **Cookie-Banner / Google Maps** übernehmen die Sprache der Adresse:
  Banner über `useLanguage()` (Texte de/en/ru), Maps-JS-API mit
  `&language=` aus `<html lang>` (`lib/googleMaps.ts`), eingebettete Karte der
  Routenseite mit `hl=<lang>` (`localizeMapsEmbedUrl`).
