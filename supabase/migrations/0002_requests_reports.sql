-- LifeDrop Migration 0002: Urgent Blood Requests, Donor Area/Hospital, and Safety Reports
-- Run in Supabase Dashboard -> SQL Editor -> New query

-- 1. Add optional area_hospital column to existing donors table
alter table public.donors
  add column if not exists area_hospital text default '';

-- 2. URGENT BLOOD REQUESTS TABLE
create table if not exists public.blood_requests (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  blood_group text not null check (blood_group in ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  units integer not null default 1 check (units >= 1 and units <= 20),
  hospital text not null,
  city text not null,
  urgency text not null default 'Urgent' check (urgency in ('Critical', 'Urgent', 'Normal')),
  deadline timestamptz not null,
  contact_phone text not null,
  notes text default '',
  status text not null default 'Open' check (status in ('Open', 'Fulfilled', 'Closed')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 3. SAFETY REPORTS TABLE
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('donor', 'request')),
  target_id text not null,
  reason text not null,
  details text default '',
  reported_by uuid references auth.users(id) on delete set null,
  status text not null default 'Pending' check (status in ('Pending', 'Reviewed')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.blood_requests enable row level security;
alter table public.reports enable row level security;

-- BLOOD REQUESTS POLICIES
drop policy if exists "Public can read blood requests" on public.blood_requests;
create policy "Public can read blood requests"
  on public.blood_requests for select
  using (true);

drop policy if exists "Anyone can post blood requests" on public.blood_requests;
create policy "Anyone can post blood requests"
  on public.blood_requests for insert
  with check (true);

drop policy if exists "Admins or creators can update blood requests" on public.blood_requests;
create policy "Admins or creators can update blood requests"
  on public.blood_requests for update
  using (auth.uid() = created_by or public.is_admin())
  with check (auth.uid() = created_by or public.is_admin());

drop policy if exists "Only admins can delete blood requests" on public.blood_requests;
create policy "Only admins can delete blood requests"
  on public.blood_requests for delete
  using (public.is_admin());

-- REPORTS POLICIES
drop policy if exists "Anyone can submit a safety report" on public.reports;
create policy "Anyone can submit a safety report"
  on public.reports for insert
  with check (true);

drop policy if exists "Only admins can view and manage reports" on public.reports;
create policy "Only admins can view and manage reports"
  on public.reports for select
  using (public.is_admin());

drop policy if exists "Only admins can update reports" on public.reports;
create policy "Only admins can update reports"
  on public.reports for update
  using (public.is_admin())
  with check (public.is_admin());

-- Seed Pakistani cities into cities table
insert into public.cities (city_name) values
  ('Peshawar'),
  ('Mardan'),
  ('Swabi'),
  ('Nowshera'),
  ('Charsadda'),
  ('Kohat'),
  ('Islamabad'),
  ('Rawalpindi'),
  ('Lahore'),
  ('Karachi')
on conflict (city_name) do nothing;
