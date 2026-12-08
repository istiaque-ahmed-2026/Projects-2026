-- Ghorer Hisab 2.0: initial database schema (new project only).
-- No real user data or credentials. Apply only to the dedicated Supabase project.
begin;

create table public.gh_monthly_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  month date not null check (extract(day from month) = 1),
  extra numeric(12,2) not null default 0 check (extra >= 0 and extra <= 100000000),
  note text not null default '',
  revision bigint not null default 1 check (revision >= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, month),
  unique (id, user_id)
);

create table public.gh_expenses (
  id uuid primary key default gen_random_uuid(),
  record_id uuid not null,
  user_id uuid not null default auth.uid(),
  legacy_key text not null check (length(legacy_key) > 0),
  name text not null check (length(btrim(name)) > 0),
  amount numeric(12,2) not null check (amount >= 0 and amount <= 100000000),
  sort_order integer not null default 0 check (sort_order >= 0),
  foreign key (record_id, user_id) references public.gh_monthly_records(id, user_id) on delete cascade,
  unique (record_id, legacy_key)
);
create index gh_expenses_user_id_idx on public.gh_expenses(user_id);

create table public.gh_members (
  id uuid primary key default gen_random_uuid(),
  record_id uuid not null,
  user_id uuid not null default auth.uid(),
  legacy_key text not null check (length(legacy_key) > 0),
  name text not null check (length(btrim(name)) > 0),
  rent numeric(12,2) not null check (rent >= 0 and rent <= 100000000),
  position smallint not null check (position between 0 and 3),
  foreign key (record_id, user_id) references public.gh_monthly_records(id, user_id) on delete cascade,
  unique (record_id, legacy_key),
  unique (record_id, position)
);
create index gh_members_user_id_idx on public.gh_members(user_id);

create table public.gh_preferences (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  current_month date check (current_month is null or extract(day from current_month) = 1),
  updated_at timestamptz not null default now()
);

-- Explicit privileges + independent ownership policies for all CRUD operations.
do $$
declare t text;
begin
  foreach t in array array['gh_monthly_records','gh_expenses','gh_members','gh_preferences'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from public, anon, authenticated', t);
    execute format('grant select, insert, update, delete on table public.%I to authenticated', t);
    execute format('create policy owner_select on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('create policy owner_insert on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
    execute format('create policy owner_update on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
    execute format('create policy owner_delete on public.%I for delete to authenticated using ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

-- Phase 04 will introduce an atomic, revision-checked save operation.
-- Until then revision/updated_at are metadata, NOT a complete concurrency mechanism.
commit;
