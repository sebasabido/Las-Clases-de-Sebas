-- Ejecuta este script en Supabase -> SQL Editor.
-- Tras registrar tu cuenta, sigue las instrucciones de promoción a admin al final.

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

alter table public.setups
  add column if not exists author_id uuid references auth.users(id) on delete cascade,
  add column if not exists status text not null default 'approved'
    check (status in ('pending', 'approved'));

alter table public.setups alter column status set default 'pending';

create table if not exists public.setup_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.setup_admins enable row level security;
revoke all on public.setup_admins from anon, authenticated;

create or replace function public.is_setup_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.setup_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_setup_admin() from public, anon;
grant execute on function public.is_setup_admin() to anon, authenticated;

alter table public.setups enable row level security;

drop policy if exists "Cualquiera puede ver setups" on public.setups;
drop policy if exists "Cualquiera puede publicar setups" on public.setups;
drop policy if exists "Ver setups aprobados y propios" on public.setups;
drop policy if exists "Usuarios autenticados envian setups" on public.setups;
drop policy if exists "Admins pueden actualizar setups" on public.setups;
drop policy if exists "Admins pueden borrar setups" on public.setups;

create policy "Ver setups aprobados y propios"
  on public.setups for select
  to anon, authenticated
  using (
    status = 'approved'
    or author_id = (select auth.uid())
    or (select public.is_setup_admin())
  );

create policy "Usuarios autenticados envian setups"
  on public.setups for insert
  to authenticated
  with check (
    author_id = (select auth.uid())
    and status = 'pending'
  );

create policy "Admins pueden actualizar setups"
  on public.setups for update
  to authenticated
  using ((select public.is_setup_admin()))
  with check ((select public.is_setup_admin()));

create policy "Admins pueden borrar setups"
  on public.setups for delete
  to authenticated
  using ((select public.is_setup_admin()));

grant select on public.setups to anon, authenticated;
grant insert, update, delete on public.setups to authenticated;
revoke insert, update, delete on public.setups from anon;

-- Para hacerte administrador:
-- 1. Registra tu cuenta en la web (con el correo que quieras usar).
-- 2. Sustituye TU_CORREO por ese correo y ejecuta:
--
-- insert into public.setup_admins (user_id)
-- select id from auth.users where lower(email) = lower('TU_CORREO')
-- on conflict (user_id) do nothing;
--
-- Google y Discord deben estar habilitados en Authentication -> Providers.
-- Configura sus credenciales OAuth y el callback que indica Supabase; añade también
-- la URL publicada en Authentication -> URL Configuration -> Redirect URLs.
-- Para correo con código, ajusta la plantilla de Email OTP para mostrar {{ .Token }}
-- y configura un proveedor SMTP propio para permitir registros de cualquier usuario.
