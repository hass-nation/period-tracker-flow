const test = require('node:test');
const assert = require('node:assert');
const CSV = require('../csv.js');

test('export then import gives back the same data', () => {
  const days = {
    '2026-01-01': { flow: 'heavy', symptoms: ['Cramps', 'Back pain'], mood: '😢 Sad', note: 'stayed home, "rough" day' },
    '2026-01-02': { flow: 'medium', symptoms: [], temp: 36.45, pill: true },
    '2026-01-15': { symptoms: [], discharge: 'egg-white', sex: 'protected', test: 'negative' },
  };
  const csv = CSV.toCSV(days);
  assert.ok(csv.startsWith('date,flow,symptoms,'));
  const back = CSV.fromCSV(csv);
  assert.strictEqual(back.rows, 3);
  assert.deepStrictEqual(back.days['2026-01-01'], { flow: 'heavy', symptoms: ['Cramps', 'Back pain'], mood: '😢 Sad', note: 'stayed home, "rough" day' });
  assert.deepStrictEqual(back.days['2026-01-02'], { flow: 'medium', temp: 36.45, pill: true });
  assert.deepStrictEqual(back.days['2026-01-15'], { discharge: 'egg-white', sex: 'protected', test: 'negative' });
});

test('reads a simple sheet from another app', () => {
  const csv = 'Date;Bleeding\n2026-03-01;Heavy\n2026-03-02;moderate\n2026-03-03;light\n2026-03-04;spotting\n2026-03-05;\n';
  const r = CSV.fromCSV(csv);
  assert.deepStrictEqual(r.days, {
    '2026-03-01': { flow: 'heavy' }, '2026-03-02': { flow: 'medium' }, '2026-03-03': { flow: 'light' }, '2026-03-04': { flow: 'spotting' },
  });
});

test('works out day-first or month-first dates from the file', () => {
  const dmy = CSV.fromCSV('date,period\n01/03/2026,yes\n25/03/2026,yes\n', { dayFirst: false });
  assert.deepStrictEqual(Object.keys(dmy.days), ['2026-03-01', '2026-03-25']);
  const mdy = CSV.fromCSV('date,period\n03/01/2026,yes\n03/25/2026,yes\n', { dayFirst: true });
  assert.deepStrictEqual(Object.keys(mdy.days), ['2026-03-01', '2026-03-25']);
  const ambiguous = CSV.fromCSV('date,period\n03/04/2026,yes\n', { dayFirst: true });
  assert.deepStrictEqual(Object.keys(ambiguous.days), ['2026-04-03']);
});

test('skips bad dates and reports errors', () => {
  const r = CSV.fromCSV('date,flow\nnot a date,heavy\n2026-02-30,heavy\n2026-02-01,heavy\n');
  assert.strictEqual(r.rows, 1);
  assert.strictEqual(r.skipped, 2);
  assert.strictEqual(CSV.fromCSV('name,flow\nx,heavy\n').error, 'no-date');
  assert.strictEqual(CSV.fromCSV('').error, 'empty');
  assert.strictEqual(CSV.fromCSV('date,flow\n2026-01-01,\n').error, 'no-rows');
});

test('merge keeps existing fields and lets imported ones win', () => {
  const existing = { '2026-01-01': { flow: 'light', symptoms: ['Cramps'], note: 'mine' } };
  const out = CSV.merge(existing, { '2026-01-01': { flow: 'heavy' }, '2026-01-02': { flow: 'medium' } });
  assert.deepStrictEqual(out['2026-01-01'], { flow: 'heavy', symptoms: ['Cramps'], note: 'mine' });
  assert.deepStrictEqual(out['2026-01-02'], { symptoms: [], flow: 'medium' });
});

test('parses quotes, newlines inside quotes and a BOM', () => {
  assert.deepStrictEqual(CSV.parse('﻿a,b\n"x, y","line1\nline2"\n'), [['a', 'b'], ['x, y', 'line1\nline2']]);
});
