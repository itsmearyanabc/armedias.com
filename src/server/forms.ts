// Shared handling for public forms (contact, careers): field reading, JSON-or-redirect
// responses and email notifications. Spam checks live in spam-guard.ts.
import { env } from 'cloudflare:workers';

interface EmailBinding {
  send(m: { to: string; from: { email: string; name: string }; subject: string; text: string; replyTo?: string | { email: string; name: string } }): Promise<unknown>;
}

/** Single line, bounded length, so values are safe inside mail headers. */
export const line = (form: FormData, key: string, max: number) =>
  String(form.get(key) ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

export const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? '').trim().slice(0, max);

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** An http(s) URL or empty; anything else is rejected. */
export function optionalUrl(v: string): string | null {
  if (!v) return '';
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null;
  } catch {
    return null;
  }
}

/** JSON for the in-page form (Accept: application/json), a redirect for no-JS posts. */
export function responder(request: Request, failPath: string) {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  return (ok: boolean, error = '', status = 200) =>
    wantsJson
      ? Response.json(ok ? { ok: true } : { ok: false, error }, { status })
      : new Response(null, { status: 303, headers: { Location: ok ? '/thank-you/' : `${failPath}?error=1` } });
}

/**
 * Email the site owner through Cloudflare Email Sending. CONTACT_TO must be a verified
 * destination address in the Cloudflare account (free). Returns false (and logs) when email
 * is not set up or fails.
 */
export async function notify(subject: string, body: string, replyTo?: { name: string; address: string }): Promise<boolean> {
  const mail = (env as unknown as { EMAIL?: EmailBinding }).EMAIL;
  const to = process.env.CONTACT_TO?.trim();
  if (!mail || !to) return false;
  try {
    await mail.send({
      from: { name: 'AR Medias Website', email: process.env.CONTACT_FROM?.trim() || 'website@armedias.com' },
      to,
      ...(replyTo ? { replyTo: { name: replyTo.name, email: replyTo.address } } : {}),
      subject: subject.slice(0, 900),
      text: body,
    });
    return true;
  } catch (err) {
    console.error('notify: email failed', (err as { code?: string }).code ?? '', (err as Error).message);
    return false;
  }
}
