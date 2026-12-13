const test = require('node:test');
const assert = require('node:assert');
const C = require('../cycle.js');
const R = require('../reminders.js');

const settings = { cycleLength: 28, periodLength: 5 };
const days = {};
for (let i = 0; i < 5; i++) days[C.addDays('2026-01-01', i)] = { flow: 'medium', symptoms: [] };
const STAMP = '2026-01-10T08:00:00.000Z';

test('alarm triggers at 9:00 the chosen number of days before', () => {
  assert.strictEqual(R.trigger(0), 'PT9H');
  assert.strictEqual(R.trigger(1), '-PT15H');
  assert.strictEqual(R.trigger(2), '-PT39H');
});

test('builds events for the next cycles with discreet titles by default', () => {
  const ics = R.buildICS(days, settings, '2026-01-10', { cycles: 3 }, STAMP);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n'));
  assert.strictEqual((ics.match(/BEGIN:VEVENT/g) || []).length, 3);
  assert.ok(ics.includes('DTSTART;VALUE=DATE:20260129'));
  assert.ok(ics.includes('DTEND;VALUE=DATE:20260203'));
  assert.ok(ics.includes('DTSTART;VALUE=DATE:20260226'));
  assert.ok(ics.includes('SUMMARY:Reminder'));
  assert.ok(!/period|fertile/i.test(ics), 'discreet mode never mentions periods');
  assert.ok(ics.includes('TRIGGER:-PT39H'));
  assert.ok(ics.includes('DTSTAMP:20260110T080000Z'));
});

test('plain titles and fertile windows when asked', () => {
  const ics = R.buildICS(days, settings, '2026-01-10', { cycles: 2, discreet: false, fertile: true }, STAMP);
  assert.ok(ics.includes('SUMMARY:Period expected'));
  assert.ok(ics.includes('SUMMARY:Fertile window (estimate)'));
  // Fertile window for the Jan 29 period starts Jan 10 (19 days before) - today, so skipped;
  // the next one (Feb 26 period) starts Feb 7.
  assert.ok(!ics.includes('DTSTART;VALUE=DATE:20260110'));
  assert.ok(ics.includes('DTSTART;VALUE=DATE:20260207'));
});

test('escapes text and returns null with no data', () => {
  const ics = R.buildICS(days, settings, '2026-01-10', { cycles: 1, discreet: false, titles: { period: 'Regla; prevista, sí' } }, STAMP);
  assert.ok(ics.includes('SUMMARY:Regla\; prevista\\, sí'));
  assert.strictEqual(R.buildICS({}, settings, '2026-01-10', {}), null);
});
