import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { hashPassword, readStorage, writeStorage } from '../utils/storage';

const SESSION_KEY = 'lifedrop_session';
const AUTH_CRED_KEY = 'lifedrop_auth_credentials';

async function ensureDemoCredentials() {
  const existing = readStorage(AUTH_CRED_KEY, null);
  if (existing && existing.length > 0) return existing;

  const adminHash = await hashPassword('Wasi@123');
  const donorHash = await hashPassword('Donor@123');

  const seeded = [
    {
      id: 'adm-01',
      full_name: 'Wasi Ullah',
      email: 'wasiwebsolution@gmail.com',
      password_hash: adminHash,
      role: 'Super Admin',
      created_at: '2025-02-10T09:00:00.000Z',
    },
    {
      id: 'usr-101',
      full_name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      password_hash: donorHash,
      role: 'donor',
      created_at: '2025-04-12T09:00:00.000Z',
    },
  ];

  writeStorage(AUTH_CRED_KEY, seeded);
  return seeded;
}

async function fetchProfileRole(userId, fallbackUser) {
  const { data } = await supabase
    .from('user_profiles')
    .select('id, full_name, email, role, permissions, active, created_at')
    .eq('id', userId)
    .maybeSingle();

  if (data) return data;
  return fallbackUser;
}

export async function getCurrentSessionUser() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) return null;

    const fallback = {
      id: data.user.id,
      full_name:
        data.user.user_metadata?.full_name || data.user.email?.split('@')[0] || 'Member',
      email: data.user.email,
      role: 'donor',
      created_at: data.user.created_at,
    };
    return fetchProfileRole(data.user.id, fallback);
  }

  await ensureDemoCredentials();
  return readStorage(SESSION_KEY, null);
}

export async function signInWithEmail({ email, password }) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw new Error(error.message);

    const fallback = {
      id: data.user.id,
      full_name:
        data.user.user_metadata?.full_name || data.user.email?.split('@')[0] || 'Member',
      email: data.user.email,
      role: 'donor',
      created_at: data.user.created_at,
    };
    return fetchProfileRole(data.user.id, fallback);
  }

  const creds = await ensureDemoCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await hashPassword(password);

  const account = creds.find((c) => c.email.toLowerCase() === normalizedEmail);
  if (!account) throw new Error('No account found with that email address.');
  if (account.password_hash !== passwordHash) {
    throw new Error('Incorrect password. Please try again.');
  }

  const sessionUser = {
    id: account.id,
    full_name: account.full_name,
    email: account.email,
    role: account.role,
    created_at: account.created_at,
  };

  writeStorage(SESSION_KEY, sessionUser);
  return sessionUser;
}

export async function signUpWithEmail({ full_name, email, password }) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: full_name.trim() },
      },
    });
    if (error) throw new Error(error.message);

    return {
      id: data.user?.id,
      full_name: full_name.trim(),
      email: email.trim(),
      role: 'donor',
      created_at: data.user?.created_at || new Date().toISOString(),
    };
  }

  const creds = await ensureDemoCredentials();
  const normalizedEmail = email.trim().toLowerCase();

  if (creds.some((c) => c.email.toLowerCase() === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const passwordHash = await hashPassword(password);
  const newAccount = {
    id: `usr-${Date.now().toString().slice(-4)}`,
    full_name: full_name.trim(),
    email: email.trim(),
    password_hash: passwordHash,
    role: 'donor',
    created_at: new Date().toISOString(),
  };

  writeStorage(AUTH_CRED_KEY, [...creds, newAccount]);

  const sessionUser = {
    id: newAccount.id,
    full_name: newAccount.full_name,
    email: newAccount.email,
    role: newAccount.role,
    created_at: newAccount.created_at,
  };

  writeStorage(SESSION_KEY, sessionUser);
  return sessionUser;
}

export async function requestPasswordReset(email) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) throw new Error(error.message);
    return true;
  }

  const creds = await ensureDemoCredentials();
  const exists = creds.some((c) => c.email.toLowerCase() === email.trim().toLowerCase());
  if (!exists) throw new Error('No account found with that email address.');
  return true;
}

export async function updateAccountPassword(email, newPassword) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw new Error(error.message);
    return true;
  }

  const creds = await ensureDemoCredentials();
  const passwordHash = await hashPassword(newPassword);
  const updated = creds.map((c) =>
    c.email.toLowerCase() === email.toLowerCase()
      ? { ...c, password_hash: passwordHash }
      : c
  );
  writeStorage(AUTH_CRED_KEY, updated);
  return true;
}

export async function signOutUser() {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  }
  writeStorage(SESSION_KEY, null);
}
