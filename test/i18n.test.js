const test = require('node:test');
const assert = require('node:assert');
const I18n = require('../i18n.js');

const placeholders = (v) => {
  const text = typeof v === 'object' ? Object.values(v).join(' ') : v;
  return [...new Set(text.match(/\{\w+\}/g) || [])].sort();
};

for (const code of Object.keys(I18n.LANGS)) {
  test(`${code}: has every key, with the same placeholders and **bold** marks`, () => {
    const en = I18n.STRINGS.en, other = I18n.STRINGS[code];
    for (const key of Object.keys(en)) {
      assert.ok(key in other, `${code} is missing "${key}"`);
      assert.deepStrictEqual(placeholders(other[key]), placeholders(en[key]), `${code} "${key}" placeholders`);
      assert.strictEqual(typeof other[key], typeof en[key], `${code} "${key}" plural shape`);
      const bold = (v) => (String(typeof v === 'object' ? Object.values(v).join() : v).match(/\*\*/g) || []).length;
      assert.strictEqual(bold(other[key]), bold(en[key]), `${code} "${key}" bold marks`);
    }
    for (const key of Object.keys(other)) assert.ok(key in en, `${code} has an unknown key "${key}"`);
  });
}

test('plurals, placeholders and fallback', () => {
  I18n.setLang('en');
  assert.strictEqual(I18n.t('days', { n: 1 }), '1 day');
  assert.strictEqual(I18n.t('days', { n: 3 }), '3 days');
  I18n.setLang('fr');
  assert.strictEqual(I18n.t('status.in', { n: 1 }), 'Règles dans ~1 jour');
  assert.strictEqual(I18n.t('status.in', { n: 0 }), 'Règles dans ~0 jour'); // French: 0 is singular
  I18n.setLang('xx');
  assert.strictEqual(I18n.lang, 'en');
  assert.strictEqual(I18n.t('no.such.key'), 'no.such.key');
});

test('picks the language from the setting, then the browser', () => {
  assert.strictEqual(I18n.pick('fr', ['es-MX']), 'fr');
  assert.strictEqual(I18n.pick('', ['de-DE', 'pt-BR']), 'pt');
  assert.strictEqual(I18n.pick(null, ['ja']), 'en');
});
