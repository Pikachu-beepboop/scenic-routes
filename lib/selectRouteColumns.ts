import { withTimeout } from "./supabase";

/**
 * Abfrage auf `routes` mit fester Spaltenliste statt `select("*")` – robust
 * gegen Spalten, die es (noch) nicht gibt.
 *
 * Fehlt eine Spalte in der Datenbank (PostgREST-Fehler 42703 "column
 * routes.x does not exist"), wird sie weggelassen und erneut gefragt
 * (höchstens 5 Versuche). Klappt es dann immer noch nicht, wird als letzte
 * Rückfallebene `select("*")` geladen. Ein Fehler dieser letzten Abfrage wird
 * geworfen.
 *
 * `build` bekommt den fertigen Select-String und baut daraus die Abfrage,
 * z. B. mit `.order()`, `.range()`, `.limit()` oder `.eq()`:
 *
 *   const rows = await selectRouteColumns<Row>(
 *     ["id", "title", "image_url"],
 *     (select) => supabasePublic.from("routes").select(select).limit(200),
 *     { label: "planTeaserPhotos" },
 *   );
 *
 * Fehlende Spalten werden pro Seitenaufruf gemerkt, damit Folgeabfragen
 * (z. B. weitere Seiten beim seitenweisen Laden) nicht erneut scheitern.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type QueryResult = { data: any; error: any };

const MAX_ATTEMPTS = 5;
const knownMissing = new Set<string>();

export async function selectRouteColumns<T = Record<string, unknown>>(
  columns: readonly string[],
  build: (select: string) => PromiseLike<QueryResult>,
  options: { label?: string; timeoutMs?: number } = {},
): Promise<T[]> {
  const { label = "selectRouteColumns", timeoutMs = 10000 } = options;
  let current = columns.filter((c) => !knownMissing.has(c));

  for (let attempt = 0; attempt < MAX_ATTEMPTS && current.length > 0; attempt++) {
    const { data, error } = await withTimeout(build(current.join(", ")), timeoutMs);
    if (!error) return (data as T[]) || [];
    const missing = /column\s+\S*?\.?"?(\w+)"?\s+does not exist/i.exec(error.message ?? "")?.[1];
    if (error.code !== "42703" || !missing || !current.includes(missing)) break;
    console.warn(`${label}: Spalte "${missing}" fehlt in routes – wird weggelassen.`);
    knownMissing.add(missing);
    current = current.filter((c) => c !== missing);
  }

  const { data, error } = await withTimeout(build("*"), timeoutMs);
  if (error) throw error;
  return (data as T[]) || [];
}
