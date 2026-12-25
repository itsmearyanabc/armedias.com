// The Apps Script the admin pastes into their Google Sheet (Extensions -> Apps Script).
// Rendered in Settings with this site's endpoint and the connection key filled in.
export function googleSheetsScript(endpoint: string, token: string): string {
  return `// AR Medias: copies every lead and job application from armedias.com into this sheet.
// Paste into the SHEET's Apps Script editor (Extensions -> Apps Script), save, then run
// "setup" once and allow access. Keep the key below private: it can read all your leads.
const ENDPOINT = ${JSON.stringify(endpoint)};
const KEY = ${JSON.stringify(token)};
const TABS = { leads: 'Leads', applications: 'Job applications' };

/** Run once: imports everything and then checks for new entries every 5 minutes. */
function setup() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('sync').timeBased().everyMinutes(5).create();
  reimport();
}

/** Adds the "AR Medias" menu when the sheet opens. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('AR Medias')
    .addItem('Sync now', 'sync')
    .addItem('Bring back missing rows', 'reimport')
    .addToUi();
}

/** Adds new entries and updates changed lead statuses. */
function sync() { run_(false); }

/** Goes through everything again: adds rows that are missing, never duplicates one. */
function reimport() { run_(true); }

function run_(everything) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return; // another sync is still running
  try {
    Object.keys(TABS).forEach(function (table) { syncTable_(table, everything); });
  } finally {
    lock.releaseLock();
  }
}

function syncTable_(table, everything) {
  const props = PropertiesService.getScriptProperties();
  const after = everything ? 0 : Number(props.getProperty(table + '_after') || 0);
  const since = everything ? '' : props.getProperty(table + '_since') || '';
  let cursor = 0, highest = after, started = '';
  do {
    const page = fetch_(table, cursor, after, since);
    started = started || page.now;
    write_(table, page.columns, page.rows, after);
    page.rows.forEach(function (r) { highest = Math.max(highest, r.ID); });
    cursor = page.next;
  } while (cursor);
  // Saved only after the rows are written, so a failed run is simply repeated
  props.setProperty(table + '_after', String(highest));
  props.setProperty(table + '_since', started);
}

function fetch_(table, cursor, after, since) {
  const url = ENDPOINT + '?table=' + table + '&cursor=' + cursor + '&after=' + after + '&since=' + encodeURIComponent(since);
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + KEY } });
  if (res.getResponseCode() === 401) throw new Error('The key was replaced. Copy the new script from armedias.com/admin.');
  const body = JSON.parse(res.getContentText());
  if (!body.ok) throw new Error(body.error || 'armedias.com did not answer. It will try again.');
  return body;
}

function write_(table, columns, rows, after) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TABS[table]) || book.insertSheet(TABS[table]);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, columns.length).setValues([columns]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  if (!rows.length) return;
  // Columns are found by their heading, so they can be moved and your own can be added
  const width = sheet.getLastColumn();
  const heads = sheet.getRange(1, 1, 1, width).getValues()[0].map(String);
  const idCol = heads.indexOf('ID'), statusCol = heads.indexOf('Status');
  if (idCol < 0) throw new Error('Keep the "ID" heading in row 1 of "' + TABS[table] + '".');
  const count = sheet.getLastRow() - 1;
  const rowOf = {};
  if (count > 0) sheet.getRange(2, idCol + 1, count, 1).getValues().forEach(function (v, i) { rowOf[String(v[0])] = i + 2; });
  const fresh = [];
  rows.forEach(function (r) {
    const row = rowOf[String(r.ID)];
    if (row) {
      if (statusCol >= 0 && 'Status' in r) {
        const cell = sheet.getRange(row, statusCol + 1);
        if (String(cell.getValue()) !== r.Status) cell.setValue(text_(r.Status));
      }
    } else if (r.ID > after) { // older rows you deleted stay deleted
      fresh.push(heads.map(function (h) { return h in r ? value_(h, r[h]) : ''; }));
    }
  });
  if (!fresh.length) return;
  const first = sheet.getLastRow() + 1;
  if (first + fresh.length - 1 > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), first + fresh.length - 1 - sheet.getMaxRows());
  sheet.getRange(first, 1, fresh.length, width).setValues(fresh);
  const dateCol = heads.indexOf('Date');
  if (dateCol >= 0) sheet.getRange(first, dateCol + 1, fresh.length, 1).setNumberFormat('d mmm yyyy, h:mm am/pm');
}

function value_(heading, v) {
  if (v === null || v === undefined || v === '') return '';
  if (heading === 'ID') return v;
  if (heading === 'Date') return new Date(v);
  return text_(v);
}

// The leading ' makes Google Sheets keep the text exactly as typed, so a phone number keeps
// its + and a visitor can't send something that runs as a formula. It isn't shown.
function text_(v) { return v ? "'" + String(v) : ''; }
`;
}
