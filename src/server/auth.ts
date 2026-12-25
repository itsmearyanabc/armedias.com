// Admin authentication: credentials from environment variables, escalating lockouts per
// IP address, and server-side sessions referenced by an HttpOnly cookie.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { db } from './db';

export const SESSION_COOKIE = 'am_admin';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const GUARD_RESET_MS = 24 * 60 * 60 * 1000; // a clean day forgives earlier failures

// Lockout schedule: 3 tries then 30 s, 2 tries then 1 min, then 1 try per lock
// starting at 10 min and doubling each time.
const TRIES = '(CASE login_guard.stage WHEN 0 THEN 3 WHEN 1 THEN 2 ELSE 1 END)';
const LOCK_MS = '(CASE login_guard.stage WHEN 0 THEN 30000 WHEN 1 THEN 60000 ELSE 600000 * (1 << MIN(login_guard.stage - 2, 20)) END)';

/** Milliseconds this IP must still wait, or 0 when it may try. */
export async function lockRemaining(ip: string, now = Date.now()): Promise<number> {
  const row = await db.prepare('SELECT locked_until FROM login_guard WHERE ip = ?').get<{ locked_until: number }>(ip);
  return Math.max(0, (row?.locked_until ?? 0) - now);
}

interface Guard { stage: number; failures: number; locked_until: number }

/**
 * Count one login attempt before the password is checked, in a single statement, so many
 * attempts sent at once can't slip past the limit. Undefined when the IP is locked.
 */
async function claimAttempt(ip: string, now: number): Promise<Guard | undefined> {
  await db.prepare('DELETE FROM login_guard WHERE ip = ? AND last_attempt < ? AND locked_until < ?').run(ip, now - GUARD_RESET_MS, now);
  return db.prepare(`INSERT INTO login_guard (ip, stage, failures, locked_until, last_attempt) VALUES (?1, 0, 1, 0, ?2)
    ON CONFLICT(ip) DO UPDATE SET
      failures = CASE WHEN failures + 1 >= ${TRIES} THEN 0 ELSE failures + 1 END,
      locked_until = CASE WHEN failures + 1 >= ${TRIES} THEN ?2 + ${LOCK_MS} ELSE locked_until END,
      stage = CASE WHEN failures + 1 >= ${TRIES} THEN stage + 1 ELSE stage END,
      last_attempt = ?2
    WHERE login_guard.locked_until <= ?2
    RETURNING stage, failures, locked_until`).get<Guard>(ip, now);
}

function sameSecret(a: string, b: string): boolean {
  // Hash first so the comparison is constant-time regardless of length
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

export type LoginResult =
  | { ok: true }
  | { ok: false; reason: 'locked'; retryMs: number }
  | { ok: false; reason: 'invalid'; triesLeft: number; retryMs: number }
  | { ok: false; reason: 'not-configured' };

export async function attemptLogin(ip: string, email: string, password: string, now = Date.now()): Promise<LoginResult> {
  const adminEmail = process.env.ADMIN_EMAIL ?? '';
  const adminPassword = process.env.ADMIN_PASSWORD ?? '';
  if (!adminEmail || !adminPassword) return { ok: false, reason: 'not-configured' };

  const g = await claimAttempt(ip, now);
  if (!g) return { ok: false, reason: 'locked', retryMs: (await lockRemaining(ip, now)) || 1000 };

  // Evaluate both so timing doesn't reveal which one was wrong
  const emailOk = sameSecret(email.trim().toLowerCase(), adminEmail.trim().toLowerCase());
  const passOk = sameSecret(password, adminPassword);
  if (emailOk && passOk) {
    await db.prepare('DELETE FROM login_guard WHERE ip = ?').run(ip);
    return { ok: true };
  }
  if (g.locked_until > now) return { ok: false, reason: 'invalid', triesLeft: 0, retryMs: g.locked_until - now };
  const tries = g.stage === 0 ? 3 : g.stage === 1 ? 2 : 1;
  return { ok: false, reason: 'invalid', triesLeft: tries - g.failures, retryMs: 0 };
}

const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

export async function createSession(cookies: AstroCookies, secure: boolean) {
  const token = randomBytes(32).toString('base64url');
  const expires = Date.now() + SESSION_TTL_MS;
  await db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  await db.prepare('INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)').run(hashToken(token), expires);
  cookies.set(SESSION_COOKIE, token, {
    httpOnly: true, secure, sameSite: 'strict', path: '/', expires: new Date(expires),
  });
}

export async function isAuthenticated(cookies: AstroCookies): Promise<boolean> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const row = await db.prepare('SELECT expires_at FROM sessions WHERE token_hash = ?').get<{ expires_at: number }>(hashToken(token));
  return !!row && row.expires_at > Date.now();
}

export async function destroySession(cookies: AstroCookies) {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (token) await db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
  cookies.delete(SESSION_COOKIE, { path: '/' });
}

/** Client IP, set by Cloudflare on every request (visitors can't forge it). */
export function clientIp(request: Request, fallback: string): string {
  return request.headers.get('cf-connecting-ip') || fallback;
}
