# Deploying armedias.com on Cloudflare (free plan)

Pages, images and files are served straight from Cloudflare's network. One Worker
(`src/worker.ts`) runs only for `/api/`, `/admin/` and addresses that have no page.

| Part | Where it lives |
|---|---|
| Website, forms, admin panel | Worker `armedias` |
| www to non-www redirect | Worker `armedias-www` (`www/`) |
| Visitor stats, settings, login lockouts, lead queue | D1 database `armedias` (tables in `d1/`) |
| Leads and job applications | Supabase (`supabase/migrations`) |
| Copy of all leads and applications | The admin's Google Sheet: Admin > Settings > Google Sheets |
| Form emails (off until `CONTACT_TO` is set) | Cloudflare Email Sending, to `CONTACT_TO` |
| Mailbox info@armedias.com | Hostinger Mail. **Keep this service**, and never change its MX, SPF or DKIM records |

## Every deploy

```bash
npm run deploy
```

It builds the site, updates the database tables and publishes. A failed build publishes
nothing. To go back to the previous version: `npx wrangler rollback`.
It publishes the files in this folder, including edits not yet committed.

The www redirect rarely changes: `npx wrangler deploy -c www/wrangler.jsonc`.

## DNS

Both Workers answer through routes (`armedias.com/*`, `www.armedias.com/*`), which only work
while the `armedias.com` and `www` DNS records exist and are **Proxied** (orange cloud).
Don't delete them, even though they still name the old server: visitors never reach it.

## Secrets

Set each once with `npx wrangler secret put NAME` (it asks for the value; never commit it):
`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`,
`TURNSTILE_SECRET_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `CONTACT_TO`.
Setting one takes effect straight away. `CONTACT_FROM` is optional (default
website@armedias.com).

## Form emails

Workers can't reach Hostinger's SMTP server, so mail goes through Cloudflare:

1. Email Sending is enabled for armedias.com (its records are all under `cf-bounce`).
2. Dashboard > Email > Destination addresses: add the `CONTACT_TO` address and click the
   link in the email. Sending to verified addresses is free.

Leads are saved before any alert is sent, so an email or Telegram problem never loses one.

## Free plan limits

- Pages and files: unlimited. Worker: 100,000 requests a day and 10 ms of computing each.
- D1: 100,000 rows written a day. Lead export: up to 8,000 leads per download.

## Local testing

Put test values in `.dev.vars` (gitignored), then `npx astro build --mode test` and
`npx wrangler d1 migrations apply armedias --local && npx wrangler dev`.

## Dashboard settings

SSL/TLS > Edge Certificates > **Always Use HTTPS: On**. Keep Bot Fight Mode, AI bot
blocking, Managed robots.txt, Rocket Loader and Email Address Obfuscation **off**.

## Admin panel

After wrong passwords the IP is locked: 3 tries, then 30 s; 2 tries, then 1 min; then 1 try
per lock starting at 10 min and doubling. A clean 24 hours resets it.

## After the first deploy

- Submit the contact form once and confirm the email arrives.
- Search engines (after the Cloudflare switch, so the TXT records go into Cloudflare):
  1. search.google.com/search-console → Add property → **Domain** → `armedias.com`.
     Copy the `google-site-verification=…` TXT value into Cloudflare DNS (`@`, DNS only),
     then click Verify.
  2. Sitemaps → submit `https://armedias.com/sitemap-index.xml`.
  3. URL Inspection → request indexing for the home page and each `/services/…/` page
     (the daily limit is about 10; spread the rest over the next days).
  4. bing.com/webmasters → **Import from Google Search Console** (covers Bing, DuckDuckGo,
     Yahoo and ChatGPT search).
- Check https://pagespeed.web.dev for the home page on mobile.
