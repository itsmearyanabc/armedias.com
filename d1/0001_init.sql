-- Cloudflare D1: analytics, settings, admin security state and the lead outbox.
-- Leads and applications themselves live in Supabase (see supabase/migrations).
CREATE TABLE IF NOT EXISTS pageviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  referrer TEXT,
  country TEXT,
  device TEXT,
  visitor TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS pageviews_day ON pageviews(day);

CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL);

CREATE TABLE IF NOT EXISTS login_guard (
  ip TEXT PRIMARY KEY,
  stage INTEGER NOT NULL DEFAULT 0,
  failures INTEGER NOT NULL DEFAULT 0,
  locked_until INTEGER NOT NULL DEFAULT 0,
  last_attempt INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL);

CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL);

-- Daily counters for simple events such as WhatsApp clicks
CREATE TABLE IF NOT EXISTS event_counts (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, name)
);

-- Submissions waiting for Supabase when it couldn't be reached (kind: leads | applications).
-- claimed_until stops two requests sending the same row at once.
CREATE TABLE IF NOT EXISTS outbox (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  payload TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  claimed_until INTEGER NOT NULL DEFAULT 0
);

-- Google Forms sync history (see src/server/google-forms.ts)
CREATE TABLE IF NOT EXISTS sync_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  trigger TEXT NOT NULL,
  received INTEGER NOT NULL DEFAULT 0,
  inserted INTEGER NOT NULL DEFAULT 0,
  duplicates INTEGER NOT NULL DEFAULT 0,
  failed INTEGER NOT NULL DEFAULT 0,
  error TEXT
);

-- Rate limits and duplicate detection for the public forms (hashed, never raw IPs or messages)
CREATE TABLE IF NOT EXISTS form_events (
  form TEXT NOT NULL,
  kind TEXT NOT NULL,      -- 'ip' (one row per accepted submission) or 'dup' (message fingerprint)
  key TEXT NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS form_events_lookup ON form_events (form, kind, key, ts);
