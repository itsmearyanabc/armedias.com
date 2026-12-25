// Read by the Apps Script inside the admin's Google Sheet (Authorization: Bearer <key>).
// GET ?table=leads|applications&cursor=0&after=<last id in the sheet>&since=<ISO time>
import type { APIRoute } from 'astro';
import { parseSheetQuery, recordSheetsSync, sheetPage, sheetsAuthorized } from '../../../server/google-sheets';
import { dbMessage } from '../../../server/leads';

export const prerender = false;

const reply = (body: Record<string, unknown>, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

export const GET: APIRoute = async ({ request, url }) => {
  if (!(await sheetsAuthorized(request))) return reply({ ok: false, error: 'unauthorized' }, 401);
  const query = parseSheetQuery(url.searchParams);
  if (!query) return reply({ ok: false, error: 'invalid query' }, 400);
  // A minute of overlap, so a status changed during the last sync is never missed
  const now = new Date(Date.now() - 60_000).toISOString();
  try {
    const page = await sheetPage(query);
    if (query.table === 'leads' && !query.cursor) await recordSheetsSync();
    return reply({ ok: true, now, ...page });
  } catch (err) {
    console.error('google sheets:', (err as Error).message);
    return reply({ ok: false, error: dbMessage(err) }, 502);
  }
};
