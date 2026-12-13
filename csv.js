// Spreadsheet (CSV) export and import, so history can move between Flow,
// Excel/Google Sheets and other period apps. Pure functions, no browser APIs.

(function (root) {
  'use strict';

  const COLUMNS = ['date', 'flow', 'symptoms', 'mood', 'temperature_c', 'discharge', 'sex', 'pregnancy_test', 'pill', 'note'];

  // ---------- Export ----------
  const cell = (v) => {
    const s = v == null ? '' : String(v);
    return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  function toCSV(days) {
    const rows = [COLUMNS.join(',')];
    for (const date of Object.keys(days).sort()) {
      const e = days[date];
      rows.push([
        date, e.flow || '', (e.symptoms || []).join('; '), e.mood || '', e.temp ?? '', e.discharge || '',
        e.sex || '', e.test || '', e.pill ? 'yes' : '', e.note || '',
      ].map(cell).join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  // ---------- Import ----------
  function parse(text) {
    text = text.replace(/^﻿/, '');
    const first = text.split(/\r?\n/, 1)[0];
    const count = (ch) => first.split(ch).length - 1;
    const sep = [',', ';', '\t'].sort((a, b) => count(b) - count(a))[0];
    const rows = [];
    let row = [], field = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (ch === '"') quoted = false;
        else field += ch;
      } else if (ch === '"' && field === '') quoted = true;
      else if (ch === sep) { row.push(field); field = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(field); field = '';
        if (row.some((f) => f.trim() !== '')) rows.push(row);
        row = [];
      } else field += ch;
    }
    row.push(field);
    if (row.some((f) => f.trim() !== '')) rows.push(row);
    return rows;
  }

  const pad = (n) => String(n).padStart(2, '0');
  function validDate(y, m, d) {
    const dt = new Date(Date.UTC(y, m - 1, d));
    return y > 1900 && dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
      ? `${y}-${pad(m)}-${pad(d)}` : null;
  }

  // ISO (2026-03-14, 2026/03/14, with or without a time) always works.
  // 14/03/2026 vs 03/14/2026 is decided per file: see readDates().
  function parseDate(s, dayFirst) {
    s = s.trim();
    let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (m) return validDate(+m[1], +m[2], +m[3]);
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
    if (m) return dayFirst ? validDate(+m[3], +m[2], +m[1]) : validDate(+m[3], +m[1], +m[2]);
    return null;
  }

  // Decide day-first vs month-first from the file itself when it can
  // (a first part over 12 means day-first, a second part over 12 means
  // month-first); otherwise fall back to the user's locale.
  function readDates(values, dayFirstByLocale) {
    let dayFirst = dayFirstByLocale;
    for (const v of values) {
      const m = v.trim().match(/^(\d{1,2})[-/.](\d{1,2})[-/.]\d{4}/);
      if (!m) continue;
      if (+m[1] > 12) { dayFirst = true; break; }
      if (+m[2] > 12) { dayFirst = false; break; }
    }
    return values.map((v) => parseDate(v, dayFirst));
  }

  const FLOW_WORDS = [
    ['heavy', /^(heavy|high|strong|very heavy|abundante|intenso|intensa|abondant|fort|forte|3|4|5)$/],
    ['medium', /^(medium|moderate|normal|regular|medio|media|moyen|moyenne|médio|média|2|yes|y|true|x|✓|sí|si|oui|sim)$/],
    ['light', /^(light|low|ligero|ligera|léger|légère|leve|faible|1)$/],
    ['spotting', /^(spotting|spot|spotting only|manchado|escape|traces?)$/],
  ];
  function readFlow(v) {
    const s = String(v || '').trim().toLowerCase();
    if (!s) return '';
    for (const [flow, re] of FLOW_WORDS) if (re.test(s)) return flow;
    return null; // a value we don't understand
  }

  const find = (headers, re) => headers.findIndex((h) => re.test(h));

  // Returns { days, rows, skipped } or { error }.
  function fromCSV(text, opts) {
    const rows = parse(text);
    if (rows.length < 2) return { error: 'empty' };
    const headers = rows[0].map((h) => h.trim().toLowerCase());
    const col = {
      date: find(headers, /date|^day$|fecha|datum|^data$|^jour$/),
      flow: find(headers, /flow|bleed|period|menstru|regla|flux|fluxo|sangr/),
      symptoms: find(headers, /^symptoms?$/),
      mood: find(headers, /^mood$/),
      temp: find(headers, /^temperature_c$/),
      discharge: find(headers, /^discharge$/),
      sex: find(headers, /^sex$/),
      test: find(headers, /^pregnancy_test$/),
      pill: find(headers, /^pill$/),
      note: find(headers, /^notes?$/),
    };
    if (col.date < 0) return { error: 'no-date' };

    const body = rows.slice(1);
    const dates = readDates(body.map((r) => r[col.date] || ''), opts?.dayFirst ?? true);
    const days = {};
    let skipped = 0;
    body.forEach((r, i) => {
      const date = dates[i];
      if (!date) { skipped++; return; }
      const get = (k) => (col[k] >= 0 ? (r[col[k]] || '').trim() : '');
      const e = {};
      const flow = readFlow(get('flow'));
      if (flow) e.flow = flow;
      const symptoms = get('symptoms').split(/;\s*/).filter(Boolean);
      if (symptoms.length) e.symptoms = symptoms;
      for (const k of ['mood', 'discharge', 'sex', 'test', 'note']) if (get(k)) e[k] = get(k);
      const t = parseFloat(get('temp').replace(',', '.'));
      if (t >= 34 && t <= 42) e.temp = t;
      if (/^(yes|true|1|x)$/i.test(get('pill'))) e.pill = true;
      if (Object.keys(e).length) days[date] = { ...(days[date] || {}), ...e };
    });
    if (!Object.keys(days).length) return { error: 'no-rows', skipped };
    return { days, rows: Object.keys(days).length, skipped };
  }

  // Merge imported days into existing ones: imported fields win, others stay.
  function merge(existing, imported) {
    const out = { ...existing };
    for (const [date, e] of Object.entries(imported)) {
      out[date] = { symptoms: [], ...(existing[date] || {}), ...e };
    }
    return out;
  }

  const api = { toCSV, fromCSV, merge, parse, parseDate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CSV = api;
})(typeof self !== 'undefined' ? self : globalThis);
