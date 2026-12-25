export const MONTHLY_REGISTRATIONS = [
  { month: 'Jul', donors: 18 },
  { month: 'Aug', donors: 26 },
  { month: 'Sep', donors: 34 },
  { month: 'Oct', donors: 29 },
  { month: 'Nov', donors: 42 },
  { month: 'Dec', donors: 51 },
];

export const ADMIN_ACTIVITIES = [
  {
    id: 'act-1',
    action: 'New donor registered',
    detail: 'Lucas Morales (O+) joined from Denver, CO',
    time: '12 mins ago',
    type: 'registration',
  },
  {
    id: 'act-2',
    action: 'Donor verified',
    detail: 'Maya Patel (A-) profile marked as verified',
    time: '1 hour ago',
    type: 'verification',
  },
  {
    id: 'act-3',
    action: 'Availability updated',
    detail: 'Daniel Brooks (B+) switched status to Unavailable',
    time: '3 hours ago',
    type: 'status',
  },
  {
    id: 'act-4',
    action: 'Consent updated',
    detail: 'Priya Nair (AB+) updated public contact consent',
    time: 'Yesterday',
    type: 'privacy',
  },
];

export const ADMIN_USERS = [
  {
    id: 'usr-01',
    name: 'Dr. Clara Hayes',
    email: 'clara.hayes@lifedrop.org',
    role: 'Admin',
    status: 'Active',
    joined: '2025-02-10',
  },
  {
    id: 'usr-02',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    role: 'Donor',
    status: 'Active',
    joined: '2025-04-12',
  },
  {
    id: 'usr-03',
    name: 'Maya Patel',
    email: 'maya.patel@example.com',
    role: 'Donor',
    status: 'Active',
    joined: '2025-06-19',
  },
  {
    id: 'usr-04',
    name: 'Marcus Vance',
    email: 'marcus.vance@example.com',
    role: 'Coordinator',
    status: 'Active',
    joined: '2025-08-03',
  },
];

export const ADMIN_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '2 new donor registrations pending verification',
    time: '10m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Denver, CO reached 2 active donors',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Weekly directory summary is ready',
    time: '1d ago',
    unread: false,
  },
];
