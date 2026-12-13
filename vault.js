// Encryption for Flow's stored data, using the browser's built-in Web Crypto.
//
// When a PIN is set, the data is encrypted with AES-256-GCM. The key is
// derived from the PIN with PBKDF2-SHA-256 and a random salt, and only ever
// lives in memory while the app is unlocked. A wrong PIN fails to decrypt,
// so no hash of the PIN is stored anywhere.

(function (root) {
  'use strict';

  const ITERATIONS = 600000;
  const subtle = () => (root.crypto || globalThis.crypto).subtle;
  const random = (n) => (root.crypto || globalThis.crypto).getRandomValues(new Uint8Array(n));

  const toB64 = (bytes) => {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s);
  };
  const fromB64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));

  async function deriveKey(pin, salt, iterations) {
    const base = await subtle().importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
    return subtle().deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iterations || ITERATIONS },
      base,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    );
  }

  // Make a new key for a new PIN. Returns { key, salt } where salt is base64.
  async function create(pin) {
    const salt = random(16);
    return { key: await deriveKey(pin, salt), salt: toB64(salt), iterations: ITERATIONS };
  }

  // Encrypt any JSON-able value. A fresh IV is used every time.
  async function seal(key, salt, iterations, value) {
    const iv = random(12);
    const data = new TextEncoder().encode(JSON.stringify(value));
    const ct = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv }, key, data));
    return { v: 1, kdf: 'PBKDF2-SHA256', iterations, salt, iv: toB64(iv), data: toB64(ct) };
  }

  // Unlock a sealed box with a PIN. Throws if the PIN is wrong.
  async function open(pin, box) {
    const key = await deriveKey(pin, fromB64(box.salt), box.iterations);
    const plain = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(box.iv) }, key, fromB64(box.data));
    return { key, salt: box.salt, iterations: box.iterations, value: JSON.parse(new TextDecoder().decode(plain)) };
  }

  const api = { create, seal, open, ITERATIONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Vault = api;
})(typeof self !== 'undefined' ? self : globalThis);
