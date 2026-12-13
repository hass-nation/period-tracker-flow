// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const C = require('../cycle.js');

const settings = { cycleLength: 28, periodLength: 5 };
const log = (start, n, flow = 'medium') => {
  const days = {};
  for (let i = 0; i < n; i++) days[C.addDays(start, i)] = { flow, symptoms: [] };
  return days;
};

test('date math crosses months, years and DST', () => {
  assert.strictEqual(C.addDays('2026-01-30', 3), '2026-02-02');
  assert.strictEqual(C.addDays('2026-12-30', 5), '2027-01-04');
  assert.strictEqual(C.diffDays('2026-03-01', '2026-04-01'), 31);
  assert.strictEqual(C.addDays('2024-02-28', 1), '2024-02-29');
});

test('groups consecutive days into periods and bridges a one-day gap', () => {
  const days = { ...log('2026-01-01', 3), ...log('2026-01-05', 2) };
  const p = C.findPeriods(days);
  assert.strictEqual(p.length, 1);
  assert.deepStrictEqual([p[0].start, p[0].end, p[0].length], ['2026-01-01', '2026-01-06', 6]);
});

test('spotting alone does not start a period', () => {
  const days = { ...log('2026-01-01', 5), ...log('2026-01-15', 1, 'spotting') };
  assert.strictEqual(C.findPeriods(days).length, 1);
});

test('averages cycle and period length from history', () => {
  const days = { ...log('2026-01-01', 4), ...log('2026-01-31', 4), ...log('2026-03-02', 6) };
  const s = C.stats(days, settings);
  assert.strictEqual(s.cycleLength, 30);
  assert.strictEqual(s.periodLength, 5);
  assert.ok(s.basedOnHistory);
});

test('ignores impossible cycle lengths (missed logs)', () => {
  const days = { ...log('2026-01-01', 4), ...log('2026-01-29', 4), ...log('2026-04-30', 4) };
  assert.strictEqual(C.stats(days, settings).cycleLength, 28);
});

test('falls back to settings with one period', () => {
  const s = C.stats(log('2026-01-01', 5), { cycleLength: 31, periodLength: 4 });
  assert.strictEqual(s.cycleLength, 31);
  assert.strictEqual(s.basedOnHistory, false);
});

test('predicts the next period and fertile window', () => {
  const p = C.predict(log('2026-01-01', 5), settings, '2026-01-10', 1);
  assert.strictEqual(p.nextStart, '2026-01-29');
  assert.ok(p.predicted.has('2026-01-29') && p.predicted.has('2026-02-02'));
  assert.ok(p.ovulation.has('2026-01-15'));
  assert.ok(p.fertile.has('2026-01-10') && p.fertile.has('2026-01-16'));
  assert.ok(!p.fertile.has('2026-01-17'));
});

test('status: during a period, mid-cycle, and late', () => {
  const days = log('2026-01-01', 5);
  assert.deepStrictEqual(
    (({ state, periodDay }) => ({ state, periodDay }))(C.status(days, settings, '2026-01-03')),
    { state: 'period', periodDay: 3 });
  const mid = C.status(days, settings, '2026-01-20');
  assert.strictEqual(mid.state, 'cycle');
  assert.strictEqual(mid.cycleDay, 20);
  assert.strictEqual(mid.daysUntil, 9);
  const late = C.status(days, settings, '2026-02-01');
  assert.strictEqual(late.state, 'late');
  assert.strictEqual(late.lateBy, 3);
});

test('empty data', () => {
  assert.strictEqual(C.status({}, settings, '2026-01-01').state, 'empty');
});

test('phase follows the cycle', () => {
  const days = log('2026-01-01', 5);
  const at = (d) => C.status(days, settings, d).phase;
  assert.strictEqual(at('2026-01-03'), 'menstrual');
  assert.strictEqual(at('2026-01-07'), 'follicular');
  assert.strictEqual(at('2026-01-13'), 'fertile');
  assert.strictEqual(C.status(days, settings, '2026-01-13').ovulationDate, '2026-01-15');
  assert.strictEqual(at('2026-01-20'), 'luteal');
  assert.strictEqual(at('2026-02-02'), 'late');
});
