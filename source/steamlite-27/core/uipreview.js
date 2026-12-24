'use strict';
// UI preview bundles run with the app bridge available, so only independently
// signed manifests may install or load them.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const store = require('./store'), signed = require('./signed-release');
const BASE = 'https://raw.githubusercontent.com/imnotfisy/Haze/main/ui-preview/';
const NAME_RX = /^(preview\.js|preview\.css)$/;
const MAX_TOTAL = 12 * 1024 * 1024;
const dir = () => path.join(store.userData, 'ui-preview');
const localDir = () => process.env.SL_UIPREVIEW_DIR || '';

async function collect(response) {
  const limit = response.url && response.url.endsWith('manifest.json') ? 256 * 1024 : MAX_TOTAL;
  const chunks = []; let size = 0;
  if (!response.body) throw new Error('Preview response has no body.');
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > limit) throw new Error('Preview response is too large.');
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks, size);
}
async function get(name) {
  if (localDir()) {
    const p = path.join(localDir(), name), st = fs.statSync(p);
    if (st.size > (name === 'manifest.json' ? 256 * 1024 : MAX_TOTAL)) throw new Error('Preview file is too large.');
    return fs.readFileSync(p);
  }
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
  try {
    const r = await fetch(BASE + encodeURIComponent(name), { signal: ctl.signal, redirect: 'manual' });
    if (r.status >= 300 && r.status < 400) {
      const next = new URL(r.headers.get('location') || '', BASE);
      if (next.protocol !== 'https:' || next.hostname !== 'raw.githubusercontent.com' || !next.pathname.startsWith('/imnotfisy/Haze/')) throw new Error('Preview redirect was refused.');
      const rr = await fetch(next, { signal: ctl.signal, redirect: 'error' });
      if (!rr.ok) throw new Error('HTTP ' + rr.status);
      return collect(rr);
    }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const len = Number(r.headers.get('content-length') || 0), limit = name === 'manifest.json' ? 256 * 1024 : MAX_TOTAL;
    if (len > limit) throw new Error('Preview file is too large.');
    return collect(r);
  } finally { clearTimeout(t); }
}
function readManifest(folder) {
  try {
    const m = JSON.parse(fs.readFileSync(path.join(folder, 'manifest.json'), 'utf8'));
    if (!signed.verify(m, 'ui-preview') || !signed.VERSION.test(String(m.version)) || !Array.isArray(m.files) || !m.files.length || m.files.length > 2) return null;
    const names = new Set();
    let total = 0;
    for (const f of m.files) {
      if (!NAME_RX.test(String(f.name)) || names.has(f.name) || !signed.SHA256.test(String(f.sha256)) || !Number.isSafeInteger(f.size) || f.size < 0) return null;
      names.add(f.name); total += f.size;
      const p = path.join(folder, f.name);
      if (!fs.existsSync(p)) return null;
      const b = fs.readFileSync(p);
      if (b.length !== f.size || crypto.createHash('sha256').update(b).digest('hex') !== f.sha256) return null;
    }
    return names.has('preview.js') && total <= MAX_TOTAL && total === m.size ? m : null;
  } catch { return null; }
}
function installed() { return readManifest(dir()); }
function status() {
  const m = installed();
  return { installed: m ? { version: String(m.version), size: Number(m.size) || 0 } : null, enabled: !!m && !!store.get('uiPreview', false), local: !!localDir() };
}
async function available() {
  try {
    const m = JSON.parse((await get('manifest.json')).toString('utf8'));
    if (!signed.verify(m, 'ui-preview') || !signed.VERSION.test(String(m.version)) || !Array.isArray(m.files)) throw new Error('signature');
    return { ok: true, version: String(m.version), size: Number(m.size) || 0 };
  } catch { return { ok: false, error: localDir() ? 'The preview folder is missing or its signature is invalid.' : 'No trusted preview is available.' }; }
}
async function download() {
  let m;
  try { m = JSON.parse((await get('manifest.json')).toString('utf8')); }
  catch { return { ok: false, error: 'The preview manifest could not be read.' }; }
  if (!signed.verify(m, 'ui-preview') || !signed.VERSION.test(String(m.version)) || !Array.isArray(m.files) || !m.files.some(f => f.name === 'preview.js')) return { ok: false, error: 'The preview signature is invalid.' };
  const tmp = dir() + '.new'; fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  let total = 0; const names = new Set();
  try {
    if (m.files.length > 2) throw new Error('Too many files in preview.');
    for (const f of m.files) {
      if (!NAME_RX.test(String(f.name)) || names.has(f.name) || !signed.SHA256.test(String(f.sha256)) || !Number.isSafeInteger(f.size) || f.size < 0) throw new Error('Invalid signed preview file list.');
      names.add(f.name);
      const buf = await get(f.name); total += buf.length;
      if (buf.length !== f.size || total > MAX_TOTAL || crypto.createHash('sha256').update(buf).digest('hex') !== f.sha256) throw new Error('A downloaded file failed its signed integrity check.');
      fs.writeFileSync(path.join(tmp, f.name), buf);
    }
    if (total !== m.size || !names.has('preview.js')) throw new Error('Signed preview size does not match.');
    fs.writeFileSync(path.join(tmp, 'manifest.json'), JSON.stringify(m));
    fs.rmSync(dir(), { recursive: true, force: true }); fs.renameSync(tmp, dir());
  } catch (e) { fs.rmSync(tmp, { recursive: true, force: true }); return { ok: false, error: e.message }; }
  return { ok: true, version: String(m.version), size: total };
}
function set(on) {
  if (on && !installed()) return { ok: false, error: 'Preview signature or file integrity check failed. Download a trusted preview first.' };
  store.set('uiPreview', !!on); return { ok: true };
}
function remove() { store.set('uiPreview', false); fs.rmSync(dir(), { recursive: true, force: true }); return { ok: true }; }
function load() {
  if (!store.get('uiPreview', false)) return null;
  const m = installed(); if (!m) { store.set('uiPreview', false); return null; }
  try {
    const files = Object.fromEntries(m.files.map(f => [f.name, fs.readFileSync(path.join(dir(), f.name), 'utf8')]));
    return { version: String(m.version), js: files['preview.js'], css: files['preview.css'] || '' };
  } catch { store.set('uiPreview', false); return null; }
}
function failed(msg) { store.set('uiPreview', false); store.set('uiPreviewError', String(msg || '').slice(0, 300)); return { ok: true }; }
module.exports = { status, available, download, set, remove, load, failed };
