-- LifeDrop: Delete ALL demo data safely
-- Run in Supabase Dashboard -> SQL Editor -> New query
-- Only removes records where is_demo = true. Never deletes real donors or requests.

delete from public.donors where is_demo = true;
delete from public.blood_requests where is_demo = true;
