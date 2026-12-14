// Flow: UI and storage. Everything is saved to localStorage in this browser.
// Nothing is ever sent over the network.
(function () {
  'use strict';

  const STORAGE_KEY = 'flow.v1';
  const ENC_KEY = 'flow.v1.enc';  // encrypted data, when a PIN is set
  const LEGACY_PIN_KEY = 'flow.pin'; // PIN hash from the first version (no encryption)
  const AUTO_LOCK_MS = 5 * 60 * 1000;
  const LANG_KEY = 'flow.lang'; // language choice; kept outside the (maybe encrypted) data so the lock screen is translated too
  const C = window.Cycle;
  const V = window.Vault;
  const I18n = window.I18n;
  const tr = I18n.t;

  // Saved data keeps these English ids; only the labels are translated.
  const opts = (prefix, ids) => ids.map((id) => ({ id, label: () => tr(prefix + (id || 'none')) }));
  const FLOWS = opts('flow.', ['', 'spotting', 'light', 'medium', 'heavy']);
  const SYMPTOMS = opts('sym.', ['Cramps', 'Headache', 'Bloating', 'Back pain', 'Tender breasts', 'Acne',
    'Fatigue', 'Nausea', 'Cravings', 'Insomnia', 'Dizziness']);
  const DISCHARGE = opts('dis.', ['dry', 'sticky', 'creamy', 'watery', 'egg-white', 'unusual']);
  const SEX = opts('sex.', ['protected', 'unprotected', 'none']);
  const TESTS = opts('test.', ['negative', 'positive']);
  const MOODS = [['😊 Happy', 'happy'], ['😌 Calm', 'calm'], ['😐 Okay', 'okay'], ['😢 Sad', 'sad'], ['😠 Irritable', 'irritable'],
    ['😰 Anxious', 'anxious'], ['🥱 Tired', 'tired'], ['💪 Energetic', 'energetic']]
    .map(([id, key]) => ({ id, label: () => `${id.split(' ')[0]} ${tr('mood.' + key)}` }));
  const symLabel = (id) => (I18n.STRINGS.en['sym.' + id] ? tr('sym.' + id) : id);
  const flowLabel = (id) => tr('flow.' + id);
  const testLabel = (id) => tr('test.' + id);

  // What each phase means, in plain words. Shown on the Today tab.
  const PHASE_ICONS = { menstrual: '🩸', follicular: '🌱', fertile: '🌸', luteal: '🍂', late: '⏳' };

  const DEFAULTS = { days: {}, settings: { cycleLength: 28, periodLength: 5, tempUnit: 'C' } };

  // ---------- Storage ----------
  // With a PIN, `vault` holds the key in memory while unlocked and every save
  // is encrypted. Without one, data is stored as plain JSON.
  let vault = null;
  let saving = Promise.resolve();

  function normalize(raw) {
    if (raw && raw.days && raw.settings) return { days: raw.days, settings: { ...DEFAULTS.settings, ...raw.settings } };
    return structuredClone(DEFAULTS);
  }
  function load() {
    try { return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY))); } catch (e) { return structuredClone(DEFAULTS); }
  }
  function save() {
    if (!vault) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return;
    }
    const v = vault;
    const snapshot = structuredClone(data);
    // Chain saves so an older one can never land after a newer one.
    saving = saving.then(async () => {
      const box = await V.seal(v.key, v.salt, v.iterations, snapshot);
      if (vault === v) localStorage.setItem(ENC_KEY, JSON.stringify(box));
    }).catch((e) => console.error('Could not save', e));
  }

  const hasPin = () => !!(localStorage.getItem(ENC_KEY) || localStorage.getItem(LEGACY_PIN_KEY));

  let data = load();
  let today = C.todayISO();
  let viewYear, viewMonth; // month shown in the calendar (0-based month)
  let focusDate = null;    // the calendar day that gets keyboard focus (roving tabindex)

  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs, ...children) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children) n.append(c);
    return n;
  };

  function formatDate(iso, opts) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(I18n.lang, opts || { weekday: 'long', month: 'long', day: 'numeric' });
  }
  const daysText = (n) => tr('days', { n });

  // Temperatures are stored in °C and shown in the user's unit.
  const toUnit = (c) => (data.settings.tempUnit === 'F' ? c * 9 / 5 + 32 : c);
  const fromUnit = (v) => (data.settings.tempUnit === 'F' ? (v - 32) * 5 / 9 : v);
  const fmtTemp = (c) => `${toUnit(c).toFixed(2)}°${data.settings.tempUnit}`;

  const hasLog = (e) => e && (e.symptoms?.length || e.mood || e.note || e.temp != null || e.discharge || e.sex || e.test || e.pill);

  // ---------- PIN lock ----------
  async function hash(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('flow:' + text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function enablePin(pin) {
    const v = await V.create(pin);
    localStorage.setItem(ENC_KEY, JSON.stringify(await V.seal(v.key, v.salt, v.iterations, data)));
    vault = v;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_PIN_KEY);
  }

  function disablePin() {
    vault = null;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    localStorage.removeItem(ENC_KEY);
    localStorage.removeItem(LEGACY_PIN_KEY);
  }

  async function unlock(pin) {
    const stored = localStorage.getItem(ENC_KEY);
    if (stored) {
      const opened = await V.open(pin, JSON.parse(stored)); // throws on a wrong PIN
      vault = { key: opened.key, salt: opened.salt, iterations: opened.iterations };
      data = normalize(opened.value);
      return;
    }
    // A PIN set in the first version of Flow only hid the screen. Check it,
    // then upgrade to real encryption.
    if ((await hash(pin)) !== localStorage.getItem(LEGACY_PIN_KEY)) throw new Error('wrong PIN');
    await enablePin(pin);
  }

  function startLocked() {
    $('lock').hidden = false;
    $('lock-pin').focus();
    const button = $('lock-form').querySelector('button[type=submit]');
    $('lock-form').onsubmit = async (e) => {
      e.preventDefault();
      button.disabled = true;
      button.textContent = tr('lock.unlocking');
      try {
        await unlock($('lock-pin').value);
        $('lock').hidden = true;
        $('lock-pin').value = '';
        start();
      } catch {
        $('lock-error').textContent = tr('lock.wrong');
        $('lock-pin').select();
      } finally {
        button.disabled = false;
        button.textContent = tr('lock.unlock');
      }
    };
    $('forgot-pin').onclick = () => {
      if (!confirm(tr('lock.forgotConfirm'))) return;
      if (!confirm(tr('lock.sure'))) return;
      for (const k of [STORAGE_KEY, ENC_KEY, LEGACY_PIN_KEY]) localStorage.removeItem(k);
      location.reload();
    };
  }

  function renderPinControls() {
    const box = $('pin-controls');
    box.replaceChildren();
    if (hasPin()) {
      box.append(
        el('button', { class: 'btn', onclick: () => location.reload() }, tr('pin.lockNow')),
        el('button', { class: 'btn', onclick: async () => {
          const pin = prompt(tr('pin.newPrompt'));
          if (pin == null) return;
          if (pin.length < 4) return alert(tr('pin.tooShort'));
          if (prompt(tr('pin.again')) !== pin) return alert(tr('pin.mismatch'));
          await saving;
          await enablePin(pin);
          alert(tr('pin.changed'));
        } }, tr('pin.change')),
        el('button', { class: 'btn', onclick: async () => {
          if (!confirm(tr('pin.offConfirm'))) return;
          await saving;
          disablePin();
          renderPinControls();
        } }, tr('pin.off')),
      );
    } else {
      box.append(el('button', { class: 'btn', onclick: async () => {
        const pin = prompt(tr('pin.setPrompt'));
        if (pin == null) return;
        if (pin.length < 4) return alert(tr('pin.tooShort'));
        if (prompt(tr('pin.again')) !== pin) return alert(tr('pin.mismatch'));
        await enablePin(pin);
        renderPinControls();
      } }, tr('pin.set')));
    }
  }

  // ---------- Today / status ----------
  function renderStatus() {
    const s = C.status(data.days, data.settings, today);
    const box = $('status');
    box.replaceChildren();
    box.className = 'status card ' + (s.state || '');

    renderPhase(s);
    renderHeadsUp();
    if (s.state === 'empty') {
      box.append(
        el('p', { class: 'big' }, tr('status.welcome')),
        el('p', {}, tr('status.welcomeText')),
        quickLog(),
      );
      return;
    }

    if (s.state === 'period') {
      box.append(el('p', { class: 'big' }, tr('status.periodDay', { n: s.periodDay })));
    } else if (s.state === 'late') {
      box.append(el('p', { class: 'big' }, tr('status.late', { n: s.lateBy })));
    } else if (s.daysUntil === 0) {
      box.append(el('p', { class: 'big' }, tr('status.today')));
    } else {
      box.append(el('p', { class: 'big' }, tr('status.in', { n: s.daysUntil })));
    }

    const bits = [tr('status.cycleDay', { n: s.cycleDay })];
    if (s.nextStart && s.state !== 'late') bits.push(tr('status.next', { date: formatDate(s.nextStart, { month: 'short', day: 'numeric' }) }));
    box.append(el('p', {}, bits.join(' · ')), quickLog());
  }

  const listOf = (items) => new Intl.ListFormat(I18n.lang, { type: 'conjunction' }).format(items);

  function renderHeadsUp() {
    const box = $('heads-up');
    const found = C.headsUp(data.days, data.settings, today);
    box.hidden = !found.length;
    if (!found.length) return;
    box.replaceChildren(
      el('p', { class: 'phase-name' }, el('span', { 'aria-hidden': 'true' }, '💡 '), tr('pat.headsUp')),
      el('p', { class: 'muted' }, tr('pat.headsUpText', { n: found.length, list: listOf(found.map((p, i) => (i ? symLabel(p.symptom).toLocaleLowerCase(I18n.lang) : symLabel(p.symptom)))) })),
    );
  }

  function renderPatterns() {
    const box = $('patterns');
    const found = C.patterns(data.days, data.settings);
    if (!found.length) {
      box.replaceChildren(el('p', { class: 'muted' }, tr('pat.empty')));
      return;
    }
    box.replaceChildren(el('ul', { class: 'patterns' }, ...found.slice(0, 8).map((p) => el('li', {},
      el('strong', {}, symLabel(p.symptom)),
      el('span', {}, tr(p.kind === 'during' ? 'pat.during' : 'pat.before', { n: p.day })),
      el('span', { class: 'muted' }, tr('pat.cycles', { n: p.cycles, total: p.of }))))));
  }

  // One-tap logging on the Today card: "My period started today", or, once
  // today has flow, buttons to set today's flow level.
  function quickLog() {
    const entry = data.days[today];
    const s = C.status(data.days, data.settings, today);
    const bleeding = entry?.flow || s.state === 'period';
    const box = el('div', { class: 'quick' });
    if (!bleeding) {
      box.append(el('button', { class: 'btn primary', onclick: () => quickSet('medium') }, '🩸 ' + tr('quick.started')));
      return box;
    }
    const chips = el('div', { class: 'chips', role: 'group', 'aria-label': tr('quick.flow') });
    for (const f of ['spotting', 'light', 'medium', 'heavy']) {
      const on = entry?.flow === f;
      chips.append(el('button', { type: 'button', class: 'chip' + (on ? ' on' : ''), 'aria-pressed': String(on),
        onclick: () => quickSet(on ? '' : f) }, flowLabel(f)));
    }
    box.append(el('p', { class: 'quick-label' }, tr('quick.flow')), chips);
    return box;
  }

  function quickSet(flow) {
    const before = data.days[today] ? structuredClone(data.days[today]) : null;
    const entry = { symptoms: [], ...(data.days[today] || {}) };
    if (flow) entry.flow = flow; else delete entry.flow;
    if (!entry.flow && !hasLog(entry)) delete data.days[today];
    else data.days[today] = entry;
    save();
    renderAll();
    toast(tr('quick.saved'), () => {
      if (before) data.days[today] = before; else delete data.days[today];
      save();
      renderAll();
    });
  }

  let toastTimer;
  function toast(message, undo) {
    $('toast')?.remove();
    clearTimeout(toastTimer);
    const t = el('div', { class: 'toast', id: 'toast', role: 'status' }, el('span', {}, message));
    if (undo) t.append(el('button', { class: 'link-btn', onclick: () => { t.remove(); undo(); } }, tr('quick.undo')));
    document.body.append(t);
    toastTimer = setTimeout(() => t.remove(), 5000);
  }

  function renderPhase(s) {
    const box = $('phase');
    const icon = PHASE_ICONS[s.phase];
    box.hidden = !icon;
    if (!icon) return;
    box.replaceChildren(
      el('p', { class: 'phase-name' }, el('span', { 'aria-hidden': 'true' }, icon + ' '), tr('phase.' + s.phase)),
      el('p', { class: 'muted' }, tr(`phase.${s.phase}.text`)),
    );
  }

  // ---------- Calendar ----------
  function renderCalendar() {
    const label = new Date(viewYear, viewMonth, 1).toLocaleDateString(I18n.lang, { month: 'long', year: 'numeric' });
    $('month-label').textContent = label;

    const p = C.predict(data.days, data.settings, today, 4);
    const periodDays = new Set();
    for (const per of p.stats.periods) {
      for (let d = per.start; d <= per.end; d = C.addDays(d, 1)) periodDays.add(d);
    }

    const grid = $('calendar');
    grid.replaceChildren();
    const first = new Date(viewYear, viewMonth, 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const count = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < offset; i++) grid.append(el('span', { class: 'cell empty', 'aria-hidden': 'true' }));

    // Only one day is in the tab order: the focused one if it's in this
    // month, otherwise today, otherwise the 1st.
    const ym = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
    const tabDay = focusDate?.startsWith(ym) ? focusDate : today.startsWith(ym) ? today : `${ym}-01`;

    for (let day = 1; day <= count; day++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const entry = data.days[iso];
      const classes = ['cell'];
      const notes = [];

      if (periodDays.has(iso) || entry?.flow === 'spotting') {
        classes.push(entry?.flow === 'spotting' ? 'spotting' : 'period');
        if (entry?.flow) classes.push('flow-' + entry.flow);
        notes.push(entry?.flow ? tr('cell.flow', { flow: flowLabel(entry.flow) }) : tr('cell.period'));
      } else if (iso > today && p.predicted.has(iso)) {
        classes.push('predicted'); notes.push(tr('cell.predicted'));
      } else if (iso >= today && p.fertile.has(iso)) {
        classes.push('fertile'); notes.push(tr(p.ovulation.has(iso) ? 'cell.ovulation' : 'cell.fertile'));
      }
      if (p.ovulation.has(iso) && iso >= today) classes.push('ovulation');
      if (hasLog(entry)) { classes.push('has-log'); notes.push(tr('cell.logged')); }
      if (iso === today) { classes.push('today'); notes.push(tr('cell.today')); }
      if (iso > today) classes.push('future');

      grid.append(el('button', {
        class: classes.join(' '),
        role: 'gridcell',
        'data-date': iso,
        tabindex: iso === tabDay ? '0' : '-1',
        'aria-label': `${formatDate(iso)}${notes.length ? ', ' + notes.join(', ') : ''}`,
        onclick: () => openEditor(iso),
      }, String(day)));
    }
  }

  function moveMonth(delta) {
    viewMonth += delta;
    while (viewMonth < 0) { viewMonth += 12; viewYear--; }
    while (viewMonth > 11) { viewMonth -= 12; viewYear++; }
    renderCalendar();
  }

  // Same day of the month, `delta` months away, clamped to the month's length.
  function shiftMonths(iso, delta) {
    const [y, m, d] = iso.split('-').map(Number);
    const target = new Date(y, m - 1 + delta, 1);
    const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(Math.min(d, last)).padStart(2, '0')}`;
  }

  // Keyboard grid navigation (WAI-ARIA date grid pattern) and swipe
  // between months on touch screens.
  function bindCalendarNav() {
    const grid = $('calendar');
    grid.addEventListener('keydown', (e) => {
      const from = e.target.dataset?.date;
      if (!from) return;
      const [y, m, d] = from.split('-').map(Number);
      const weekday = (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = Monday
      const moves = {
        ArrowLeft: () => C.addDays(from, -1),
        ArrowRight: () => C.addDays(from, 1),
        ArrowUp: () => C.addDays(from, -7),
        ArrowDown: () => C.addDays(from, 7),
        Home: () => C.addDays(from, -weekday),
        End: () => C.addDays(from, 6 - weekday),
        PageUp: () => shiftMonths(from, e.shiftKey ? -12 : -1),
        PageDown: () => shiftMonths(from, e.shiftKey ? 12 : 1),
      };
      if (!moves[e.key]) return;
      e.preventDefault();
      goToDay(moves[e.key]());
    });
    grid.addEventListener('focusin', (e) => { if (e.target.dataset?.date) focusDate = e.target.dataset.date; });

    let sx = null, sy = 0;
    grid.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { sx = null; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    grid.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        e.preventDefault(); // don't also open the day under the finger
        moveMonth(dx < 0 ? 1 : -1);
      }
    });
  }

  function goToDay(iso) {
    focusDate = iso;
    const [y, m] = iso.split('-').map(Number);
    if (y !== viewYear || m - 1 !== viewMonth) { viewYear = y; viewMonth = m - 1; renderCalendar(); }
    else {
      for (const c of $('calendar').querySelectorAll('[data-date]')) c.tabIndex = c.dataset.date === iso ? 0 : -1;
    }
    $('calendar').querySelector(`[data-date="${iso}"]`)?.focus();
  }

  // ---------- Day editor ----------
  let editing = null;
  let draft = null;

  function chipGroup(container, items, isOn, toggle, single) {
    container.replaceChildren();
    for (const item of items) {
      const { id } = item;
      const label = item.label();
      const b = el('button', {
        type: 'button',
        class: 'chip' + (isOn(id) ? ' on' : ''),
        'aria-pressed': String(isOn(id)),
        onclick: () => { toggle(id); chipGroup(container, items, isOn, toggle, single); },
      }, label);
      container.append(b);
    }
  }

  function renderEditor() {
    chipGroup($('flow-chips'), FLOWS, (id) => (draft.flow || '') === id, (id) => { draft.flow = id; }, true);
    chipGroup($('symptom-chips'), SYMPTOMS, (id) => draft.symptoms.includes(id), (id) => {
      draft.symptoms = draft.symptoms.includes(id) ? draft.symptoms.filter((s) => s !== id) : [...draft.symptoms, id];
    });
    chipGroup($('mood-chips'), MOODS, (id) => draft.mood === id, (id) => { draft.mood = draft.mood === id ? '' : id; }, true);
    const single = (key) => [(id) => draft[key] === id, (id) => { draft[key] = draft[key] === id ? '' : id; }];
    chipGroup($('discharge-chips'), DISCHARGE, ...single('discharge'));
    chipGroup($('sex-chips'), SEX, ...single('sex'));
    chipGroup($('test-chips'), TESTS, ...single('test'));
  }

  function openEditor(iso) {
    editing = iso;
    const e = data.days[iso] || {};
    draft = {
      flow: e.flow || '', symptoms: [...(e.symptoms || [])], mood: e.mood || '', note: e.note || '',
      temp: e.temp ?? null, discharge: e.discharge || '', sex: e.sex || '', test: e.test || '', pill: !!e.pill,
    };
    $('temp-unit-label').textContent = `(°${data.settings.tempUnit})`;
    $('temp').value = draft.temp != null ? toUnit(draft.temp).toFixed(2) : '';
    $('pill').checked = draft.pill;
    $('more-tracking').open = !!(draft.temp != null || draft.discharge || draft.sex || draft.test || draft.pill);
    $('editor-title').textContent = iso === today ? tr('editor.today', { date: formatDate(iso, { month: 'long', day: 'numeric' }) }) : formatDate(iso);
    $('note').value = draft.note;
    renderEditor();
    $('editor').showModal();
  }

  function saveDay() {
    draft.note = $('note').value.trim();
    draft.pill = $('pill').checked;
    const t = parseFloat($('temp').value);
    const c = Number.isFinite(t) ? fromUnit(t) : null;
    draft.temp = c != null && c >= 34 && c <= 42 ? Math.round(c * 100) / 100 : null;

    // Store only fields that have a value, so backups stay small and readable.
    const entry = {};
    for (const [k, v] of Object.entries(draft)) {
      if (v === '' || v === null || v === false || (Array.isArray(v) && !v.length)) continue;
      entry[k] = v;
    }
    if (!entry.symptoms) entry.symptoms = [];
    if (!hasLog(entry) && !entry.flow) delete data.days[editing];
    else data.days[editing] = entry;
    save();
    renderAll();
  }

  // ---------- Insights ----------
  function renderInsights() {
    const s = C.stats(data.days, data.settings);
    const box = $('stats');
    box.replaceChildren();
    const tile = (value, label) => el('div', { class: 'stat' }, el('strong', {}, value), el('span', {}, label));
    box.append(
      tile(daysText(s.cycleLength), tr(s.basedOnHistory ? 'ins.avgCycle' : 'ins.cycleSettings')),
      tile(daysText(s.periodLength), tr(s.periods.length ? 'ins.avgPeriod' : 'ins.periodSettings')),
      tile(String(s.periods.length), tr('ins.logged')),
      tile(s.shortest == null ? '–' : s.shortest === s.longest ? `${s.shortest}` : `${s.shortest}–${s.longest}`, tr('ins.range')),
    );

    const hist = $('history');
    hist.replaceChildren();
    if (!s.periods.length) {
      hist.append(el('p', { class: 'muted' }, tr('ins.noPeriods')));
    } else {
      const list = el('ul', { class: 'history' });
      // cycleLengths[i - 1] is the gap from period i - 1 to period i, so it belongs to period i.
      s.periods.slice().reverse().slice(0, 12).forEach((p, idx) => {
        const i = s.periods.length - 1 - idx;
        const cycle = i > 0 ? s.cycleLengths[i - 1] : null;
        const bar = el('span', { class: 'bar' });
        bar.style.width = cycle ? Math.min(100, (cycle / 45) * 100) + '%' : '0';
        list.append(el('li', {},
          el('span', { class: 'when' }, formatDate(p.start, { month: 'short', day: 'numeric', year: 'numeric' })),
          el('span', { class: 'meta' }, tr('ins.periodLen', { n: p.length }) + (cycle ? ` · ${tr('ins.cycleBefore', { n: cycle })}` : '')),
          bar,
        ));
      });
      hist.append(list);
    }

    renderTempChart(s);
    renderLengthChart(s);
    renderPatterns();

    const counts = {};
    for (const d of Object.values(data.days)) for (const sym of d.symptoms || []) counts[sym] = (counts[sym] || 0) + 1;
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const ts = $('top-symptoms');
    ts.replaceChildren(top.length
      ? el('ul', { class: 'tags' }, ...top.map(([k, v]) => el('li', {}, `${symLabel(k)} `, el('b', {}, `×${v}`))))
      : el('p', { class: 'muted' }, tr('ins.noSymptoms')));
  }

  // ---------- Doctor report ----------
  const FLOW_RANK = { spotting: 1, light: 2, medium: 3, heavy: 4 };

  function buildReport(includeNotes) {
    const since = C.addDays(today, -183);
    const s = C.stats(data.days, data.settings);
    const inRange = Object.keys(data.days).filter((d) => d >= since && d <= today).sort();
    const short = (iso) => formatDate(iso, { month: 'short', day: 'numeric', year: 'numeric' });
    const r = $('report');
    r.replaceChildren();

    const periods = s.periods.map((p, i) => ({ ...p, cycle: i < s.cycleLengths.length ? s.cycleLengths[i] : null }))
      .filter((p) => p.end >= since);
    const recentCycles = periods.map((p) => p.cycle).filter((n) => n != null);

    r.append(
      el('header', {},
        el('h1', {}, tr('rep.title')),
        el('p', {}, `${short(since)} – ${short(today)} · ${tr('rep.created', { date: short(today) })}`)),
    );

    const facts = [
      [tr('rep.avgCycle'), s.basedOnHistory ? daysText(s.cycleLength) : tr('rep.notEnough')],
      [tr('rep.range'), recentCycles.length ? `${Math.min(...recentCycles)} – ${daysText(Math.max(...recentCycles))}` : '–'],
      [tr('rep.avgPeriod'), s.periods.length ? daysText(s.periodLength) : '–'],
      [tr('rep.count'), String(periods.length)],
      [tr('rep.last'), s.periods.length ? short(s.periods[s.periods.length - 1].start) : '–'],
    ];
    r.append(el('h2', {}, tr('rep.overview')), el('dl', { class: 'facts' }, ...facts.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)])));

    if (periods.length) {
      const rows = periods.slice().reverse().map((p) => {
        let heaviest = '';
        for (let d = p.start; d <= p.end; d = C.addDays(d, 1)) {
          const f = data.days[d]?.flow;
          if (f && (FLOW_RANK[f] || 0) > (FLOW_RANK[heaviest] || 0)) heaviest = f;
        }
        return el('tr', {},
          el('td', {}, short(p.start)),
          el('td', {}, daysText(p.length)),
          el('td', {}, heaviest ? flowLabel(heaviest) : '–'),
          el('td', {}, p.cycle != null ? daysText(p.cycle) : tr('rep.current')));
      });
      r.append(el('h2', {}, tr('rep.periods')), el('table', {},
        el('thead', {}, el('tr', {}, el('th', {}, tr('rep.started')), el('th', {}, tr('rep.length')), el('th', {}, tr('rep.heaviest')), el('th', {}, tr('rep.cycleLength')))),
        el('tbody', {}, ...rows)));
    }

    // Symptoms: how often, and how many of those days were during a period.
    const periodDays = new Set();
    for (const p of s.periods) for (let d = p.start; d <= p.end; d = C.addDays(d, 1)) periodDays.add(d);
    const sym = {};
    for (const d of inRange) for (const x of data.days[d].symptoms || []) {
      sym[x] ??= { total: 0, period: 0 };
      sym[x].total++;
      if (periodDays.has(d)) sym[x].period++;
    }
    const symRows = Object.entries(sym).sort((a, b) => b[1].total - a[1].total);
    if (symRows.length) {
      r.append(el('h2', {}, tr('rep.symptoms')), el('table', {},
        el('thead', {}, el('tr', {}, el('th', {}, tr('rep.symptom')), el('th', {}, tr('rep.daysLogged')), el('th', {}, tr('rep.duringPeriod')))),
        el('tbody', {}, ...symRows.map(([k, v]) => el('tr', {}, el('td', {}, symLabel(k)), el('td', {}, String(v.total)), el('td', {}, String(v.period)))))));
    }

    const other = [];
    const tests = inRange.filter((d) => data.days[d].test);
    if (tests.length) other.push(tr('rep.tests', { list: tests.map((d) => `${testLabel(data.days[d].test)} (${short(d)})`).join(', ') }));
    const unusual = inRange.filter((d) => data.days[d].discharge === 'unusual');
    if (unusual.length) other.push(tr('rep.unusual', { n: unusual.length, list: unusual.map(short).join(', ') }));
    const heavy = inRange.filter((d) => data.days[d].flow === 'heavy');
    if (heavy.length) other.push(tr('rep.heavy', { n: heavy.length }));
    const spotting = inRange.filter((d) => data.days[d].flow === 'spotting' && !periodDays.has(d));
    if (spotting.length) other.push(tr('rep.spotting', { n: spotting.length, list: spotting.map(short).join(', ') }));
    const pills = inRange.filter((d) => data.days[d].pill);
    if (pills.length) other.push(tr('rep.pills', { n: pills.length }));
    if (other.length) r.append(el('h2', {}, tr('rep.other')), el('ul', {}, ...other.map((t) => el('li', {}, t))));

    if (includeNotes) {
      const notes = inRange.filter((d) => data.days[d].note);
      if (notes.length) r.append(el('h2', {}, tr('rep.notes')), el('ul', {}, ...notes.map((d) => el('li', {}, el('b', {}, short(d) + ': '), data.days[d].note))));
    }

    r.append(el('footer', {}, tr('rep.footer')));
  }

  function printReport() {
    const includeNotes = Object.values(data.days).some((d) => d.note)
      && confirm(tr('rep.includeNotes'));
    buildReport(includeNotes);
    window.print();
  }

  // Line chart of basal temperature since the last period started. A rise of
  // about 0.2–0.5 °C that holds for 3+ days usually means ovulation happened.
  function renderTempChart(s) {
    const box = $('temp-chart');
    box.replaceChildren();
    const last = s.periods[s.periods.length - 1];
    const from = last ? last.start : C.addDays(today, -35);
    const points = [];
    for (let d = from; d <= today; d = C.addDays(d, 1)) {
      if (data.days[d]?.temp != null) points.push({ date: d, day: C.diffDays(from, d) + 1, c: data.days[d].temp });
    }
    if (points.length < 2) {
      box.append(el('p', { class: 'muted' }, tr('chart.empty')));
      return;
    }

    const W = 340, H = 180, padL = 44, padR = 12, padT = 12, padB = 28;
    const maxDay = Math.max(points[points.length - 1].day, 14);
    const vals = points.map((p) => toUnit(p.c));
    const step = data.settings.tempUnit === 'F' ? 0.5 : 0.25;
    const lo = Math.floor((Math.min(...vals) - step / 2) / step) * step;
    const hi = Math.ceil((Math.max(...vals) + step / 2) / step) * step;
    const x = (day) => padL + ((day - 1) / Math.max(1, maxDay - 1)) * (W - padL - padR);
    const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = (tag, attrs) => {
      const n = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      return n;
    };

    const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', class: 'temp-svg', tabindex: '0',
      'aria-label': tr('chart.label', { n: points.length, min: fmtTemp(Math.min(...points.map((p) => p.c))), max: fmtTemp(Math.max(...points.map((p) => p.c))) }) });

    // Period days in this cycle, as a soft band at the bottom.
    if (last) {
      root.append(svg('rect', { x: x(1) - 4, y: H - padB - 4, width: Math.max(8, x(last.length) - x(1) + 8), height: 4, rx: 2, class: 'band' }));
    }
    // Gridlines and y labels.
    for (let v = lo; v <= hi + 1e-9; v += step) {
      const gy = y(v);
      root.append(svg('line', { x1: padL, x2: W - padR, y1: gy, y2: gy, class: 'grid' }));
      const t = svg('text', { x: padL - 6, y: gy + 4, 'text-anchor': 'end', class: 'axis' });
      t.textContent = v.toFixed(data.settings.tempUnit === 'F' ? 1 : 2);
      root.append(t);
    }
    // X labels: cycle days.
    for (const [d, anchor] of [[1, 'start'], [Math.round(maxDay / 2), 'middle'], [maxDay, 'end']]) {
      const t = svg('text', { x: x(d), y: H - 8, 'text-anchor': anchor, class: 'axis' });
      t.textContent = tr('chart.day', { n: d });
      root.append(t);
    }
    // Line and dots.
    root.append(svg('polyline', { points: points.map((p) => `${x(p.day)},${y(toUnit(p.c))}`).join(' '), class: 'line' }));
    for (const p of points) root.append(svg('circle', { cx: x(p.day), cy: y(toUnit(p.c)), r: 4, class: 'dot' }));

    // Hover / keyboard readout: a crosshair that snaps to the nearest day.
    const cross = svg('line', { y1: padT, y2: H - padB, class: 'cross', visibility: 'hidden' });
    const ring = svg('circle', { r: 6, class: 'ring', visibility: 'hidden' });
    root.append(cross, ring);
    const tip = el('div', { class: 'tip', hidden: true, role: 'status' });
    const hint = el('p', { class: 'chart-hint', 'aria-hidden': 'true' }, tr('chart.hint'));
    let active = -1;
    const show = (i) => {
      active = i;
      const p = points[i];
      const px = x(p.day), py = y(toUnit(p.c));
      cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
      ring.setAttribute('cx', px); ring.setAttribute('cy', py); ring.setAttribute('visibility', 'visible');
      tip.replaceChildren(el('strong', {}, fmtTemp(p.c)), el('span', {}, `${tr('chart.day', { n: p.day })} · ${formatDate(p.date, { month: 'short', day: 'numeric' })}`));
      tip.hidden = false;
      hint.hidden = true;
      tip.style.left = `${Math.min(80, Math.max(20, (px / W) * 100))}%`;
    };
    const hide = () => { cross.setAttribute('visibility', 'hidden'); ring.setAttribute('visibility', 'hidden'); tip.hidden = true; hint.hidden = false; };
    root.addEventListener('pointermove', (e) => {
      const r = root.getBoundingClientRect();
      const vx = ((e.clientX - r.left) / r.width) * W;
      let best = 0;
      points.forEach((p, i) => { if (Math.abs(x(p.day) - vx) < Math.abs(x(points[best].day) - vx)) best = i; });
      show(best);
    });
    root.addEventListener('pointerleave', hide);
    root.addEventListener('blur', hide);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = active < 0 ? (e.key === 'ArrowRight' ? 0 : points.length - 1) : active + (e.key === 'ArrowRight' ? 1 : -1);
        show(Math.max(0, Math.min(points.length - 1, next)));
      }
    });

    const wrap = el('div', { class: 'chart-wrap' });
    wrap.append(hint, root, tip);

    const table = el('table', {},
      el('thead', {}, el('tr', {}, el('th', {}, tr('chart.cycleDay')), el('th', {}, tr('chart.date')), el('th', {}, tr('chart.temperature')))),
      el('tbody', {}, ...points.map((p) => el('tr', {},
        el('td', {}, String(p.day)), el('td', {}, formatDate(p.date, { month: 'short', day: 'numeric' })), el('td', {}, fmtTemp(p.c))))));
    box.append(wrap, el('details', { class: 'table-view' }, el('summary', {}, tr('chart.table')), table));
  }

  // Bar chart of recent cycle lengths with the typical 21–35 day range
  // shaded, plus a plain-language note on how regular they are.
  function renderLengthChart(s) {
    const box = $('len-chart');
    box.replaceChildren();
    const reg = C.regularity(s.cycleLengths);
    const cycles = s.cycleLengths.map((n, i) => ({ n, start: s.periods[i].start })).slice(-12);
    const note = reg.state === 'few'
      ? tr('len.few')
      : reg.state === 'outside' ? tr('len.outside', { n: reg.outside, total: reg.cycles })
      : tr(reg.state === 'varies' ? 'len.varies' : 'len.regular', { n: reg.cycles, spread: reg.spread });
    if (!cycles.length) { box.append(el('p', { class: 'muted' }, note)); return; }

    const W = 340, H = 170, padL = 30, padR = 8, padT = 8, padB = 24;
    const top = Math.max(40, Math.ceil(Math.max(...cycles.map((c) => c.n)) / 10) * 10);
    const slot = (W - padL - padR) / Math.max(cycles.length, 6);
    const bw = Math.min(28, slot * 0.6);
    const x = (i) => padL + slot * i + (slot - bw) / 2;
    const y = (v) => padT + (1 - v / top) * (H - padT - padB);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = (tag, attrs) => {
      const n = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      return n;
    };
    const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', class: 'temp-svg len-svg', tabindex: '0',
      'aria-label': tr('len.label', { n: cycles.length }) });
    root.append(svg('rect', { x: padL, width: W - padL - padR, y: y(35), height: y(21) - y(35), class: 'typical' }));
    for (let v = 0; v <= top; v += 10) {
      root.append(svg('line', { x1: padL, x2: W - padR, y1: y(v), y2: y(v), class: 'grid' }));
      const t = svg('text', { x: padL - 6, y: y(v) + 4, 'text-anchor': 'end', class: 'axis' });
      t.textContent = v;
      root.append(t);
    }
    const bars = cycles.map((c, i) => {
      const h = y(0) - y(c.n), r = Math.min(4, bw / 2, h);
      // Rounded top, square bottom.
      const x0 = x(i), x1 = x0 + bw, y0 = y(c.n), yb = y(0);
      const bar = svg('path', { class: 'bar', d: `M${x0},${yb}V${y0 + r}Q${x0},${y0} ${x0 + r},${y0}H${x1 - r}Q${x1},${y0} ${x1},${y0 + r}V${yb}Z` });
      root.append(bar);
      // Label every bar when there's room, otherwise every other one.
      if (cycles.length <= 7 || (cycles.length - 1 - i) % 2 === 0) {
        const lbl = svg('text', { x: x0 + bw / 2, y: H - 8, 'text-anchor': 'middle', class: 'axis' });
        lbl.textContent = formatDate(c.start, { month: 'short', day: 'numeric' });
        root.append(lbl);
      }
      return bar;
    });

    const tip = el('div', { class: 'tip', hidden: true, role: 'status' });
    const hint = el('p', { class: 'chart-hint', 'aria-hidden': 'true' }, tr('len.hint'));
    let active = -1;
    const show = (i) => {
      active = i;
      bars.forEach((b, j) => b.classList.toggle('dim', j !== i));
      const c = cycles[i];
      tip.replaceChildren(el('strong', {}, daysText(c.n)), el('span', {}, tr('len.from', { date: formatDate(c.start, { month: 'short', day: 'numeric', year: 'numeric' }) })));
      tip.hidden = false; hint.hidden = true;
      tip.style.left = `${Math.min(80, Math.max(20, ((x(i) + bw / 2) / W) * 100))}%`;
    };
    const hide = () => { active = -1; bars.forEach((b) => b.classList.remove('dim')); tip.hidden = true; hint.hidden = false; };
    root.addEventListener('pointermove', (e) => {
      const r = root.getBoundingClientRect();
      const vx = ((e.clientX - r.left) / r.width) * W;
      show(Math.max(0, Math.min(cycles.length - 1, Math.floor((vx - padL) / slot))));
    });
    root.addEventListener('pointerleave', hide);
    root.addEventListener('blur', hide);
    root.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = active < 0 ? (e.key === 'ArrowRight' ? 0 : cycles.length - 1) : active + (e.key === 'ArrowRight' ? 1 : -1);
      show(Math.max(0, Math.min(cycles.length - 1, next)));
    });

    const wrap = el('div', { class: 'chart-wrap' });
    wrap.append(hint, root, tip);
    const table = el('table', {},
      el('thead', {}, el('tr', {}, el('th', {}, tr('len.started')), el('th', {}, tr('len.length')))),
      el('tbody', {}, ...cycles.map((c) => el('tr', {}, el('td', {}, formatDate(c.start, { month: 'short', day: 'numeric', year: 'numeric' })), el('td', {}, daysText(c.n))))));
    box.append(wrap,
      el('p', { class: 'len-key muted' }, el('span', { class: 'swatch' }), tr('len.typical')),
      el('p', { class: 'reg-note reg-' + reg.state }, note),
      el('details', { class: 'table-view' }, el('summary', {}, tr('chart.table')), table));
  }

  // ---------- Settings ----------
  function bindSettings() {
    $('set-cycle').value = data.settings.cycleLength;
    $('set-period').value = data.settings.periodLength;
    $('set-unit').value = data.settings.tempUnit;
    $('set-unit').onchange = (e) => { data.settings.tempUnit = e.target.value; save(); renderAll(); };
    $('rem-export').onclick = exportReminders;
    $('csv-export').onclick = () => download(new File([window.CSV.toCSV(data.days)], `flow-${today}.csv`, { type: 'text/csv' }));
    $('csv-import').onchange = async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      // Month-first dates (03/14/2026) are only usual in the US.
      const dayFirst = !/^en-US$/i.test(navigator.language);
      const result = window.CSV.fromCSV(await file.text(), { dayFirst });
      if (result.error === 'no-date') return alert(tr('csv.noDate'));
      if (result.error) return alert(tr('csv.noRows'));
      const msg = tr('csv.confirm', { n: result.rows }) + (result.skipped ? '\n\n' + tr('csv.skipped', { n: result.skipped }) : '');
      if (!confirm(msg)) return;
      data.days = window.CSV.merge(data.days, result.days);
      save(); renderAll();
      toast(tr('csv.done', { n: result.rows }));
    };
    $('badge-card').hidden = !canBadge;
    $('set-badge').checked = !!data.settings.badge;
    $('set-badge').onchange = (e) => { data.settings.badge = e.target.checked; save(); updateBadge(); };
    $('set-cycle').onchange = (e) => {
      const n = Math.min(60, Math.max(15, Number(e.target.value) || 28));
      data.settings.cycleLength = n; e.target.value = n; save(); renderAll();
    };
    $('set-period').onchange = (e) => {
      const n = Math.min(14, Math.max(1, Number(e.target.value) || 5));
      data.settings.periodLength = n; e.target.value = n; save(); renderAll();
    };

    $('export').onclick = () => {
      const blob = new Blob([JSON.stringify({ app: 'flow', version: 1, ...data }, null, 2)], { type: 'application/json' });
      const a = el('a', { href: URL.createObjectURL(blob), download: `flow-backup-${today}.json` });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };

    $('import').onchange = async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed.days || typeof parsed.days !== 'object') throw new Error('bad file');
        if (!confirm(tr('data.replace'))) return;
        data = { days: parsed.days, settings: { ...DEFAULTS.settings, ...parsed.settings } };
        save(); bindSettings(); renderAll();
        alert(tr('data.imported'));
      } catch {
        alert(tr('data.badFile'));
      }
    };

    $('wipe').onclick = async () => {
      if (!confirm(tr('data.wipeConfirm'))) return;
      await saving;
      vault = null;
      for (const k of [STORAGE_KEY, ENC_KEY, LEGACY_PIN_KEY]) localStorage.removeItem(k);
      data = structuredClone(DEFAULTS);
      save(); bindSettings(); renderAll();
    };

    renderPinControls();
  }

  // ---------- Tabs ----------
  function showTab(name) {
    for (const t of ['today', 'insights', 'settings']) {
      $('tab-' + t).hidden = t !== name;
      $('nav-' + t).classList.toggle('active', t === name);
      $('nav-' + t).setAttribute('aria-current', t === name ? 'page' : 'false');
    }
    if (name === 'insights') renderInsights();
    window.scrollTo(0, 0);
  }

  function renderAll() {
    today = C.todayISO();
    renderStatus();
    renderCalendar();
    if (!$('tab-insights').hidden) renderInsights();
    updateBadge();
  }

  function exportReminders() {
    const ics = window.Reminders.buildICS(data.days, data.settings, today, {
      daysBefore: Number($('rem-days').value),
      discreet: $('rem-discreet').checked,
      fertile: $('rem-fertile').checked,
      titles: { period: tr('ics.period'), fertile: tr('ics.fertile'), discreet: tr('ics.discreet'), periodDesc: tr('ics.periodDesc'), fertileDesc: tr('ics.fertileDesc') },
    });
    if (!ics) return alert(tr('set.remNoData'));
    const file = new File([ics], 'flow-reminders.ics', { type: 'text/calendar' });
    // On phones, the share sheet can hand the file straight to the Calendar app.
    if (navigator.canShare?.({ files: [file] })) {
      navigator.share({ files: [file] }).catch(() => {});
      return;
    }
    download(file);
  }

  function download(file) {
    const a = el('a', { href: URL.createObjectURL(file), download: file.name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Days until the next period, shown as a number on the installed app's icon.
  const canBadge = 'setAppBadge' in navigator;
  function updateBadge() {
    if (!canBadge) return;
    const s = C.status(data.days, data.settings, today);
    const show = data.settings.badge && s.state === 'cycle' && s.daysUntil > 0;
    (show ? navigator.setAppBadge(s.daysUntil) : navigator.clearAppBadge()).catch(() => {});
  }

  // ---------- Start ----------
  function start() {
    $('app').hidden = false;
    const now = new Date();
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();

    $('prev-month').onclick = () => moveMonth(-1);
    $('next-month').onclick = () => moveMonth(1);
    bindCalendarNav();
    $('log-today').onclick = () => openEditor(today);
    $('add-past').onclick = () => {
      $('past-start').max = today;
      $('past-start').value = '';
      $('past-length').value = C.stats(data.days, data.settings).periodLength;
      $('past-error').textContent = '';
      $('past').showModal();
    };
    $('past-cancel').onclick = () => $('past').close();
    $('past-form').onsubmit = (e) => {
      const start = $('past-start').value;
      const length = Math.min(14, Math.max(1, Number($('past-length').value) || 5));
      if (!start || start > today) {
        e.preventDefault();
        $('past-error').textContent = tr('past.future');
        return;
      }
      const result = C.addPeriod(data.days, start, length, today);
      data.days = result.days;
      save();
      // Show the month the period was added to.
      [viewYear, viewMonth] = [Number(start.slice(0, 4)), Number(start.slice(5, 7)) - 1];
      renderAll();
      toast(tr('past.added', { n: result.added }));
    };
    $('make-report').onclick = printReport;
    for (const b of document.querySelectorAll('nav.bottom button')) b.onclick = () => showTab(b.dataset.tab);

    $('editor-form').onsubmit = () => saveDay();
    $('cancel-day').onclick = () => $('editor').close();
    $('clear-day').onclick = () => {
      delete data.days[editing];
      save(); $('editor').close(); renderAll();
    };

    // Keep "today" correct if the app stays open past midnight.
    // Lock again after 5 minutes in the background.
    let hiddenAt = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (vault && Date.now() - hiddenAt > AUTO_LOCK_MS) { saving.then(() => location.reload()); return; }
      renderAll();
    });

    bindSettings();
    bindLanguage();
    renderAll();

    // Home-screen shortcut: long-press the icon → "Log today".
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'log') {
      history.replaceState(null, '', location.pathname);
      openEditor(today);
    } else if (params.get('action') === 'insights') {
      history.replaceState(null, '', location.pathname);
      showTab('insights');
    }
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // ---------- Language ----------
  function applyLanguage() {
    I18n.setLang(I18n.pick(localStorage.getItem(LANG_KEY), navigator.languages || [navigator.language]));
    I18n.translatePage(document);
    // Weekday headers, Monday first (Jan 1, 2024 was a Monday).
    $('weekdays').replaceChildren(...[0, 1, 2, 3, 4, 5, 6].map((i) =>
      el('span', {}, new Date(2024, 0, 1 + i).toLocaleDateString(I18n.lang, { weekday: 'short' }))));
    for (const o of document.querySelectorAll('#rem-days option[data-days]')) {
      o.textContent = tr('set.daysBefore', { n: Number(o.dataset.days) });
    }
  }

  function bindLanguage() {
    const select = $('set-lang');
    select.replaceChildren(
      el('option', { value: '' }, tr('set.auto')),
      ...Object.entries(I18n.LANGS).map(([code, name]) => el('option', { value: code, lang: code }, name)),
    );
    select.value = localStorage.getItem(LANG_KEY) || '';
    select.onchange = () => {
      if (select.value) localStorage.setItem(LANG_KEY, select.value);
      else localStorage.removeItem(LANG_KEY);
      applyLanguage();
      bindLanguage();
      renderPinControls();
      renderAll();
    };
  }

  applyLanguage();
  if (hasPin()) startLocked();
  else start();
})();
