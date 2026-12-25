// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Real last-modified dates for blog posts (from their frontmatter) so the sitemap only
// claims a change date where one is known.
// Resolved from this file, so builds work from any working directory
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postDates = Object.fromEntries(
  readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(new URL(f, blogDir), 'utf8');
      const date = fm.match(/^updated:\s*(\S+)/m)?.[1] ?? fm.match(/^published:\s*(\S+)/m)?.[1];
      return [`/blog/${f.replace(/\.md$/, '')}/`, date];
    }),
);

// Cloudflare redirects /about to /about/ with a temporary 307; search engines prefer a
// permanent 301, so every built page gets its own rule in dist/client/_redirects.
const slashRedirects = {
  name: 'slash-redirects',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const pages = readdirSync(dir, { recursive: true })
        .map((f) => String(f).replaceAll('\\', '/'))
        .filter((f) => f.endsWith('/index.html'))
        .map((f) => `/${f.slice(0, -'/index.html'.length)}`)
        .sort();
      const file = new URL('_redirects', dir);
      const existing = existsSync(file) ? readFileSync(file, 'utf8').trimEnd() + '\n' : '';
      writeFileSync(file, existing + pages.map((p) => `${p} ${p}/ 301\n`).join(''));
    },
  },
};

export default defineConfig({
  site: 'https://armedias.com',
  trailingSlash: 'always',
  // Pages are prerendered to static HTML (served by Cloudflare); only /api/* and /admin/ run
  // in the Worker (src/worker.ts).
  output: 'static',
  // Pages and images are built with Node, as before; nothing is processed at request time.
  adapter: cloudflare({ prerenderEnvironment: 'node', imageService: 'compile' }),
  // The admin panel keeps its own sessions in D1 (src/server/auth.ts)
  session: false,
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // Load a page in the background when a visitor hovers or taps its link, so the click feels instant
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({
      filter: (page) => !/\/(thank-you|lab|admin)\//.test(page),
      serialize: (item) => {
        const date = postDates[new URL(item.url).pathname];
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }), slashRedirects],
  vite: { plugins: [tailwindcss()] },
});
