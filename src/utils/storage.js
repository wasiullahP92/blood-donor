/**
 * Safe LocalStorage helpers and SHA-256 password hashing utility.
 */

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Hashes a password with SHA-256 via Web Crypto API so plain-text passwords
 * are never stored in LocalStorage.
 */
export async function hashPassword(password) {
  const data = new TextEncoder().encode(`lifedrop_salt_${password}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
