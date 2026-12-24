'use strict';
// Finding, downloading and installing a new Haze. Versions are year.month (26.11), with a patch number when needed (26.11.1).
const https = require('https'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const steam = require('./steam');
const signed = require('./signed-release');

const REPO = 'imnotfisy/Haze';
// numeric, part by part: 26.11 equals 26.11.0, and 26.11.1 is newer than both
function compare(a, b) {
  const nums = (v) => String(v).replace(/[.-]?beta.*$/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const x = nums(a), y = nums(b), ba0 = /beta/i.test(a), bb0 = /beta/i.test(b);
  // The betas 26.11.1 to 26.11.5 came before the stable 26.11, so the stable release is newer than all of them. A beta numbered 26.11.6 or higher came after it.
  if (ba0 !== bb0 && x[0] === y[0] && (x[1] || 0) === (y[1] || 0)) {
    const betaPatch = ba0 ? (x[2] || 0) : (y[2] || 0), finalPatch = ba0 ? (y[2] || 0) : (x[2] || 0), betaIsNewer = betaPatch > 5 && betaPatch > finalPatch;
    return ba0 ? (betaIsNewer ? 1 : -1) : (betaIsNewer ? -1 : 1);
  }
  for (let i = 0; i < Math.max(x.length, y.length, 3); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1; }
  const ba = /beta/i.test(a), bb = /beta/i.test(b);
  if (ba && bb) {
    const n = v => Number((String(v).match(/beta[.-]?(\d+)/i) || [])[1] || 0);
    return Math.sign(n(a) - n(b));
  }
  return ba === bb ? 0 : ba ? -1 : 1;     // the final release is newer than its beta
}

let info = null, installer = null, installerArg = '--update';
// one manifest from the repository (the raw file, then the GitHub API as a fallback)
async function manifest(file) {
  for (const u of [`https://raw.githubusercontent.com/${REPO}/refs/heads/main/${file}`, `https://api.github.com/repos/${REPO}/contents/${file}?ref=main`]) {
    try {
      const data = await steam.getJson(u, { cache: false, headers: u.includes('api.github') ? { Accept: 'application/vnd.github.raw+json' } : {} });
      if (signed.validInstaller(data)) return data;
    } catch (e) { }
  }
  return null;
}
// A beta build looks at both lists: the beta one (version-beta.json) and the final one (version.json), and takes the newer of the two,
// so a beta is offered the next beta and also the final release. A normal build only looks at version.json.
async function check(version, channel) {
  info = null;
  if (process.env.SL_MOCK === '1' && process.env.SL_UPDATE_TEST) {
    const d = JSON.parse(fs.readFileSync(process.env.SL_UPDATE_TEST, 'utf8'));
    info = { version: d.version, url: '', size: d.size, notes: d.notes || '' };
    return { ok: true, available: true, version: info.version, size: info.size, notes: info.notes };
  }
  const beta = channel ? channel === 'beta' : /beta/i.test(version);
  const lists = await Promise.all((beta ? ['version-beta.json', 'version.json'] : ['version.json']).map((f) => manifest(process.platform === 'win32' ? f : f.replace('version', 'version-linux'))));
  if (lists.every((d) => !d)) return { ok: false, error: 'Could not reach the update server.' };
  let best = null;
  for (const d of lists) if (d && d.version && compare(String(d.version), version) > 0 && (!best || compare(String(d.version), String(best.version)) > 0)) best = d;
  if (best) { info = best; return { ok: true, available: true, version: String(info.version), size: info.size, notes: String(info.notes || '').slice(0, 20000) }; }
  info = null; return { ok: true, available: false };
}

function download(url, dest, onProgress, depth = 0) {
  return new Promise((resolve, reject) => {
    if (!url.startsWith('https://') || depth > 5 || depth === 0 && !signed.installerUrl(info.version, url)) return reject(new Error('Installer URL is not trusted.'));
    https.get(url, { headers: { 'User-Agent': 'Haze' }, timeout: 120000 }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        let next;
        try { next = new URL(res.headers.location, url); } catch { return reject(new Error('Invalid redirect.')); }
        if (next.protocol !== 'https:' || !['github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com'].includes(next.hostname)) return reject(new Error('Installer redirect host is not trusted.'));
        return resolve(download(next.href, dest, onProgress, depth + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
      const total = parseInt(res.headers['content-length'] || '0', 10) || info.size;
      if (total && total !== info.size) { res.resume(); return reject(new Error('Installer size does not match its signed manifest.')); }
      let got = 0, last = -1; const hash = require('crypto').createHash('sha256');
      const out = fs.createWriteStream(dest);
      res.on('data', (c) => {
        got += c.length;
        if (got > info.size || got > 1024 ** 3) { res.destroy(new Error('Installer exceeds its signed size.')); return; }
        hash.update(c);
        if (total) { const p = Math.floor(got / total * 100); if (p !== last) { last = p; onProgress(p); } }
      });
      res.on('error', (e) => { out.destroy(); fs.rm(dest, () => reject(e)); });
      out.on('error', (e) => { res.destroy(); fs.rm(dest, () => reject(e)); });
      out.on('finish', () => {
        if (got !== info.size || hash.digest('hex') !== info.sha256) return fs.rm(dest, () => reject(new Error('Installer integrity check failed.')));
        resolve(got);
      });
      res.pipe(out);
    }).on('error', reject).on('timeout', function () { this.destroy(new Error('Download timed out')); });
  });
}

async function install(onProgress) {
  installerArg = '--update';
  if (!info) return { ok: false, error: 'There is no update to install.' };
  if (process.platform !== 'win32') return { ok: false, error: 'On Linux, download the new version from https://github.com/imnotfisy/SteamLite/releases and replace the AppImage.' };
  if (process.env.SL_MOCK === '1' && process.env.SL_UPDATE_TEST_EXE) { installer = process.env.SL_UPDATE_TEST_EXE; for (let p = 0; p <= 100; p += 25) { onProgress(p); await new Promise((r) => setTimeout(r, 150)); } return { ok: true }; }   // (test mode only)
  if (!signed.validInstaller(info)) return { ok: false, error: 'This update does not have a trusted signature.' };
  const url = info.downloadUrl;
  const dest = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'haze-update-')), `Haze.Setup.${info.version}.exe`);
  try {
    const size = await download(url, dest, onProgress);
    const head = Buffer.alloc(2); try { const fd = fs.openSync(dest, 'r'); fs.readSync(fd, head, 0, 2, 0); fs.closeSync(fd); } catch (e) { }
    if (size < 20 * 1048576 || head.toString() !== 'MZ') { try { fs.rmSync(path.dirname(dest), { recursive: true, force: true }); } catch (e) { } return { ok: false, error: 'The downloaded file looks wrong. Try again.' }; }
    installer = dest; return { ok: true };
  } catch (e) { try { fs.rmSync(path.dirname(dest), { recursive: true, force: true }); } catch { } return { ok: false, error: 'Download failed: ' + e.message }; }
}

// "Go back to stable" (from a beta): the newest stable installer is downloaded and started with --stable, which tells its Setup window it is a return to stable
async function goStable(onProgress) {
  if (process.platform !== 'win32') return { ok: false, error: 'On Linux, download the stable version from https://github.com/imnotfisy/SteamLite/releases.' };
  if (process.env.SL_MOCK === '1' && process.env.SL_UPDATE_TEST_EXE) { installer = process.env.SL_UPDATE_TEST_EXE; installerArg = '--stable'; for (let p = 0; p <= 100; p += 25) { onProgress(p); await new Promise((r) => setTimeout(r, 150)); } return { ok: true }; }   // (test mode only)
  const m = await manifest('version.json'); if (!m || !m.version) return { ok: false, error: 'Could not find the stable version. Check your connection.' };
  if (!signed.validInstaller(m)) return { ok: false, error: 'The stable update does not have a trusted signature.' };
  const v = String(m.version), url = m.downloadUrl;
  info = m;
  const dest = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'haze-update-')), `Haze.Setup.${v}.exe`);
  try {
    const size = await download(url, dest, onProgress);
    const head = Buffer.alloc(2); try { const fd = fs.openSync(dest, 'r'); fs.readSync(fd, head, 0, 2, 0); fs.closeSync(fd); } catch (e) { }
    if (size < 20 * 1048576 || head.toString() !== 'MZ') { try { fs.rmSync(path.dirname(dest), { recursive: true, force: true }); } catch (e) { } return { ok: false, error: 'The downloaded file looks wrong. Try again.' }; }
    installer = dest; installerArg = '--stable'; return { ok: true, version: v };
  } catch (e) { try { fs.rmSync(path.dirname(dest), { recursive: true, force: true }); } catch { } return { ok: false, error: 'Download failed: ' + e.message }; }
}

// the installer asks for permission (UAC), so it has to be started through the Windows shell, after this app has quit
function runInstaller() {
  if (!installer || !fs.existsSync(installer)) return false;
  if (process.env.SL_MOCK !== '1') {
    if (!info || !signed.validInstaller(info)) return false;
    try {
      const st = fs.statSync(installer);
      if (st.size !== info.size) return false;
      const hash = require('crypto').createHash('sha256'), fd = fs.openSync(installer, 'r'), chunk = Buffer.alloc(1024 * 1024);
      try { let n; while ((n = fs.readSync(fd, chunk, 0, chunk.length, null)) > 0) hash.update(chunk.subarray(0, n)); }
      finally { fs.closeSync(fd); }
      if (hash.digest('hex') !== info.sha256) return false;
    } catch { return false; }
  }
  // Haze quits, then PowerShell starts the already verified installer without a shell command string.
  const literal = installer.replace(/'/g, "''");
  const command = `$ErrorActionPreference='Stop'; Start-Sleep -Seconds 2; Start-Process -FilePath '${literal}' -ArgumentList '${installerArg}'`;
  try { spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command], { detached: true, stdio: 'ignore', windowsHide: true }).unref(); return true; } catch (e) { return false; }
}

const pending = () => (info ? String(info.version).replace(/[.-]?beta.*$/i, '').replace(/\.0$/, '') + (/beta/i.test(String(info.version)) ? '.beta' : '') : '');
module.exports = { compare, check, install, goStable, runInstaller, pending };
