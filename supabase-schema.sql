-- Run this once in Supabase Dashboard → SQL Editor.
-- The table holds each user's private FILMARIUM state.

create table if not exists public.filmarium_user_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Keep the private profile payload predictable, even if a client is modified.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'filmarium_user_data_payload_object'
      and conrelid = 'public.filmarium_user_data'::regclass
  ) then
    alter table public.filmarium_user_data
      add constraint filmarium_user_data_payload_object
      check (jsonb_typeof(payload) = 'object') not valid;
  end if;
end;
$$;

alter table public.filmarium_user_data enable row level security;

revoke all on table public.filmarium_user_data from anon, authenticated;
revoke all on table public.filmarium_user_data from public;
grant select, insert, update on table public.filmarium_user_data to authenticated;

drop policy if exists "Users read their own FILMARIUM data" on public.filmarium_user_data;
create policy "Users read their own FILMARIUM data"
on public.filmarium_user_data for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users create their own FILMARIUM data" on public.filmarium_user_data;
create policy "Users create their own FILMARIUM data"
on public.filmarium_user_data for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users update their own FILMARIUM data" on public.filmarium_user_data;
create policy "Users update their own FILMARIUM data"
on public.filmarium_user_data for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
