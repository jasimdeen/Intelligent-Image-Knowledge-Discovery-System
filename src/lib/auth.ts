export interface RegisteredAccount {
  name: string;
  email: string;
  course: string;
  passwordHash: string;
  createdAt: number;
}

const ACCOUNTS_KEY = 'ikds_registered_accounts_v1';

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function loadRegisteredAccounts(): RegisteredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RegisteredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveRegisteredAccounts(accounts: RegisteredAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(`iikds-v1:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback for non-secure contexts
  let hash = 0;
  const salted = `iikds-v1:${password}`;
  for (let i = 0; i < salted.length; i++) {
    hash = (hash * 31 + salted.charCodeAt(i)) | 0;
  }
  return `fallback-${Math.abs(hash)}`;
}

export type AuthErrorCode =
  | 'INVALID_EMAIL'
  | 'WEAK_PASSWORD'
  | 'MISSING_NAME'
  | 'ALREADY_REGISTERED'
  | 'NOT_REGISTERED'
  | 'WRONG_PASSWORD';

export type AuthResult =
  | { ok: true; account: RegisteredAccount }
  | { ok: false; code: AuthErrorCode };

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function registerAccount(params: {
  name: string;
  email: string;
  course: string;
  password: string;
}): Promise<AuthResult> {
  const email = normalizeEmail(params.email);
  const name = params.name.trim();
  const course = params.course.trim() || 'BCA';

  if (!name) return { ok: false, code: 'MISSING_NAME' };
  if (!isValidEmail(email)) return { ok: false, code: 'INVALID_EMAIL' };
  if (params.password.length < 6) return { ok: false, code: 'WEAK_PASSWORD' };

  const accounts = loadRegisteredAccounts();
  if (accounts.some((acc) => normalizeEmail(acc.email) === email)) {
    return { ok: false, code: 'ALREADY_REGISTERED' };
  }

  const passwordHash = await hashPassword(params.password);
  const account: RegisteredAccount = {
    name: name.toUpperCase(),
    email,
    course,
    passwordHash,
    createdAt: Date.now(),
  };

  saveRegisteredAccounts([...accounts, account]);
  return { ok: true, account };
}

export async function loginAccount(params: {
  email: string;
  password: string;
}): Promise<AuthResult> {
  const email = normalizeEmail(params.email);
  if (!isValidEmail(email)) return { ok: false, code: 'INVALID_EMAIL' };

  const accounts = loadRegisteredAccounts();
  const existing = accounts.find((acc) => normalizeEmail(acc.email) === email);
  if (!existing) {
    return { ok: false, code: 'NOT_REGISTERED' };
  }

  const passwordHash = await hashPassword(params.password);
  if (existing.passwordHash !== passwordHash) {
    return { ok: false, code: 'WRONG_PASSWORD' };
  }

  return { ok: true, account: existing };
}
