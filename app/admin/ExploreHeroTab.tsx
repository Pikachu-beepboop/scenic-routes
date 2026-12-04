'use client';

// NEU: Admin-Tab "Explore Hero" – wählt die Routen für die wechselnden
// Hintergrundbilder oben auf der Explore-Seite (/explore) und ihre Reihenfolge.
// Gespeichert in routes.hero_slide + routes.hero_order (Migration 20261204190000).
// Schreiben erlaubt die Datenbank nur Admins (RLS mit is_admin()).
// Das Waldbild (/forest.jpg) bleibt immer das erste Bild.
// Ist keine Route ausgewählt, zeigt die Explore-Seite wie bisher die 4 bestbewerteten Routen.

import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';

type HeroRoute = {
  id: string;
  title_en: string | null;
  country: string | null;
  image_url: string | null;
  scenic_score: number | null;
  hero_slide: boolean | null;
  hero_order: number | null;
};

// Empfehlung: jedes Bild wird beim Öffnen der Seite geladen – mehr Bilder = langsamere Seite
const RECOMMENDED_MAX = 6;

export default function ExploreHeroTab() {
  const [routes, setRoutes] = useState<HeroRoute[] | null>(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    const { data, error: err } = await supabase
      .from('routes')
      // GEÄNDERT: 'rating' gibt es in der Tabelle nicht – die Bewertung steht in scenic_score
      .select('id, title_en, country, image_url, scenic_score, hero_slide, hero_order')
      .order('title_en', { ascending: true });
    if (err) {
      // Häufigster Grund: Migration noch nicht ausgeführt (Spalten fehlen)
      setError(
        err.message.includes('hero_')
          ? 'Die Spalten hero_slide / hero_order fehlen. Bitte zuerst die SQL-Migration 20261204190000_routes_explore_hero.sql in Supabase ausführen.'
          : err.message,
      );
      return;
    }
    setRoutes((data as HeroRoute[]) || []);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Daten beim Öffnen des Tabs laden
    load();
  }, [load]);

  const selected = useMemo(
    () =>
      (routes || [])
        .filter((r) => r.hero_slide)
        .sort((a, b) => (a.hero_order ?? 0) - (b.hero_order ?? 0)),
    [routes],
  );

  const available = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (routes || []).filter(
      (r) =>
        !r.hero_slide &&
        (!q || (r.title_en || '').toLowerCase().includes(q) || (r.country || '').toLowerCase().includes(q)),
    );
  }, [routes, search]);

  // Fallback-Vorschau: was die Explore-Seite zeigt, wenn nichts ausgewählt ist
  const fallback = useMemo(
    () =>
      (routes || [])
        .filter((r) => r.image_url)
        .sort((a, b) => (Number(b.scenic_score) || 0) - (Number(a.scenic_score) || 0))
        .slice(0, 4),
    [routes],
  );

  /** Schreibt die Reihenfolge 1..n für die übergebene Liste und aktualisiert den Zustand. */
  async function saveOrder(list: HeroRoute[], removedId?: string) {
    setBusy(true);
    try {
      const updates = list.map((r, i) =>
        supabase.from('routes').update({ hero_slide: true, hero_order: i + 1 }).eq('id', r.id),
      );
      if (removedId) {
        updates.push(supabase.from('routes').update({ hero_slide: false, hero_order: null }).eq('id', removedId));
      }
      const results = await Promise.all(updates);
      const failed = results.find((res) => res.error);
      if (failed?.error) {
        alert(`Speichern fehlgeschlagen: ${failed.error.message}`);
        await load();
        return;
      }
      const orderMap = new Map(list.map((r, i) => [r.id, i + 1]));
      setRoutes((prev) =>
        prev
          ? prev.map((r) =>
              orderMap.has(r.id)
                ? { ...r, hero_slide: true, hero_order: orderMap.get(r.id)! }
                : r.id === removedId
                  ? { ...r, hero_slide: false, hero_order: null }
                  : r,
            )
          : prev,
      );
    } finally {
      setBusy(false);
    }
  }

  function add(route: HeroRoute) {
    if (!route.image_url) return;
    saveOrder([...selected, route]);
  }

  function remove(route: HeroRoute) {
    saveOrder(selected.filter((r) => r.id !== route.id), route.id);
  }

  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= selected.length) return;
    const next = [...selected];
    [next[index], next[target]] = [next[target], next[index]];
    saveOrder(next);
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 text-gray-900">Explore hero</h1>
      <p className="text-gray-400 mb-10">
        Die wechselnden Hintergrundbilder oben auf der Explore-Seite. Das Waldbild bleibt immer das erste Bild,
        danach folgen die Routen hier in dieser Reihenfolge (Wechsel alle 7 Sekunden).
      </p>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 mb-6">{error}</div>
      )}

      {!routes && !error && (
        <div className="flex items-center gap-3 text-gray-400 py-12 justify-center">
          <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading routes...</span>
        </div>
      )}

      {routes && (
        <>
          {/* Aktuelle Slideshow */}
          <section className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-400 mb-4">
              In der Slideshow ({selected.length})
            </h2>

            <div className="flex items-center gap-4 p-3 border border-gray-100 bg-gray-50 rounded-lg mb-2">
              <span className="w-8 text-center text-sm font-bold text-gray-300">–</span>
              <img src="/forest.jpg" alt="" className="w-24 h-14 object-cover rounded-md bg-gray-200" />
              <span className="flex-1 text-sm text-gray-500">Waldbild (fest, immer zuerst)</span>
            </div>

            {selected.length === 0 && (
              <div className="rounded-lg border border-dashed border-gray-200 p-4 text-sm text-gray-500">
                Noch keine Route ausgewählt. Die Explore-Seite zeigt deshalb automatisch die 4 bestbewerteten Routen:{' '}
                <span className="text-gray-700">
                  {fallback.map((r) => r.title_en || '(ohne Titel)').join(', ') || '–'}
                </span>
              </div>
            )}

            <div className="space-y-2">
              {selected.map((route, i) => (
                <div
                  key={route.id}
                  className="flex items-center gap-4 p-3 border border-emerald-200 bg-emerald-50 rounded-lg"
                >
                  <span className="w-8 text-center text-sm font-bold text-emerald-700">{i + 1}</span>
                  <img
                    src={route.image_url || '/forest.jpg'}
                    alt=""
                    className="w-24 h-14 object-cover rounded-md bg-gray-200"
                    onError={(e) => {
                      e.currentTarget.src = '/forest.jpg';
                    }}
                  />
                  <span className="flex-1 text-sm font-medium text-gray-900">
                    {route.title_en || '(ohne Titel)'} <span className="text-gray-400">({route.country})</span>
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => move(i, -1)}
                      disabled={busy || i === 0}
                      className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                      aria-label="Nach oben"
                      title="Nach oben"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => move(i, 1)}
                      disabled={busy || i === selected.length - 1}
                      className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                      aria-label="Nach unten"
                      title="Nach unten"
                    >
                      ↓
                    </button>
                  </div>
                  <button
                    onClick={() => remove(route)}
                    disabled={busy}
                    className="text-red-500 hover:underline text-sm font-medium disabled:opacity-40"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {selected.length > RECOMMENDED_MAX && (
              <p className="mt-3 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
                Mehr als {RECOMMENDED_MAX} Bilder: Alle Bilder werden beim Öffnen der Explore-Seite geladen. Das
                macht die Seite langsamer, besonders am Handy.
              </p>
            )}
          </section>

          {/* Alle Routen */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-400 mb-4">All routes</h2>
            <input
              type="text"
              placeholder="Nach Route oder Land suchen..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-emerald-400 mb-4"
            />
            <div className="space-y-1 max-h-[32rem] overflow-y-auto">
              {available.map((route) => (
                <div
                  key={route.id}
                  className="flex items-center gap-4 p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                >
                  {route.image_url ? (
                    <img
                      src={route.image_url}
                      alt=""
                      loading="lazy"
                      className="w-20 h-12 object-cover rounded-md bg-gray-200"
                    />
                  ) : (
                    <span className="w-20 h-12 rounded-md bg-gray-100 text-[10px] text-gray-400 flex items-center justify-center">
                      kein Bild
                    </span>
                  )}
                  <span className="flex-1 text-sm text-gray-700">
                    {route.title_en || '(ohne Titel)'} <span className="text-gray-400">({route.country})</span>
                  </span>
                  <button
                    onClick={() => add(route)}
                    disabled={busy || !route.image_url}
                    title={route.image_url ? undefined : 'Diese Route hat kein Bild'}
                    className="text-blue-600 hover:underline text-sm font-medium disabled:text-gray-300 disabled:no-underline"
                  >
                    + Add to slideshow
                  </button>
                </div>
              ))}
              {available.length === 0 && <p className="text-sm text-gray-400 py-4">Keine Routen gefunden.</p>}
            </div>
          </section>
        </>
      )}
    </main>
  );
}