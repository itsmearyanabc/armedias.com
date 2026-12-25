// Cloudflare D1 (SQLite) for analytics, settings and admin security state. The tables are
// created by d1/*.sql (npm run db:migrate). Every call is a network request, so all of
// them are async.
import { env } from 'cloudflare:workers';

type Value = string | number | null;
interface D1Result { results: unknown[]; meta: { last_row_id: number; changes: number } }
interface D1Statement {
  bind(...values: Value[]): D1Statement;
  first(): Promise<unknown>;
  all(): Promise<D1Result>;
  run(): Promise<D1Result>;
}

const d1 = () => (env as unknown as { DB: { prepare(sql: string): D1Statement } }).DB;

export const db = {
  prepare(sql: string) {
    const bound = (params: Value[]) => d1().prepare(sql).bind(...params);
    return {
      /** The first row, or undefined. */
      get: async <T>(...params: Value[]) => ((await bound(params).first()) ?? undefined) as T | undefined,
      all: async <T>(...params: Value[]) => (await bound(params).all()).results as T[],
      run: async (...params: Value[]) => {
        const { meta } = await bound(params).run();
        return { lastInsertRowid: meta.last_row_id, changes: meta.changes };
      },
    };
  },
};
