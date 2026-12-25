// Cloudflare Worker entry. Static pages and files are served by Cloudflare before this
// runs (free, unlimited), so only /api/, /admin and addresses with no file reach it.
import { handle } from '@astrojs/cloudflare/handler';
import { flushOutbox } from './server/leads';

const MAX_BODY = 64 * 1024;

// Old PHP site -> new URLs (keeps any ranking the old pages earned). First match wins.
const LEGACY: [RegExp, string][] = [
  [/^\/(home|index)\.php$/, '/'],
  [/^\/about\.php$/, '/about/'],
  [/^\/contact\.php$/, '/contact/'],
  [/^\/testimonials\.php$/, '/work/'],
  [/^\/services\/index\.php$/, '/services/'],
  [/^\/services\/web_development\.php$/, '/services/website-development/'],
  [/^\/services\/mobile_app_development\.php$/, '/services/mobile-app-development/'],
  [/^\/services\/software_development\.php$/, '/services/custom-software-development/'],
  [/^\/services\/e-?commerce_development\.php$/, '/services/ecommerce-development/'],
  [/^\/services\/ui_ux_design\.php$/, '/services/ui-ux-design/'],
  [/^\/services\/.*blockchain.*\.php$/, '/services/blockchain-development/'],
  [/^\/services\/.*cyber.*\.php$/, '/services/cybersecurity/'],
  [/^\/services\/.*(machine|_ml).*\.php$/, '/services/ai-machine-learning/'],
  [/^\/services\/ai.*\.php$/, '/services/ai-automation/'],
  [/^\/services\/.+\.php$/, '/services/'],
  [/^\/promotions\//, '/services/maintenance-support/'],
];

// public/_headers covers static files only; responses made here need their own.
function secure(res: Response, isAdmin: boolean): Response {
  const out = new Response(res.body, res);
  out.headers.set('X-Content-Type-Options', 'nosniff');
  out.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  out.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (isAdmin) {
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    out.headers.set('Cache-Control', 'no-store');
  }
  return out;
}

const movedTo = (url: URL, path: string) =>
  new Response(null, { status: 301, headers: { Location: `${url.origin}${path}${url.search}` } });

type Handle = typeof handle;

async function respond(request: Parameters<Handle>[0], env: Parameters<Handle>[1], ctx: Parameters<Handle>[2]): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const isAdmin = path === '/admin' || path.startsWith('/admin/') || path.startsWith('/api/admin/');

  if (path.startsWith('/api/') || isAdmin) {
    if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return secure(new Response('Request too large', { status: 413 }), isAdmin);
    // /admin -> /admin/ (API addresses are left alone: a redirect would drop a POST body)
    if (!path.startsWith('/api/') && !path.endsWith('/')) return secure(movedTo(url, `${path}/`), isAdmin);
    return secure((await handle(request, env, ctx)) as unknown as Response, isAdmin);
  }

  const legacy = LEGACY.find(([re]) => re.test(path));
  if (legacy) return secure(movedTo(url, legacy[1]), false);
  // "//evil.com" must not become a redirect to another site; origin is always prefixed above
  if (!path.includes('.') && !path.endsWith('/')) return secure(movedTo(url, `${path}/`), false);

  const assets = (env as unknown as { ASSETS: { fetch(u: URL): Promise<Response> } }).ASSETS;
  // Search engine ownership file, served at its exact address (see wrangler.jsonc)
  if (/^\/yandex_\w+\.html$/.test(path)) {
    const file = await assets.fetch(new URL(path.replace(/\.html$/, ''), url));
    if (file.ok) return secure(file, false);
  }
  const page = await assets.fetch(new URL('/404', url));
  return secure(new Response(page.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' } }), false);
}

export default {
  fetch: respond,
  /** Every 15 minutes: resend leads that were saved while Supabase was unreachable. */
  async scheduled() {
    await flushOutbox();
  },
};
