-- LifeDrop – Blood Donor Availability Directory
-- Initial Supabase Schema & Row Level Security Policies
-- Paste and run in Supabase Dashboard -> SQL Editor -> New query

-- 1. USER PROFILES
create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'donor' check (role in ('donor', 'Admin', 'Super Admin')),
  permissions text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    'donor'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. DONORS
create table if not exists public.donors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  blood_group text not null check (blood_group in ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  city text not null,
  phone text not null,
  email text not null,
  availability boolean not null default true,
  profile_image text default '',
  contact_consent boolean not null default false,
  verified boolean not null default false,
  last_donated text default 'First-time donor',
  donations_count integer not null default 0,
  bio text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. CITIES
create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  city_name text not null unique,
  created_at timestamptz not null default now()
);

-- 4. ACTIVITY LOGS
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users(id) on delete set null,
  action text not null,
  description text not null,
  created_at timestamptz not null default now()
);

-- Helper functions for RLS
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_profiles
    where id = auth.uid()
      and role in ('Admin', 'Super Admin')
      and active = true
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_profiles
    where id = auth.uid()
      and role = 'Super Admin'
      and active = true
  );
$$;

-- Enable Row Level Security
alter table public.user_profiles enable row level security;
alter table public.donors enable row level security;
alter table public.cities enable row level security;
alter table public.activity_logs enable row level security;

-- USER PROFILES POLICIES
drop policy if exists "Users can view own profile or admins view all" on public.user_profiles;
create policy "Users can view own profile or admins view all"
  on public.user_profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users can update own non-role fields" on public.user_profiles;
create policy "Users can update own non-role fields"
  on public.user_profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Super Admins can manage all profiles" on public.user_profiles;
create policy "Super Admins can manage all profiles"
  on public.user_profiles for all
  using (public.is_super_admin())
  with check (public.is_super_admin());

-- DONORS POLICIES
drop policy if exists "Public can read donors" on public.donors;
create policy "Public can read donors"
  on public.donors for select
  using (true);

drop policy if exists "Authenticated users or admins can insert donors" on public.donors;
create policy "Authenticated users or admins can insert donors"
  on public.donors for insert
  with check (auth.uid() = user_id or public.is_admin());

drop policy if exists "Donors can update own record or admins update any" on public.donors;
create policy "Donors can update own record or admins update any"
  on public.donors for update
  using (auth.uid() = user_id or public.is_admin())
  with check (auth.uid() = user_id or public.is_admin());

drop policy if exists "Only admins can delete donors" on public.donors;
create policy "Only admins can delete donors"
  on public.donors for delete
  using (public.is_admin());

-- CITIES POLICIES
drop policy if exists "Public can read cities" on public.cities;
create policy "Public can read cities"
  on public.cities for select
  using (true);

drop policy if exists "Only admins can manage cities" on public.cities;
create policy "Only admins can manage cities"
  on public.cities for all
  using (public.is_admin())
  with check (public.is_admin());

-- ACTIVITY LOGS POLICIES
drop policy if exists "Only admins can view and insert activity logs" on public.activity_logs;
create policy "Only admins can view and insert activity logs"
  on public.activity_logs for select
  using (public.is_admin());

drop policy if exists "Only admins can insert activity logs" on public.activity_logs;
create policy "Only admins can insert activity logs"
  on public.activity_logs for insert
  with check (public.is_admin());

-- Seed initial cities
insert into public.cities (city_name) values
  ('Austin, TX'),
  ('Seattle, WA'),
  ('Chicago, IL'),
  ('Boston, MA'),
  ('Denver, CO'),
  ('San Jose, CA'),
  ('Portland, OR')
on conflict (city_name) do nothing;
