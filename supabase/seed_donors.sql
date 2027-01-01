-- LifeDrop – Sample Pakistani Blood Donors Seed Script
-- Paste and run in Supabase Dashboard -> SQL Editor -> New query
-- Safe to run: adds sample donors across all 8 blood groups and Pakistani cities.

alter table public.donors
  add column if not exists area_hospital text default '';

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
  bio
) values
  (
    'Hamza Khan',
    'O+',
    'Peshawar',
    'Lady Reading Hospital',
    '+92 300 5550148',
    'hamza.khan@example.com',
    true,
    true,
    true,
    '2026-07-14',
    6,
    'Regular voluntary donor near University Road, Peshawar.'
  ),
  (
    'Ayesha Afridi',
    'A-',
    'Mardan',
    'Mardan Medical Complex',
    '+92 312 5550192',
    'ayesha.afridi@example.com',
    true,
    true,
    true,
    '2026-06-22',
    4,
    'Available on weekdays in Mardan.'
  ),
  (
    'Bilal Ahmad',
    'B+',
    'Islamabad',
    'PIMS Hospital',
    '+92 333 5550174',
    'bilal.ahmad@example.com',
    false,
    false,
    true,
    '2026-11-30',
    9,
    'Resting after recent November donation.'
  ),
  (
    'Zainab Malik',
    'AB-',
    'Rawalpindi',
    'Holy Family Hospital',
    '+92 321 5550115',
    'zainab.malik@example.com',
    true,
    true,
    false,
    '2026-05-05',
    2,
    'Community volunteer in Saddar, Rawalpindi.'
  ),
  (
    'Usman Tariq',
    'O-',
    'Lahore',
    'Shaukat Khanum / Jinnah Hospital',
    '+92 345 5550163',
    'usman.tariq@example.com',
    true,
    true,
    true,
    '2026-08-01',
    11,
    'Universal O- donor in Lahore.'
  ),
  (
    'Sanaullah Khattak',
    'A+',
    'Nowshera',
    'Qazi Hussain Ahmad Medical Complex',
    '+92 301 5550137',
    'sana.khattak@example.com',
    true,
    true,
    true,
    '2026-07-10',
    5,
    'Available across Nowshera Cantt.'
  ),
  (
    'Fawad Yousafzai',
    'B-',
    'Swabi',
    'Bacha Khan Medical Complex',
    '+92 314 5550181',
    'fawad.yousafzai@example.com',
    true,
    true,
    true,
    '2026-04-18',
    7,
    'Available in Swabi and Topi.'
  ),
  (
    'Hira Siddiqui',
    'AB+',
    'Karachi',
    'Aga Khan University Hospital',
    '+92 322 5550129',
    'hira.siddiqui@example.com',
    true,
    true,
    true,
    '2026-06-09',
    3,
    'Voluntary donor in Gulshan-e-Iqbal, Karachi.'
  ),
  (
    'Kamran Bangash',
    'O+',
    'Kohat',
    'KDA Teaching Hospital',
    '+92 334 5550156',
    'kamran.bangash@example.com',
    true,
    true,
    false,
    'First-time donor',
    0,
    'Registered student volunteer in Kohat.'
  ),
  (
    'Maryam Mohmand',
    'A+',
    'Charsadda',
    'DHQ Hospital Charsadda',
    '+92 302 5550199',
    'maryam.mohmand@example.com',
    true,
    false,
    true,
    '2026-07-25',
    4,
    'Contact consent disabled; reachable via platform request.'
  );

-- Sample Urgent Blood Requests (requires 0002_requests_reports.sql)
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
  status
) values
  (
    'Tariq Mehmood',
    'O+',
    2,
    'Lady Reading Hospital',
    'Peshawar',
    'Critical',
    now() + interval '6 hours',
    '+92 300 5550201',
    'Needed for emergency surgery in Ward 4.',
    'Open'
  ),
  (
    'Sadia Bibi',
    'A-',
    1,
    'Mardan Medical Complex',
    'Mardan',
    'Urgent',
    now() + interval '18 hours',
    '+92 312 5550202',
    'Please contact attendant before arriving.',
    'Open'
  ),
  (
    'Imran Qureshi',
    'B+',
    2,
    'PIMS Hospital',
    'Islamabad',
    'Urgent',
    now() + interval '24 hours',
    '+92 333 5550203',
    'Thalassemia support unit.',
    'Open'
  ),
  (
    'Nadia Hussain',
    'O-',
    1,
    'Jinnah Hospital',
    'Lahore',
    'Normal',
    now() + interval '48 hours',
    '+92 345 5550204',
    'Scheduled procedure tomorrow afternoon.',
    'Open'
  );
