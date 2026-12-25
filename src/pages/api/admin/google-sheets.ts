// Google Sheets connection: POST { action: 'connect' | 'disconnect' }. Connecting again
// replaces the key.
import type { APIRoute } from 'astro';
import { bad, guard, jsonBody, ok } from '../../../server/admin-api';
import { connectSheets, disconnectSheets } from '../../../server/google-sheets';

export const prerender = false;

export const POST: APIRoute = async (ctx) => {
  const denied = await guard(ctx);
  if (denied) return denied;
  const body = await jsonBody(ctx.request);
  if (body?.action === 'connect') await connectSheets();
  else if (body?.action === 'disconnect') await disconnectSheets();
  else return bad('Unknown action.');
  return ok();
};
