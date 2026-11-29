-- =============================================================================
-- NEU: Kontaktformular (/contact) – Nachrichten-Tabelle mit Spam-Schutz.
-- Datum: 29.11.2026
--
-- Ausführen: Supabase → SQL Editor → alles einfügen → Run.
-- Setzt die Funktion public.is_admin() voraus
-- (Migration 20261124220000_admins_table_and_storage_lockdown.sql).
-- Mehrfaches Ausführen schadet nicht.
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- 1) Tabelle
-- -----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(btrim(name)) between 1 and 100),
  email       text not null check (
                char_length(email) between 3 and 200
                and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
              ),
  topic       text not null default 'general'
                check (topic in ('general', 'feedback', 'privacy', 'legal')),
  message     text not null check (char_length(btrim(message)) between 10 and 5000),
  lang        text check (lang in ('en', 'de', 'ru')),
  user_id     uuid references auth.users (id) on delete set null,
  status      text not null default 'new' check (status in ('new', 'done')),
  handled_at  timestamptz
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

-- -----------------------------------------------------------------------------
-- 2) Rechte
--    Jeder (auch ohne Login) darf eine NEUE Nachricht absenden.
--    Lesen, Bearbeiten und Löschen nur für Admins.
-- -----------------------------------------------------------------------------
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

drop policy if exists "Anyone can send a contact message" on public.contact_messages;
create policy "Anyone can send a contact message" on public.contact_messages
  for insert to anon, authenticated
  with check (
    status = 'new'
    and handled_at is null
    and (user_id is null or user_id = auth.uid())
  );

drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages" on public.contact_messages
  for select to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages" on public.contact_messages
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete contact messages" on public.contact_messages;
create policy "Admins can delete contact messages" on public.contact_messages
  for delete to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 3) Spam-Bremse direkt in der Datenbank
--    - höchstens 3 Nachrichten pro E-Mail-Adresse in 60 Minuten
--    - höchstens 30 Nachrichten insgesamt in 60 Minuten
--    Die Fehlermeldung "rate_limited" wertet die Kontaktseite aus.
-- -----------------------------------------------------------------------------
create or replace function public.contact_messages_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (
    select count(*) from public.contact_messages
    where lower(email) = lower(new.email)
      and created_at > now() - interval '60 minutes'
  ) >= 3 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if (
    select count(*) from public.contact_messages
    where created_at > now() - interval '60 minutes'
  ) >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke all on function public.contact_messages_rate_limit() from public;

drop trigger if exists contact_messages_rate_limit on public.contact_messages;
create trigger contact_messages_rate_limit
  before insert on public.contact_messages
  for each row execute function public.contact_messages_rate_limit();

commit;

-- -----------------------------------------------------------------------------
-- Nachrichten liest du auf der Admin-Seite im Tab "Messages".
-- Alternativ: Supabase → Table Editor → contact_messages.
-- -----------------------------------------------------------------------------
