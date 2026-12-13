// Builds an iCalendar (.ics) file of predicted periods with alarms, so the
// phone's own calendar can remind the user. Pure function: no browser APIs.

(function (root) {
  'use strict';

  const C = typeof module !== 'undefined' && module.exports ? require('./cycle.js') : root.Cycle;

  const compact = (iso) => iso.replace(/-/g, '');
  const escape = (text) => String(text).replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  // Alarm at 9:00 on the day `daysBefore` days before an all-day event.
  // All-day events start at midnight, so the offset is relative to that.
  function trigger(daysBefore) {
    const hours = daysBefore * 24 - 9;
    return hours > 0 ? `-PT${hours}H` : `PT${-hours}H`;
  }

  // options: { cycles, daysBefore, discreet, fertile, titles }
  //   titles: { period, fertile, discreet, periodDesc, fertileDesc } (for translations)
  function buildICS(days, settings, today, options, stamp) {
    const o = { cycles: 6, daysBefore: 2, discreet: true, fertile: false, ...options };
    const t = {
      period: 'Period expected',
      fertile: 'Fertile window (estimate)',
      discreet: 'Reminder',
      periodDesc: 'Predicted by Flow from your past cycles. This is an estimate.',
      fertileDesc: 'Estimated by Flow. Do not rely on this for birth control.',
      ...(o.titles || {}),
    };
    const s = C.status(days, settings, today);
    if (s.state === 'empty' || !s.nextStart) return null;

    const { cycleLength, periodLength } = C.stats(days, settings);
    const dtstamp = (stamp || new Date().toISOString()).replace(/[-:]/g, '').replace(/\.\d+/, '').slice(0, 15) + 'Z';
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Flow//Flow//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];

    const event = (uid, start, length, summary, desc, alarm) => {
      lines.push(
        'BEGIN:VEVENT',
        `UID:flow-${uid}@flow.app.local`,
        `DTSTAMP:${dtstamp}`,
        `DTSTART;VALUE=DATE:${compact(start)}`,
        `DTEND;VALUE=DATE:${compact(C.addDays(start, length))}`,
        `SUMMARY:${escape(summary)}`,
        `DESCRIPTION:${escape(desc)}`,
        'TRANSP:TRANSPARENT',
        'CLASS:PRIVATE',
      );
      if (alarm != null) {
        lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escape(summary)}`, `TRIGGER:${trigger(alarm)}`, 'END:VALARM');
      }
      lines.push('END:VEVENT');
    };

    for (let k = 0; k < o.cycles; k++) {
      const start = C.addDays(s.nextStart, k * cycleLength);
      event(`a${k}`, start, periodLength, o.discreet ? t.discreet : t.period, o.discreet ? '' : t.periodDesc, o.daysBefore);
      if (o.fertile) {
        const fertileStart = C.addDays(start, -14 - 5);
        if (fertileStart > today) {
          event(`b${k}`, fertileStart, 7, o.discreet ? t.discreet : t.fertile, o.discreet ? '' : t.fertileDesc, 0);
        }
      }
    }
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  }

  const api = { buildICS, trigger };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Reminders = api;
})(typeof self !== 'undefined' ? self : globalThis);
