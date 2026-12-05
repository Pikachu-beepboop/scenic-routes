"use client";

// Clientseitiger Loader + kleine Helfer für die Google-Maps-JavaScript-API
// (Places-Autocomplete und Directions) auf /plan.
//
// WICHTIG — Key-Trennung (Issue #24):
//   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY  -> genau hier, ausschliesslich im Browser.
//                                      Per HTTP-Referrer auf die eigene Domain
//                                      beschränkt, darf deshalb ins Bundle.
//   GOOGLE_MAPS_API_KEY              -> ausschliesslich serverseitig im
//                                      Geocoding-Skript (scripts/geocode-routes.ts).
// Die beiden Keys werden nie vermischt; der Server-Key taucht in dieser Datei
// (und in keiner anderen Client-Datei) auf.

/* eslint-disable @typescript-eslint/no-explicit-any */

export const GOOGLE_MAPS_BROWSER_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

/**
 * NEU: Die Grundstrecke (direkte Route Start -> Ziel) wird mit aktueller
 * Verkehrslage angefragt. Das ändert nur, WELCHE Route Google empfiehlt —
 * näher an dem, was google.com/maps zeigt. Die Fahrzeiten, mit denen die
 * Umweg-Messung rechnet (`leg.duration`), bleiben verkehrsunabhängig und
 * damit mit den Kandidaten-Anfragen vergleichbar.
 *
 * Kosten: genau eine Anfrage pro Klick auf "Calculate Route" wird in Googles
 * höherer Preisstufe (mit Verkehrsdaten) abgerechnet. Auf false setzen, um
 * das abzuschalten.
 */
export const USE_TRAFFIC_FOR_BASELINE = true;

const CALLBACK_NAME = "__scenicRoutesGoogleMapsReady";
const SCRIPT_ID = "scenic-routes-google-maps";

let loaderPromise: Promise<any> | null = null;

/**
 * Sprache der Karte (Beschriftungen, Autocomplete, Wegbeschreibung) = Sprache
 * der Adresse (Issue #40). Das Root-Layout setzt <html lang="de|en|ru"> aus
 * /de, /en, /ru; ein Sprachwechsel lädt die Seite neu, das Skript wird also
 * pro Sprache frisch geladen.
 */
function mapsLanguageParam(): string {
  const lang = document.documentElement.lang;
  return ["de", "en", "ru"].includes(lang) ? `&language=${lang}` : "";
}

/**
 * Eingebettete Google-Maps-Karte (iframe, Adresse aus routes.google_maps) in
 * der Sprache der Seite: setzt bzw. ersetzt den Parameter hl. Andere Adressen
 * bleiben unverändert.
 */
export function localizeMapsEmbedUrl(src: string, lang: string): string {
  try {
    const url = new URL(src);
    if (!/(^|\.)google\.[a-z.]+$/i.test(url.hostname) || !url.pathname.startsWith("/maps")) return src;
    url.searchParams.set("hl", lang);
    return url.toString();
  } catch {
    return src;
  }
}

/** true, wenn überhaupt ein Browser-Key konfiguriert ist. */
export function hasGoogleMapsKey(): boolean {
  return GOOGLE_MAPS_BROWSER_KEY.length > 0;
}

/**
 * Lädt die Maps-JS-API genau einmal und liefert `google.maps`.
 * Mehrfache Aufrufe teilen sich dasselbe Promise.
 */
export function loadGoogleMaps(): Promise<any> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Google Maps läuft nur im Browser"));
  }

  const existing = (window as any).google?.maps;
  if (existing?.DirectionsService) return Promise.resolve(existing);

  if (loaderPromise) return loaderPromise;

  if (!hasGoogleMapsKey()) {
    return Promise.reject(
      new Error("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ist nicht gesetzt")
    );
  }

  loaderPromise = new Promise((resolve, reject) => {
    (window as any)[CALLBACK_NAME] = () => {
      const maps = (window as any).google?.maps;
      if (maps) resolve(maps);
      else reject(new Error("Google Maps wurde geladen, ist aber nicht verfügbar"));
    };

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src =
      "https://maps.googleapis.com/maps/api/js" +
      `?key=${encodeURIComponent(GOOGLE_MAPS_BROWSER_KEY)}` +
      "&libraries=places,geometry" +
      mapsLanguageParam() +
      "&loading=async" +
      `&callback=${CALLBACK_NAME}`;
    script.onerror = () => {
      // Damit ein späterer Versuch (z.B. nach Netzwerk-Aussetzer) neu laden darf.
      loaderPromise = null;
      script.remove();
      reject(new Error("Google Maps konnte nicht geladen werden"));
    };

    document.head.appendChild(script);
  });

  return loaderPromise;
}

export type PlaceSuggestion = {
  /** Place-ID, falls vorhanden — sonst der Text selbst (nur als React-Key genutzt). */
  id: string;
  /** Anzeigetext, der 1:1 als origin/destination an Directions geht. */
  text: string;
};

/**
 * Autocomplete-Vorschläge für ein Freitext-Feld.
 *
 * Bevorzugt die aktuelle Places-API (`AutocompleteSuggestion`) und fällt auf
 * den klassischen `AutocompleteService` zurück, falls der Key/die geladene
 * API-Version die neue Variante nicht anbietet. Die Vorschläge werden bewusst
 * in einer eigenen Dropdown-Liste gerendert (statt mit dem Google-Widget),
 * damit das bestehende Design-/Variablensystem erhalten bleibt.
 */
export async function fetchPlaceSuggestions(
  input: string
): Promise<PlaceSuggestion[]> {
  const trimmed = input.trim();
  if (trimmed.length < 3) return [];

  const maps = await loadGoogleMaps();
  const places = maps.places;
  if (!places) return [];

  if (typeof places.AutocompleteSuggestion?.fetchAutocompleteSuggestions === "function") {
    const response = await places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: trimmed,
    });

    const suggestions: any[] = response?.suggestions ?? [];
    return suggestions
      .map((suggestion) => {
        const prediction = suggestion?.placePrediction;
        const text: string = prediction?.text?.toString?.() ?? prediction?.text?.text ?? "";
        return { id: prediction?.placeId || text, text };
      })
      .filter((suggestion) => suggestion.text.length > 0);
  }

  if (typeof places.AutocompleteService === "function") {
    const service = new places.AutocompleteService();
    const predictions = await new Promise<any[]>((resolve) => {
      service.getPlacePredictions({ input: trimmed }, (result: any, status: any) => {
        resolve(status === places.PlacesServiceStatus?.OK && result ? result : []);
      });
    });

    return predictions
      .map((prediction) => ({
        id: prediction.place_id || prediction.description,
        text: prediction.description as string,
      }))
      .filter((suggestion) => Boolean(suggestion.text));
  }

  return [];
}

/**
 * Wegpunkt einer Directions-Anfrage. `stopover: false` = reiner
 * Durchfahrtspunkt (zwingt die Strecke durch einen Korridor, ohne Halt und
 * ohne eigenen Abschnitt in der Antwort). Standard ist ein echter Halt.
 */
export type DirectionsWaypoint = { lat: number; lng: number; stopover?: boolean };

/**
 * Berechnet eine Fahrstrecke von `origin` nach `destination`, optional über
 * Zwischenstopps.
 *
 * `optimizeWaypoints` ist standardmässig aus: die Reihenfolge kommt bereits
 * sortiert aus der Vorauswahl (siehe lib/routeCorridor.ts), und bei mehreren
 * ausgewählten Routen darf Google sie nicht umsortieren — es würde sonst
 * Start und Ende derselben Panoramastrecke auseinanderreissen.
 *
 * Eingeschaltet wird sie nur an einer Stelle: bei der Umweg-Messung einer
 * einzelnen Route (lib/routeDetour.ts). Dort sind es genau zwei Wegpunkte,
 * Google kann also nichts anderes tun, als die günstigere der beiden
 * Fahrtrichtungen zu wählen — und genau die will die Messung wissen.
 *
 * NEU:
 *   `alternatives` — Google liefert bis zu drei Streckenvarianten statt nur
 *                    seiner Empfehlung. Funktioniert nur ohne Wegpunkte.
 *   `traffic`      — Routenwahl mit aktueller Verkehrslage (Abfahrt jetzt).
 */
export async function computeDirections(
  origin: string,
  destination: string,
  waypoints: DirectionsWaypoint[] = [],
  options: { optimizeWaypoints?: boolean; alternatives?: boolean; traffic?: boolean } = {}
): Promise<any> {
  const maps = await loadGoogleMaps();
  const service = new maps.DirectionsService();

  const request: any = {
    origin,
    destination,
    travelMode: maps.TravelMode.DRIVING,
    optimizeWaypoints: options.optimizeWaypoints ?? false,
    waypoints: waypoints.map((point) => ({
      location: new maps.LatLng(point.lat, point.lng),
      stopover: point.stopover ?? true,
    })),
  };

  if (options.alternatives && waypoints.length === 0) {
    request.provideRouteAlternatives = true;
  }

  if (options.traffic) {
    request.drivingOptions = {
      departureTime: new Date(),
      trafficModel: maps.TrafficModel?.BEST_GUESS ?? "bestguess",
    };
  }

  return new Promise((resolve, reject) => {
    service.route(request, (result: any, status: any) => {
      if (status === maps.DirectionsStatus.OK && result) resolve(result);
      else reject(new Error(String(status)));
    });
  });
}

/**
 * NEU: Die Grundstrecke für den Route Planner — mit Alternativen und (falls
 * aktiviert) Verkehrslage. Lehnt Google die Anfrage mit Verkehrsdaten ab
 * (z.B. weil der Key dafür nicht freigeschaltet ist), wird sie einmal ohne
 * Verkehrsdaten wiederholt, damit der Planner trotzdem funktioniert.
 */
export async function computeBaselineDirections(
  origin: string,
  destination: string
): Promise<any> {
  if (USE_TRAFFIC_FOR_BASELINE) {
    try {
      return await computeDirections(origin, destination, [], {
        alternatives: true,
        traffic: true,
      });
    } catch (err) {
      console.warn("plan: Grundstrecke mit Verkehrslage fehlgeschlagen, rechne ohne", err);
    }
  }

  return computeDirections(origin, destination, [], { alternatives: true });
}

/** NEU: Eine von Google gelieferte Streckenvariante, für die Auswahl über der Karte. */
export type RouteOption = {
  /** Index in `result.routes`. */
  index: number;
  /** Googles Kurzbeschreibung, z.B. "E45" oder "A10" — kann leer sein. */
  summary: string;
  km: number;
  seconds: number;
};

/** NEU: Alle Streckenvarianten einer Directions-Antwort. */
export function listRouteOptions(result: any): RouteOption[] {
  const allRoutes: any[] = result?.routes ?? [];

  return allRoutes.map((route, index) => {
    let meters = 0;
    let seconds = 0;
    for (const leg of (route?.legs ?? []) as any[]) {
      meters += leg?.distance?.value ?? 0;
      seconds += leg?.duration?.value ?? 0;
    }
    return {
      index,
      summary: typeof route?.summary === "string" ? route.summary : "",
      km: meters / 1000,
      seconds,
    };
  });
}

/**
 * NEU: Dieselbe Directions-Antwort, reduziert auf genau eine Streckenvariante.
 *
 * Alle anderen Helfer hier (overviewPathToLngLat, summarizeDirections) und
 * der DirectionsRenderer lesen `routes[0]` — mit der reduzierten Antwort
 * arbeiten sie ohne Änderung auf der gewählten Variante.
 */
export function pickRoute(result: any, index: number): any {
  const allRoutes: any[] = result?.routes ?? [];
  const route = allRoutes[index] ?? allRoutes[0];
  if (!route) return result;
  return { ...result, routes: [route] };
}

/**
 * Die von Google gewählte Wegpunkt-Reihenfolge (`waypoint_order`) — aber nur
 * die Antwort auf die einzige Frage, die uns interessiert: hat Google die
 * beiden übergebenen Wegpunkte vertauscht?
 *
 * Fehlt das Feld (ältere API-Variante, Anfrage ohne Optimierung), lautet die
 * Antwort "nein" — dann gilt die Reihenfolge, die wir geschickt haben.
 */
export function waypointsWereSwapped(result: any): boolean {
  const order: unknown = result?.routes?.[0]?.waypoint_order;
  return Array.isArray(order) && order.length === 2 && order[0] === 1;
}

/**
 * Ein Punkt aus einer Directions-Antwort als [lng, lat].
 *
 * `overview_path` liefert normalerweise `google.maps.LatLng`-Objekte mit den
 * Methoden lat()/lng(); je nach API-Variante können es aber auch schlichte
 * `{ lat, lng }`-Literale sein. Beides wird hier akzeptiert — der frühere Code
 * rief blind `point.lng()` auf und wäre am Literal mit einem TypeError
 * ausgestiegen (Issue #26).
 */
function toLngLat(point: any): [number, number] | null {
  if (!point) return null;

  const lat = typeof point.lat === "function" ? point.lat() : point.lat;
  const lng = typeof point.lng === "function" ? point.lng() : point.lng;

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return [lng, lat];
}

/**
 * Dekodiert eine Google-Encoded-Polyline ("overview_polyline.points").
 * Wird nur als Rückfallebene gebraucht, wenn `overview_path` fehlt.
 */
function decodePolyline(encoded: string): [number, number][] {
  const points: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    for (const axis of [0, 1]) {
      let result = 0;
      let shift = 0;
      let byte: number;

      do {
        byte = encoded.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20 && index < encoded.length);

      const delta = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
      if (axis === 0) lat += delta;
      else lng += delta;
    }

    points.push([lng / 1e5, lat / 1e5]);
  }

  return points;
}

/**
 * Die Übersichts-Polylinie einer Directions-Antwort als [lng, lat]-Paare.
 *
 * Reihenfolge der Quellen: `overview_path` (Normalfall), sonst die kodierte
 * `overview_polyline`, sonst die Stützpunkte der einzelnen Steps. Liefert eine
 * Antwort keine davon, kommt ein leeres Array zurück — und das Korridor-
 * Matching findet dann garantiert nichts, weshalb der Aufrufer diesen Fall
 * sichtbar machen sollte statt ihn als "keine Treffer" zu verkaufen.
 */
export function overviewPathToLngLat(result: any): [number, number][] {
  const route = result?.routes?.[0];

  const overviewPath: any[] = route?.overview_path ?? [];
  const fromPath = overviewPath
    .map(toLngLat)
    .filter((point): point is [number, number] => point !== null);
  if (fromPath.length >= 2) return fromPath;

  const encoded: unknown = route?.overview_polyline?.points ?? route?.overview_polyline;
  if (typeof encoded === "string" && encoded.length > 0) {
    const fromPolyline = decodePolyline(encoded);
    if (fromPolyline.length >= 2) return fromPolyline;
  }

  const fromSteps: [number, number][] = [];
  for (const leg of (route?.legs ?? []) as any[]) {
    for (const step of (leg?.steps ?? []) as any[]) {
      const stepPath: any[] = step?.path ?? [step?.start_location, step?.end_location];
      for (const point of stepPath) {
        const converted = toLngLat(point);
        if (converted) fromSteps.push(converted);
      }
    }
  }

  return fromSteps;
}

/** Gesamtstrecke (km) und Gesamtdauer (Sekunden) über alle Legs. */
export function summarizeDirections(result: any): { km: number; seconds: number } {
  const legs: any[] = result?.routes?.[0]?.legs ?? [];
  let meters = 0;
  let seconds = 0;

  for (const leg of legs) {
    meters += leg?.distance?.value ?? 0;
    seconds += leg?.duration?.value ?? 0;
  }

  return { km: meters / 1000, seconds };
}