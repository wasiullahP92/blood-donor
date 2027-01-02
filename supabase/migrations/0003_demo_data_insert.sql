-- LifeDrop Migration 0003: Add is_demo flag & insert safe Pakistani demo data
-- Run in Supabase Dashboard -> SQL Editor -> New query
-- Safe & idempotent: marks all demo rows with is_demo = true and masked phone (+92 3XX XXXXXXX).
-- Never touches real user data (is_demo = false).

alter table public.donors
  add column if not exists area_hospital text default '',
  add column if not exists is_demo boolean not null default false;

alter table public.blood_requests
  add column if not exists is_demo boolean not null default false;

-- Remove previous demo records only (never real data) so re-running stays clean
delete from public.donors where is_demo = true;
delete from public.blood_requests where is_demo = true;

-- Insert 24 Demo Donors (3 per blood group across Pakistani cities)
insert into public.donors (
  full_name,
  blood_group,
  city,
  area_hospital,
  phone,
  email,
  availability,
  contact_consent,
  verified,
  last_donated,
  donations_count,
  bio,
  is_demo
) values
  -- O+ (3)
  ('Ahmed Khan', 'O+', 'Peshawar', 'LRH Peshawar', '+92 3XX XXXXXXX', 'demo1@lifedrop.demo', true, true, true, '2026-06-15', 6, 'Demo donor profile for testing.', true),
  ('Fatima Noor', 'O+', 'Peshawar', 'Hayatabad Medical Complex', '+92 3XX XXXXXXX', 'demo2@lifedrop.demo', true, true, true, '2026-08-10', 3, 'Demo donor profile for testing.', true),
  ('Usman Ali', 'O+', 'Islamabad', 'PIMS Islamabad', '+92 3XX XXXXXXX', 'demo3@lifedrop.demo', false, true, false, '2026-12-05', 4, 'Resting after recent donation (demo).', true),

  -- O- (3)
  ('Hamza Sheikh', 'O-', 'Peshawar', 'KTH Peshawar', '+92 3XX XXXXXXX', 'demo4@lifedrop.demo', true, true, true, '2026-05-20', 8, 'Demo universal O- donor.', true),
  ('Zainab Iqbal', 'O-', 'Lahore', 'Jinnah Hospital Lahore', '+92 3XX XXXXXXX', 'demo5@lifedrop.demo', true, true, true, '2026-07-02', 5, 'Demo donor profile for testing.', true),
  ('Bilal Hussain', 'O-', 'Mardan', 'Mardan Medical Complex', '+92 3XX XXXXXXX', 'demo6@lifedrop.demo', true, true, false, 'First-time donor', 0, 'Demo donor profile for testing.', true),

  -- A+ (3)
  ('Ayesha Malik', 'A+', 'Peshawar', 'University Town', '+92 3XX XXXXXXX', 'demo7@lifedrop.demo', true, true, true, '2026-04-18', 4, 'Demo donor profile for testing.', true),
  ('Saad Qureshi', 'A+', 'Nowshera', 'Qazi Hussain Ahmad Medical Complex', '+92 3XX XXXXXXX', 'demo8@lifedrop.demo', true, true, true, '2026-08-22', 2, 'Demo donor profile for testing.', true),
  ('Maryam Tariq', 'A+', 'Rawalpindi', 'Holy Family Hospital', '+92 3XX XXXXXXX', 'demo9@lifedrop.demo', false, true, true, '2026-11-28', 5, 'Resting after recent donation (demo).', true),

  -- A- (3)
  ('Hira Afridi', 'A-', 'Peshawar', 'Hayatabad', '+92 3XX XXXXXXX', 'demo10@lifedrop.demo', true, true, true, '2026-06-30', 3, 'Demo donor profile for testing.', true),
  ('Talha Jan', 'A-', 'Swabi', 'Bacha Khan Medical Complex', '+92 3XX XXXXXXX', 'demo11@lifedrop.demo', true, true, false, '2026-03-14', 7, 'Demo donor profile for testing.', true),
  ('Sana Farooq', 'A-', 'Karachi', 'Civil Hospital Karachi', '+92 3XX XXXXXXX', 'demo12@lifedrop.demo', false, true, true, '2026-12-12', 2, 'Resting after recent donation (demo).', true),

  -- B+ (3)
  ('Hassan Raza', 'B+', 'Peshawar', 'LRH Peshawar', '+92 3XX XXXXXXX', 'demo13@lifedrop.demo', true, true, true, '2026-07-19', 6, 'Demo donor profile for testing.', true),
  ('Mahnoor Siddiqui', 'B+', 'Islamabad', 'Shifa International', '+92 3XX XXXXXXX', 'demo14@lifedrop.demo', true, true, true, '2026-05-08', 4, 'Demo donor profile for testing.', true),
  ('Danish Mahmood', 'B+', 'Faisalabad', 'Allied Hospital', '+92 3XX XXXXXXX', 'demo15@lifedrop.demo', false, true, false, '2026-12-01', 1, 'Resting after recent donation (demo).', true),

  -- B- (3)
  ('Salman Khattak', 'B-', 'Kohat', 'KDA Teaching Hospital', '+92 3XX XXXXXXX', 'demo16@lifedrop.demo', true, true, true, '2026-04-02', 5, 'Demo donor profile for testing.', true),
  ('Amina Yousaf', 'B-', 'Lahore', 'Jinnah Hospital Lahore', '+92 3XX XXXXXXX', 'demo17@lifedrop.demo', true, true, true, '2026-08-14', 3, 'Demo donor profile for testing.', true),
  ('Farhan Bangash', 'B-', 'Mardan', 'Mardan Medical Complex', '+92 3XX XXXXXXX', 'demo18@lifedrop.demo', true, true, false, 'First-time donor', 0, 'Demo donor profile for testing.', true),

  -- AB+ (3)
  ('Noman Shah', 'AB+', 'Multan', 'Nishtar Hospital', '+92 3XX XXXXXXX', 'demo19@lifedrop.demo', true, true, true, '2026-06-05', 4, 'Demo donor profile for testing.', true),
  ('Iqra Javed', 'AB+', 'Karachi', 'Civil Hospital Karachi', '+92 3XX XXXXXXX', 'demo20@lifedrop.demo', true, true, true, '2026-07-28', 2, 'Demo donor profile for testing.', true),
  ('Yasir Durrani', 'AB+', 'Quetta', 'Bolan Medical Complex', '+92 3XX XXXXXXX', 'demo21@lifedrop.demo', false, true, false, '2026-12-18', 1, 'Resting after recent donation (demo).', true),

  -- AB- (3)
  ('Arsalan Afridi', 'AB-', 'Nowshera', 'Nowshera Cantt', '+92 3XX XXXXXXX', 'demo22@lifedrop.demo', true, true, true, '2026-02-11', 7, 'Demo donor profile for testing.', true),
  ('Hafsa Nawaz', 'AB-', 'Rawalpindi', 'Benazir Bhutto Hospital', '+92 3XX XXXXXXX', 'demo23@lifedrop.demo', true, true, true, '2026-07-04', 3, 'Demo donor profile for testing.', true),
  ('Waqas Mohmand', 'AB-', 'Swabi', 'Topi / Swabi', '+92 3XX XXXXXXX', 'demo24@lifedrop.demo', false, true, false, '2026-11-22', 2, 'Resting after recent donation (demo).', true);

-- Insert 6 Demo Urgent Blood Requests
insert into public.blood_requests (
  patient_name,
  blood_group,
  units,
  hospital,
  city,
  urgency,
  deadline,
  contact_phone,
  notes,
  status,
  is_demo
) values
  ('Tariq (Demo)', 'O+', 2, 'LRH Peshawar', 'Peshawar', 'Critical', now() + interval '6 hours', '+92 3XX XXXXXXX', 'Demo request for testing — surgical ward.', 'Open', true),
  ('Sadia (Demo)', 'B+', 1, 'KTH', 'Peshawar', 'Urgent', now() + interval '14 hours', '+92 3XX XXXXXXX', 'Demo request for testing — please verify before visiting.', 'Open', true),
  ('Imran (Demo)', 'A-', 2, 'PIMS Islamabad', 'Islamabad', 'Critical', now() + interval '8 hours', '+92 3XX XXXXXXX', 'Demo request for testing.', 'Open', true),
  ('Nadia (Demo)', 'AB+', 3, 'Jinnah Lahore', 'Lahore', 'Urgent', now() + interval '20 hours', '+92 3XX XXXXXXX', 'Demo request for testing.', 'Open', true),
  ('Kamran (Demo)', 'O-', 4, 'Civil Karachi', 'Karachi', 'Critical', now() + interval '10 hours', '+92 3XX XXXXXXX', 'Demo request for testing — emergency unit.', 'Open', true),
  ('Hina (Demo)', 'B-', 1, 'Mardan Medical Complex', 'Mardan', 'Normal', now() + interval '36 hours', '+92 3XX XXXXXXX', 'Demo request for testing — scheduled procedure.', 'Open', true);
