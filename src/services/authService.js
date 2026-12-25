import { hashPassword, readStorage, writeStorage } from '../utils/storage';

const SESSION_KEY = 'lifedrop_session';
const AUTH_CRED_KEY = 'lifedrop_auth_credentials';

/**
 * NOTE: LocalStorage authentication is a frontend-only demonstration
 * and is NOT secure for production use. Passwords are SHA-256 hashed
 * so plain text is never persisted.
 */

async function ensureDemoCredentials() {
  const existing = readStorage(AUTH_CRED_KEY, null);
  if (existing && existing.length > 0) return existing;

  const adminHash = await hashPassword('Admin@123');
  const donorHash = await hashPassword('Donor@123');

  const seeded = [
    {
      id: 'adm-01',
      full_name: 'Dr. Clara Hayes',
      email: 'admin@lifedrop.org',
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

export async function getCurrentSessionUser() {
  await ensureDemoCredentials();
  return readStorage(SESSION_KEY, null);
}

export async function signInWithEmail({ email, password }) {
  const creds = await ensureDemoCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await hashPassword(password);

  const account = creds.find((c) => c.email.toLowerCase() === normalizedEmail);
  if (!account) {
    throw new Error('No account found with that email address.');
  }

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
    role: 'donor', // Public registration always assigns standard donor role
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
  const creds = await ensureDemoCredentials();
  const exists = creds.some((c) => c.email.toLowerCase() === email.trim().toLowerCase());
  if (!exists) {
    throw new Error('No account found with that email address.');
  }
  return true;
}

export async function updateAccountPassword(email, newPassword) {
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
  writeStorage(SESSION_KEY, null);
}
