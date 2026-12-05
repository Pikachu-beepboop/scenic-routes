import { notFound, permanentRedirect, redirect } from "next/navigation";
import { supabasePublic, withTimeout } from "../../../lib/supabase";
import { isUuid, routeHref, toQueryString, type SearchParams } from "../../../lib/routeHref";

// Alte Adresse /routedetail/<id> (bis Issue #37). Leitet dauerhaft (308) auf
// /routes/<slug> um und behält Query-Parameter (z. B. ?from=…), damit alte
// Links, Lesezeichen und geteilte Links weiter funktionieren.
// Unbekannte ID -> 404. Neue Links zeigen nie hierher (siehe lib/routeHref.ts).
export const runtime = "edge";

type PageProps = { params: Promise<{ id: string }>; searchParams: Promise<SearchParams> };

export default async function LegacyRouteDetailRedirect({ params, searchParams }: PageProps) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  // notFound()/redirect() werfen intern – deshalb erst nach dem try/catch.
  let slug: string | null = null;
  let missing = false;
  let failed = false;
  try {
    const { data, error } = await withTimeout(
      supabasePublic.from("routes").select("id, slug").eq("id", id).maybeSingle(),
      10000
    );
    if (error) {
      console.error("routedetail redirect: lookup failed:", error);
      failed = true;
    } else if (!data) {
      missing = true;
    } else {
      slug = (data as { slug?: string | null }).slug ?? null;
    }
  } catch (err) {
    console.error("routedetail redirect: lookup failed:", err);
    failed = true;
  }

  if (missing) notFound();

  // Supabase nicht erreichbar (oder Slug fehlt noch): vorübergehend auf
  // /routes/<id> weiterleiten – die Seite dort lädt notfalls im Browser nach
  // und leitet selbst auf den Slug um.
  const query = toQueryString(await searchParams, ["id"]);
  if (failed || !slug) redirect(routeHref(id, query));
  permanentRedirect(routeHref({ id, slug }, query));
}
