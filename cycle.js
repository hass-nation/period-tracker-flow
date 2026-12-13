// Cycle math for Flow. Pure functions with no browser APIs, so they can be
// tested in Node (see test/cycle.test.js).
//
// Dates are plain "YYYY-MM-DD" strings in the user's local calendar. Day math
// goes through UTC so daylight-saving changes never shift a day.

(function (root) {
  'use strict';

  const DAY_MS = 86400000;

  function toUTC(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function fromUTC(ms) {
    return new Date(ms).toISOString().slice(0, 10);
  }

  function addDays(iso, n) {
    return fromUTC(toUTC(iso) + n * DAY_MS);
  }

  function diffDays(a, b) {
    // Whole days from a to b (b - a).
    return Math.round((toUTC(b) - toUTC(a)) / DAY_MS);
  }

  function todayISO(now) {
    const d = now || new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  // Group logged bleeding days into periods. Days with flow "spotting" don't
  // start a period on their own, but don't break one either. A gap of one
  // unlogged day inside a period is bridged (people forget to log).
  function findPeriods(days) {
    const flowDays = Object.keys(days)
      .filter((d) => days[d] && days[d].flow && days[d].flow !== 'spotting')
      .sort();

    const periods = [];
    for (const d of flowDays) {
      const last = periods[periods.length - 1];
      if (last && diffDays(last.end, d) <= 2) {
        last.end = d;
      } else {
        periods.push({ start: d, end: d });
      }
    }
    for (const p of periods) p.length = diffDays(p.start, p.end) + 1;
    return periods;
  }

  function average(nums) {
    if (!nums.length) return null;
    return nums.reduce((a, b) => a + b, 0) / nums.length;
  }

  // Cycle lengths between consecutive period starts. Lengths outside 15–60
  // days are usually a missed log, so they're left out of the averages.
  function cycleLengths(periods) {
    const out = [];
    for (let i = 1; i < periods.length; i++) {
      out.push(diffDays(periods[i - 1].start, periods[i].start));
    }
    return out;
  }

  function stats(days, settings) {
    const periods = findPeriods(days);
    const lengths = cycleLengths(periods);
    const usable = lengths.filter((n) => n >= 15 && n <= 60).slice(-6);
    const avgCycle = average(usable);
    const avgPeriod = average(periods.slice(-6).map((p) => p.length));

    return {
      periods,
      cycleLengths: lengths,
      cycleLength: Math.round(avgCycle || settings.cycleLength),
      periodLength: Math.round(avgPeriod || settings.periodLength),
      basedOnHistory: usable.length > 0,
      shortest: usable.length ? Math.min(...usable) : null,
      longest: usable.length ? Math.max(...usable) : null,
    };
  }

  // Predicted period days, fertile window and ovulation estimates from the
  // last logged period forward, for `cycles` cycles.
  function predict(days, settings, today, cycles) {
    const s = stats(days, settings);
    const last = s.periods[s.periods.length - 1];
    const result = { stats: s, nextStart: null, predicted: new Set(), fertile: new Set(), ovulation: new Set() };
    if (!last) return result;

    let start = addDays(last.start, s.cycleLength);
    // If the user is late, move the prediction forward to today, not the past.
    if (start < today && !days[today]?.flow) {
      const lateBy = diffDays(start, today);
      if (lateBy > 0) start = today;
    }
    result.nextStart = start;

    for (let c = 0; c < (cycles || 3); c++) {
      const cycleStart = addDays(start, c * s.cycleLength);
      for (let i = 0; i < s.periodLength; i++) result.predicted.add(addDays(cycleStart, i));
      // Ovulation is usually ~14 days before the next period.
      const ov = addDays(cycleStart, -14);
      result.ovulation.add(ov);
      for (let i = -5; i <= 1; i++) result.fertile.add(addDays(ov, i));
    }
    // Also show the current cycle's fertile window.
    const currentOv = addDays(start, -14);
    result.ovulation.add(currentOv);
    for (let i = -5; i <= 1; i++) result.fertile.add(addDays(currentOv, i));

    return result;
  }

  // Where today falls in the cycle.
  function status(days, settings, today) {
    const p = predict(days, settings, today, 1);
    const last = p.stats.periods[p.stats.periods.length - 1];
    if (!last) return { state: 'empty' };

    const cycleDay = diffDays(last.start, today) + 1;
    const inPeriod = today >= last.start && today <= last.end;
    const daysUntil = p.nextStart ? diffDays(today, p.nextStart) : null;
    const expected = addDays(last.start, p.stats.cycleLength);
    const late = diffDays(expected, today);
    const ovulationDate = addDays(expected, -14);

    let phase;
    if (inPeriod) phase = 'menstrual';
    else if (late > 0) phase = 'late';
    else if (p.fertile.has(today)) phase = 'fertile';
    else if (today < ovulationDate) phase = 'follicular';
    else phase = 'luteal';

    return {
      state: inPeriod ? 'period' : late > 0 ? 'late' : 'cycle',
      phase,
      ovulationDate,
      cycleDay,
      periodDay: inPeriod ? diffDays(last.start, today) + 1 : null,
      daysUntil,
      lateBy: late > 0 ? late : 0,
      nextStart: p.nextStart,
      fertileToday: p.fertile.has(today),
      cycleLength: p.stats.cycleLength,
    };
  }

  const api = { addDays, diffDays, todayISO, findPeriods, cycleLengths, stats, predict, status };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Cycle = api;
})(typeof self !== 'undefined' ? self : this);
