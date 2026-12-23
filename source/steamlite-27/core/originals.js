'use strict';
// Haze Originals are curated releases. Nothing is downloaded or run until the user chooses Install or Update.
const fs = require('fs'), fsp = fs.promises, path = require('path'), crypto = require('crypto');
const { spawn } = require('child_process');
const { Readable, Transform } = require('stream');
const { pipeline } = require('stream/promises');
const store = require('./store'), plat = require('./platform');
const catalog = require('./originals-catalog.json');
const raw = 'https://raw.githubusercontent.com/imnotfisy/CinderTether-Reforged/main/';
const root = path.join(store.userData, 'originals');
const slot = path.join(root, catalog.id);
const exeName = 'CinderTether-Reforged.exe';
let manifest = catalog, checkedAt = 0, checking = null, job = null, progress = null, online = false;
let notify = () => {};
const setEmit = (fn) => { notify = fn; };
const id = 'original:' + catalog.id;
function valid(m) {
  if (!m || !/^\d+\.\d+\.\d+$/.test(m.version) || m.platform !== 'windows-x64' ||
      !/^[a-f0-9]{64}$/i.test(m.sha256 || '') || !Number.isSafeInteger(m.size_bytes) ||
      m.size_bytes < 1 || m.size_bytes > 1024 ** 3) return false;
  try {
    const u = new URL(m.download_url);
    return u.protocol === 'https:' && u.hostname === 'github.com' && !u.username && !u.password &&
      u.pathname.toLowerCase().startsWith('/imnotfisy/cindertether-reforged/releases/download/') &&
      /\.zip$/i.test(u.pathname) && !u.search && !u.hash;
  } catch { return false; }
}
function compare(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1;
  return 0;
}
function installed() {
  try {
    const m = JSON.parse(fs.readFileSync(path.join(slot, 'installed.json'), 'utf8'));
    const exePath = path.join(slot, 'game', exeName);
    return /^\d+\.\d+\.\d+$/.test(m.version) && fs.statSync(exePath).isFile() ? { version: m.version, exePath } : null;
  } catch { return null; }
}
async function check(force = false) {
  if (checking) return checking;
  if (!force && Date.now() - checkedAt < 15 * 60 * 1000) return manifest;
  checkedAt = Date.now();
  checking = (async () => {
    online = false;
    for (const file of ['steam%20artwork/version.json', 'version.json']) {
      try {
        const r = await fetch(raw + file, { signal: AbortSignal.timeout(10000), cache: 'no-store' });
        if (!r.ok) continue;
        const m = await r.json();
        if (!valid(m)) continue;
        online = true;
        const changed = JSON.stringify(m) !== JSON.stringify(manifest);
        manifest = m;
        if (changed) notify('originals:catalogChanged');
        return manifest;
      } catch { /* Keep the bundled or last known manifest when offline. */ }
    }
    return manifest;
  })().finally(() => { checking = null; });
  return checking;
}
function games() {
  void check();
  const local = installed();
  return [{ id, name: catalog.name, original: true, owner: catalog.owner, installed: !!local,
    exePath: local ? local.exePath : '', version: local ? local.version : '',
    latestVersion: manifest.version, updateAvailable: !!local && compare(manifest.version, local.version) > 0,
    repository: catalog.repository, cover: '/originals/cinder-tether/poster.png',
    banner: '/originals/cinder-tether/banner.png', steamMinutes: 0, lastPlayed: 0 }];
}
function report(phase, percent, error = '') {
  progress = { id, phase, percent, error };
  notify('originals:progress', progress);
}
async function download(m, file) {
  const r = await fetch(m.download_url, { signal: AbortSignal.timeout(30 * 60 * 1000) });
  if (!r.ok || !r.body) throw new Error('The release download failed (' + r.status + ').');
  let received = 0, last = 0;
  const hash = crypto.createHash('sha256');
  const meter = new Transform({ transform(chunk, enc, cb) {
    received += chunk.length;
    if (received > m.size_bytes) return cb(new Error('Download exceeds the declared size.'));
    hash.update(chunk);
    if (Date.now() - last > 200) { last = Date.now(); report('downloading', Math.floor(received / m.size_bytes * 100)); }
    cb(null, chunk);
  } });
  await pipeline(Readable.fromWeb(r.body), meter, fs.createWriteStream(file, { flags: 'wx' }));
  if (received !== m.size_bytes || hash.digest('hex') !== m.sha256.toLowerCase()) throw new Error('The download failed its integrity check.');
}
function extract(archive, destination) {
  return new Promise((resolve, reject) => {
    const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
      '-File', path.join(__dirname, 'originals-extract.ps1'), '-Archive', archive, '-Destination', destination],
      { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    child.stderr.on('data', (b) => { if (err.length < 4096) err += b.toString(); });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolve() : reject(new Error('Could not extract the release. ' + err.slice(0, 500))));
  });
}
async function perform() {
  if (!plat.WIN || process.arch !== 'x64') throw new Error('This release requires Windows x64.');
  const m = await check(true);
  if (!valid(m)) throw new Error('The release manifest is invalid.');
  const local = installed();
  if (local && compare(m.version, local.version) <= 0) throw new Error('This game is already up to date.');
  await fsp.mkdir(root, { recursive: true });
  const stage = await fsp.mkdtemp(path.join(root, '.cinder-stage-'));
  const archive = path.join(stage, 'release.zip'), unpack = path.join(stage, 'unpacked');
  let backup = '';
  try {
    report('downloading', 0);
    await download(m, archive);
    report('extracting', 100);
    await extract(archive, unpack);
    // Releases can place the executable at the root or inside one top-level folder.
    let gameDir = unpack;
    if (!fs.existsSync(path.join(gameDir, exeName))) {
      const dirs = (await fsp.readdir(unpack, { withFileTypes: true })).filter((e) => e.isDirectory());
      if (dirs.length !== 1) throw new Error('The archive does not contain the expected game folder.');
      gameDir = path.join(unpack, dirs[0].name);
    }
    if (!fs.existsSync(path.join(gameDir, exeName))) throw new Error('The game executable is missing.');
    const next = path.join(stage, 'next');
    await fsp.mkdir(next);
    await fsp.rename(gameDir, path.join(next, 'game'));
    await fsp.writeFile(path.join(next, 'installed.json'), JSON.stringify({ version: m.version }));
    if (fs.existsSync(slot)) {
      backup = slot + '.backup-' + crypto.randomUUID();
      await fsp.rename(slot, backup);
    }
    try { await fsp.rename(next, slot); }
    catch (e) { if (backup) { await fsp.rename(backup, slot); backup = ''; } throw e; }
    // Keep the previous version as a recovery copy when updating.
    report('complete', 100);
    notify('originals:catalogChanged');
  } finally {
    await fsp.rm(stage, { recursive: true, force: true }).catch(() => {});
  }
}
function install(gameId, running) {
  if (gameId !== id) return { ok: false, error: 'Unknown original.' };
  if (job) return { ok: false, error: 'An installation is already running.' };
  if (running) return { ok: false, error: 'Close the running game before installing or updating.' };
  report('checking', 0);
  job = perform().catch((e) => report('error', 0, e.message || 'Installation failed.')).finally(() => { job = null; });
  return { ok: true };
}
const status = () => progress;
const busy = () => !!job;
const refreshTimer = setInterval(() => { void check(); }, 15 * 60 * 1000);
refreshTimer.unref();
module.exports = { games, installed, install, status, busy, setEmit, check, compare, valid, id, isOnline: () => online };
