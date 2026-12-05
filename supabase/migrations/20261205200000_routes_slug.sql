-- NEU (Issue #37): Sprechende URLs für Routenseiten – /routes/<slug> statt /routedetail/<id>
--
-- * Spalte routes.slug (unique, not null). Der Slug wird EINMAL erzeugt und
--   bleibt danach stabil, auch wenn der Titel später geändert wird.
-- * Quelle: title_en (Fallback title).
-- * Doppelter Slug -> Land anhängen (road-to-hana-usa), immer noch doppelt
--   -> -2, -3, …
-- * Trigger: neue Routen (und Updates mit leerem Slug) bekommen automatisch
--   einen Slug -> der Admin-Import braucht keine Änderung.
-- * Die IDs bleiben intern unverändert (saved_routes, trip_stops, … speichern
--   weiter die ID). Bestehende RLS-Policies auf routes werden NICHT verändert.
--
-- WICHTIG: Im Supabase SQL Editor ausführen, BEVOR der PR gemergt wird – der
-- neue Code liest die Spalte routes.slug.
-- Das Skript kann gefahrlos mehrfach ausgeführt werden.

-- 1) Akzente entfernen (é -> e, ñ -> n, …)
create extension if not exists unaccent with schema extensions;

-- 2) slugify(text): "Großglockner Hochalpenstraße" -> "grossglockner-hochalpenstrasse"
create or replace function public.slugify(input text)
returns text
language sql
stable
set search_path = public, extensions, pg_catalog
as $$
  select trim(both '-' from left(
           trim(both '-' from regexp_replace(
             lower(unaccent(
               replace(replace(replace(replace(replace(replace(replace(
                 lower(coalesce(input, '')),
                 'ä', 'ae'), 'ö', 'oe'), 'ü', 'ue'), 'ß', 'ss'),
                 'æ', 'ae'), 'ø', 'oe'), 'œ', 'oe')
             )),
             '[^a-z0-9]+', '-', 'g'   -- alles außer a–z/0–9 -> "-", mehrfache "-" zusammengefasst
           )),
           80));
$$;

-- 3) Eindeutiger Slug für eine Route (Duplikat-Regel: Land, dann -2, -3, …).
--    p_id = eigene ID, damit die Route nicht mit sich selbst kollidiert.
create or replace function public.route_unique_slug(
  p_title text,
  p_country text,
  p_id public.routes.id%type
)
returns text
language plpgsql
volatile
set search_path = public, extensions, pg_catalog
as $$
declare
  base text := public.slugify(p_title);
  with_country text;
  candidate text;
  n integer := 2;
begin
  if base = '' then
    base := 'route';
  end if;

  if not exists (select 1 from public.routes r where r.slug = base and r.id is distinct from p_id) then
    return base;
  end if;

  -- Land anhängen (nur wenn es eins gibt und es nicht schon im Slug steht)
  with_country := public.slugify(base || ' ' || coalesce(p_country, ''));
  if public.slugify(p_country) <> '' and with_country <> base then
    base := with_country;
    if not exists (select 1 from public.routes r where r.slug = base and r.id is distinct from p_id) then
      return base;
    end if;
  end if;

  -- Immer noch doppelt: -2, -3, …
  loop
    candidate := trim(both '-' from left(base, 80 - length(n::text) - 1)) || '-' || n;
    exit when not exists (select 1 from public.routes r where r.slug = candidate and r.id is distinct from p_id);
    n := n + 1;
  end loop;
  return candidate;
end;
$$;

-- Titel/Land so lesen wie die App: leere Werte und "NULL"-Platzhalter aus dem
-- Import zählen als nicht gepflegt.
create or replace function public.route_clean_text(value text)
returns text
language sql
immutable
set search_path = pg_catalog
as $$
  select case when value is null or btrim(value) = '' or upper(btrim(value)) = 'NULL' then null else btrim(value) end;
$$;

-- 4) Spalte anlegen
alter table public.routes add column if not exists slug text;

-- 5) Bestehende Routen befüllen – mit derselben Regel wie der Trigger:
--    die erste Route bekommt den reinen Slug, weitere mit gleichem Titel das
--    Land (road-to-hana-usa), danach -2, -3, …
do $$
declare
  r record;
begin
  for r in
    select id, title, country
    from (
      select id,
             coalesce(public.route_clean_text(title_en), public.route_clean_text(title)) as title,
             public.route_clean_text(country) as country
      from public.routes
      where slug is null or btrim(slug) = ''
    ) t
    order by id
  loop
    update public.routes
       set slug = public.route_unique_slug(r.title, r.country, r.id)
     where id = r.id;
  end loop;
end;
$$;

-- 6) Unique + not null
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.routes'::regclass and conname = 'routes_slug_key'
  ) then
    alter table public.routes add constraint routes_slug_key unique (slug);
  end if;
end;
$$;

alter table public.routes alter column slug set not null;

-- 7) Trigger: Slug automatisch erzeugen bei insert und bei update mit leerem Slug.
--    Ein bereits gesetzter Slug wird nie überschrieben (stabile Adresse).
create or replace function public.routes_set_slug()
returns trigger
language plpgsql
set search_path = public, extensions, pg_catalog
as $$
begin
  if new.slug is null or btrim(new.slug) = '' then
    -- verhindert, dass zwei gleichzeitige Importe denselben Slug vergeben
    perform pg_advisory_xact_lock(hashtext('public.routes.slug'));
    new.slug := public.route_unique_slug(
      coalesce(public.route_clean_text(new.title_en), public.route_clean_text(new.title)),
      public.route_clean_text(new.country),
      new.id
    );
  end if;
  return new;
end;
$$;

drop trigger if exists routes_set_slug on public.routes;
create trigger routes_set_slug
  before insert or update on public.routes
  for each row
  execute function public.routes_set_slug();
