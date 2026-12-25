// Leads and job applications -> Google Sheets. A small Apps Script inside the admin's Google
// Sheet (see google-sheets-script.ts) asks /api/integrations/google-sheets/ every 5 minutes
// for anything new, with a bearer key. The site needs no access to the Google account.
// This module owns that key and the sheet's columns.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { db } from './db';
import { LEAD_SOURCES, listStatuses, type Application, type Lead } from './leads';
import { getSetting, setSetting } from './settings';
import { supabase } from './supabase';

const KEY = 'google_sheets';
const LAST = 'google_sheets_last';
const PAGE = 200;

export interface GoogleSheetsConfig { token: string; connectedAt: string }

export async function getSheetsConfig(): Promise<GoogleSheetsConfig | null> {
  try {
    const raw = await getSetting(KEY);
    return raw ? (JSON.parse(raw) as GoogleSheetsConfig) : null;
  } catch {
    return null;
  }
}

/** When the sheet last asked for data, as an ISO time. */
export const sheetsLastSync = () => getSetting(LAST);

/** Create (or replace) the key. Replacing it cuts off any sheet using the old one. */
export async function connectSheets() {
  await setSetting(KEY, JSON.stringify({ token: randomBytes(24).toString('base64url'), connectedAt: new Date().toISOString() }));
  await db.prepare('DELETE FROM settings WHERE key = ?').run(LAST);
}

/** Remove the key. Rows already in the sheet stay there. */
export async function disconnectSheets() {
  await db.prepare('DELETE FROM settings WHERE key IN (?, ?)').run(KEY, LAST);
}

export async function sheetsAuthorized(request: Request): Promise<boolean> {
  const config = await getSheetsConfig();
  const sent = (request.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!config || !sent) return false;
  const hash = (v: string) => createHash('sha256').update(v).digest();
  return timingSafeEqual(hash(sent), hash(config.token));
}

export const recordSheetsSync = () => setSetting(LAST, new Date().toISOString());

export interface SheetQuery {
  table: 'leads' | 'applications';
  cursor: number;       // rows after this id, for paging
  after: number;        // rows the sheet already has, by id
  since: string;        // also return older leads whose status changed after this time ('' = none)
}

/** Parse the script's query; null when it isn't valid. */
export function parseSheetQuery(p: URLSearchParams): SheetQuery | null {
  const table = p.get('table');
  if (table !== 'leads' && table !== 'applications') return null;
  const id = (k: string) => { const n = Number(p.get(k) ?? 0); return Number.isSafeInteger(n) && n >= 0 ? n : null; };
  const cursor = id('cursor'), after = id('after');
  if (cursor === null || after === null) return null;
  const at = Date.parse(p.get('since') ?? '');
  return { table, cursor, after, since: Number.isNaN(at) ? '' : new Date(at).toISOString() };
}

export type SheetRow = Record<string, string | number | null>;
export interface SheetPage { columns: string[]; rows: SheetRow[]; next: number | null }

const LEAD_COLUMNS = ['ID', 'Date', 'Status', 'Name', 'Phone', 'Email', 'Company', 'Service', 'Country', 'Budget', 'Message', 'Source', 'Found via', 'First page', 'Page'];
const APPLICATION_COLUMNS = ['ID', 'Date', 'Role', 'Name', 'Phone', 'Email', 'Experience', 'Location', 'CV', 'Portfolio', 'Message'];

/** PostgREST filter for one page: new rows, plus older leads whose status changed. */
export function sheetFilter(q: SheetQuery): string {
  const fresh = q.table === 'leads' && q.since
    ? `or=${encodeURIComponent(`(id.gt.${q.after},status_changed_at.gte."${q.since}")`)}&id=gt.${q.cursor}`
    : `id=gt.${Math.max(q.after, q.cursor)}`;
  return `select=*&${fresh}&order=id.asc&limit=${PAGE}`;
}

export async function sheetPage(q: SheetQuery): Promise<SheetPage> {
  const next = (rows: { id: number }[]) => (rows.length === PAGE ? rows[rows.length - 1].id : null);
  if (q.table === 'applications') {
    const apps = await supabase.select<Application>('applications', sheetFilter(q));
    return {
      columns: APPLICATION_COLUMNS,
      next: next(apps),
      rows: apps.map((a) => ({
        ID: a.id, Date: a.created_at, Role: a.role, Name: a.name, Phone: a.phone, Email: a.email, Experience: a.experience,
        Location: a.location, CV: a.cv, Portfolio: a.portfolio, Message: a.message,
      })),
    };
  }
  const [leads, statuses] = await Promise.all([supabase.select<Lead>('leads', sheetFilter(q)), listStatuses()]);
  const names = new Map(statuses.map((s) => [s.id, s.name]));
  return {
    columns: LEAD_COLUMNS,
    next: next(leads),
    rows: leads.map((l) => ({
      ID: l.id, Date: l.created_at, Status: names.get(l.status_id) ?? '', Name: l.name, Phone: l.phone, Email: l.email, Company: l.company,
      Service: l.service, Country: l.country, Budget: l.budget, Message: l.message, Source: LEAD_SOURCES[l.source] ?? l.source,
      'Found via': l.attribution?.channel ?? null, 'First page': l.attribution?.landing ?? null, Page: l.page,
    })),
  };
}
