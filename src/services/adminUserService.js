import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { updateAccountPassword } from './authService';

export const ADMIN_ROLES = ['Super Admin', 'Admin'];

export const ADMIN_PERMISSIONS = [
  { key: 'manage_donors', label: 'Manage Donors' },
  { key: 'manage_cities', label: 'Manage Cities' },
  { key: 'manage_users', label: 'Manage Admin Users' },
  { key: 'view_logs', label: 'View Activity Logs' },
  { key: 'manage_settings', label: 'Manage Directory Settings' },
];

export const INITIAL_USER_PROFILES = [
  {
    id: 'adm-01',
    full_name: 'Wasi Ullah',
    email: 'wasiwebsolution@gmail.com',
    role: 'Super Admin',
    permissions: [
      'manage_donors',
      'manage_cities',
      'manage_users',
      'view_logs',
      'manage_settings',
    ],
    active: true,
    created_at: '2025-02-10T09:00:00.000Z',
  },
  {
    id: 'adm-02',
    full_name: 'Marcus Vance',
    email: 'marcus.vance@lifedrop.org',
    role: 'Admin',
    permissions: ['manage_donors', 'manage_cities', 'view_logs'],
    active: true,
    created_at: '2025-08-03T16:00:00.000Z',
  },
  {
    id: 'adm-03',
    full_name: 'Elena Rostova',
    email: 'elena.admin@lifedrop.org',
    role: 'Admin',
    permissions: ['manage_donors', 'view_logs'],
    active: false,
    created_at: '2025-10-14T11:00:00.000Z',
  },
  {
    id: 'usr-101',
    full_name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    role: 'donor',
    permissions: [],
    active: true,
    created_at: '2025-04-12T09:00:00.000Z',
  },
];

export async function fetchAdminAccounts(profilesList = INITIAL_USER_PROFILES) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('id, full_name, email, role, permissions, active, created_at')
      .in('role', ['Super Admin', 'Admin'])
      .order('created_at', { ascending: true });

    if (!error && data) return data;
  }

  await new Promise((resolve) => setTimeout(resolve, 120));
  return profilesList.filter((u) => u.role === 'Super Admin' || u.role === 'Admin');
}

export async function createAdminAccount(payload) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return {
    id: `adm-${Date.now().toString().slice(-4)}`,
    active: true,
    created_at: new Date().toISOString(),
    ...payload,
  };
}

export async function updateAdminAccountRecord(accountId, updates) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', accountId);

    if (!error) return true;
  }

  await new Promise((resolve) => setTimeout(resolve, 150));
  return true;
}

export async function updateUserPassword(email, newPassword) {
  await updateAccountPassword(email, newPassword);
  return true;
}
