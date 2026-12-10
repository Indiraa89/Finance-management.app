import { Account } from '../types/AppTypes';
import { loadJSON, saveJSON } from './storageService';

/**
 * DEMO authentication. Accounts live only in this device's AsyncStorage (passwords in plain text).
 * There is NO server: no real e-mails or SMS are sent and OTP codes are shown on screen.
 */
export const ACCOUNTS_KEY = 'fm_accounts_v1';
export const SESSION_KEY = 'fm_session_v1';

export const DEMO_ACCOUNT: Account = { name: 'Alex Morgan', email: 'demo@finora.app', password: 'Demo1234' };

export const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());

export function validatePassword(p: string): string | null {
  if (p.length < 8) return 'Use at least 8 characters';
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Use letters and at least one digit';
  return null;
}

export async function getAccounts(): Promise<Account[]> {
  const list = await loadJSON<Account[]>(ACCOUNTS_KEY, []);
  if (list.length === 0) {
    await saveJSON(ACCOUNTS_KEY, [DEMO_ACCOUNT]);
    return [DEMO_ACCOUNT];
  }
  return list;
}

const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export async function registerAccount(acc: Account): Promise<string | null> {
  const list = await getAccounts();
  if (list.some((a) => sameEmail(a.email, acc.email))) return 'An account with this email already exists';
  await saveJSON(ACCOUNTS_KEY, [...list, { ...acc, email: acc.email.trim() }]);
  return null;
}

export async function loginAccount(email: string, password: string): Promise<Account | null> {
  const list = await getAccounts();
  return list.find((a) => sameEmail(a.email, email) && a.password === password) ?? null;
}

export async function updateAccount(oldEmail: string, patch: Partial<Account>): Promise<string | null> {
  const list = await getAccounts();
  const newEmail = patch.email;
  if (newEmail && !sameEmail(newEmail, oldEmail) && list.some((a) => sameEmail(a.email, newEmail))) {
    return 'This email is already used by another account';
  }
  await saveJSON(
    ACCOUNTS_KEY,
    list.map((a) => (sameEmail(a.email, oldEmail) ? { ...a, ...patch } : a)),
  );
  return null;
}

// ---- password reset (demo) ----
let resetState: { email: string; code: string; verified: boolean } | null = null;
const makeCode = () => String(Math.floor(100000 + Math.random() * 900000));

export async function requestReset(email: string): Promise<string | null> {
  const acc = (await getAccounts()).find((a) => sameEmail(a.email, email));
  if (!acc) return 'No account found with this email';
  resetState = { email: acc.email, code: makeCode(), verified: false };
  return null;
}

export const getDemoCode = () => (resetState ? resetState.code : '');

export function resendCode() {
  if (resetState) resetState.code = makeCode();
}

export function verifyCode(code: string): boolean {
  if (resetState && resetState.code === code) {
    resetState.verified = true;
    return true;
  }
  return false;
}

export async function completeReset(email: string, newPassword: string): Promise<string | null> {
  if (!resetState || !resetState.verified || !sameEmail(resetState.email, email)) {
    return 'Verification is required before resetting the password';
  }
  const err = await updateAccount(resetState.email, { password: newPassword });
  resetState = null;
  return err;
}
