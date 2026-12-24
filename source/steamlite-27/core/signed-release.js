'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const publicKey = fs.readFileSync(path.join(__dirname, 'release-public.pem'));
const VERSION = /^\d{1,4}\.\d{1,2}(?:\.\d{1,4})?(?:-(?:beta|preview)(?:\.\d{1,4})?)?$/i;
const SHA256 = /^[a-f0-9]{64}$/;

// Stable JSON for the JSON-only manifests produced by the release tools.
function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  return JSON.stringify(v);
}
function message(manifest) {
  const { signature, ...body } = manifest;
  return Buffer.from('Haze signed manifest v1\n' + canonical(body));
}
function verify(manifest, purpose, key = publicKey) {
  try {
    return !!manifest && manifest.purpose === purpose && typeof manifest.signature === 'string' &&
      /^[A-Za-z0-9+/]{86}==$/.test(manifest.signature) &&
      crypto.verify(null, message(manifest), key, Buffer.from(manifest.signature, 'base64'));
  } catch { return false; }
}
function installerUrl(version, url) {
  if (!VERSION.test(String(version))) return false;
  try {
    const u = new URL(url);
    const prefix = '/imnotfisy/Haze/releases/download/v' + version + '/';
    const name = u.pathname.slice(prefix.length);
    return u.protocol === 'https:' && u.hostname === 'github.com' && !u.port && !u.username && !u.password &&
      !u.search && !u.hash && u.pathname.startsWith(prefix) &&
      [`Haze.Setup.${version}.exe`, `SteamLite.Setup.${version}.exe`].includes(name);
  } catch { return false; }
}
function validInstaller(m) {
  return verify(m, 'installer') && installerUrl(m.version, m.downloadUrl) &&
    SHA256.test(m.sha256) && Number.isSafeInteger(m.size) && m.size > 0 && m.size <= 1024 ** 3;
}
module.exports = { canonical, message, verify, installerUrl, validInstaller, VERSION, SHA256 };
