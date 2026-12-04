-- Pega esto en Supabase → SQL Editor → Run

create table if not exists public.setups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 48),
  author text not null check (char_length(author) between 1 and 24),
  track text not null check (char_length(track) between 1 and 60),
  session text check (char_length(session) <= 30),
  game text check (char_length(game) <= 20),
  date text check (char_length(date) <= 10),
  mode text not null check (mode in ('fixed', 'free')),
  setup_type text check (char_length(setup_type) <= 40),
  description text check (char_length(description) <= 180),
  settings jsonb not null check (pg_column_size(settings) < 4000)
);

alter table public.setups enable row level security;

-- Todo el mundo puede ver los setups
create policy "Cualquiera puede ver setups"
  on public.setups for select
  to anon, authenticated
  using (true);

-- Todo el mundo puede publicar (sin cuenta, de momento)
create policy "Cualquiera puede publicar setups"
  on public.setups for insert
  to anon, authenticated
  with check (true);

-- Nadie puede editar ni borrar desde la web (solo tú, desde el panel de Supabase)
grant select, insert on public.setups to anon, authenticated;
