const test = require('node:test');
const assert = require('node:assert');
const Vault = require('../vault.js');

test('encrypts and decrypts with the right PIN', async () => {
  const { key, salt, iterations } = await Vault.create('2468');
  const data = { days: { '2026-01-01': { flow: 'heavy' } }, settings: { cycleLength: 28 } };
  const box = await Vault.seal(key, salt, iterations, data);
  assert.ok(!JSON.stringify(box).includes('heavy'), 'ciphertext must not contain plain data');
  const opened = await Vault.open('2468', box);
  assert.deepStrictEqual(opened.value, data);
});

test('rejects a wrong PIN', async () => {
  const { key, salt, iterations } = await Vault.create('2468');
  const box = await Vault.seal(key, salt, iterations, { a: 1 });
  await assert.rejects(Vault.open('1357', box));
});

test('uses a fresh IV every time', async () => {
  const { key, salt, iterations } = await Vault.create('2468');
  const a = await Vault.seal(key, salt, iterations, { a: 1 });
  const b = await Vault.seal(key, salt, iterations, { a: 1 });
  assert.notStrictEqual(a.iv, b.iv);
  assert.notStrictEqual(a.data, b.data);
});
