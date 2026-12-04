-- NEU: Hintergrundbilder (Slideshow) oben auf der Explore-Seite
-- Admins wählen im Admin-Tab "Explore Hero" Routen aus und legen die Reihenfolge fest.
--   hero_slide = true  -> Routenfoto erscheint in der Slideshow
--   hero_order         -> Reihenfolge (1 = erstes Routenbild nach dem Waldbild)
-- Schreiben dürfen nur Admins (bestehende RLS-Policies auf routes mit is_admin()).
-- Lesen ist wie bei allen Routen-Spalten öffentlich.

alter table public.routes
  add column if not exists hero_slide boolean not null default false,
  add column if not exists hero_order integer;
