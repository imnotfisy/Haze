'use strict';
// Read only the identity fields needed to select an account already saved by Steam.
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFile } = require('node:child_process');
const plat = require('./platform');
const launch = require('./launch-steam');
const { setTimeout: wait } = require('node:timers/promises');
const SID = /^7656119\d{10}$/;
const reg = (args) => new Promise((resolve, reject) => execFile('reg.exe', args, { windowsHide: true, timeout: 5000 }, (e, out) => e ? reject(e) : resolve(out)));

function savedAccounts(text) {
  if (typeof text !== 'string' || text.length > 1048576) return [];
  const tokens = [...text.matchAll(/"(?:\\.|[^"\\])*"|[{}]/g)].map(m => m[0]);
  const decode = t => t.slice(1, -1).replace(/\\(["\\])/g, '$1');
  let pos = 0;
  function object(depth) {
    if (depth > 12) throw Error('Invalid VDF');
    const o = Object.create(null);
    while (pos < tokens.length) {
      const k = tokens[pos++];
      if (k === '}') return o;
      if (!k.startsWith('"') || pos >= tokens.length) throw Error('Invalid VDF');
      const v = tokens[pos++];
      o[decode(k)] = v === '{' ? object(depth + 1) : v.startsWith('"') ? decode(v) : (() => { throw Error('Invalid VDF'); })();
    }
    if (depth) throw Error('Invalid VDF');
    return o;
  }
  try {
    const users = object(0).users || {};
    return Object.entries(users).filter(([id, u]) => SID.test(id) && u && typeof u === 'object' && typeof u.AccountName === 'string' && /^[a-zA-Z0-9_]{1,64}$/.test(u.AccountName))
      .map(([steamId, u]) => ({ steamId, accountName: u.AccountName, name: typeof u.PersonaName === 'string' ? u.PersonaName.slice(0, 100) : u.AccountName }));
  } catch { return []; }
}
async function readAccounts() {
  if (!plat.WIN) return [];
  try {
    const file = path.join(await plat.steamPath(), 'config', 'loginusers.vdf');
    const stat = await fs.stat(file);
    if (stat.size > 1048576) return [];
    return savedAccounts(await fs.readFile(file, 'utf8'));
  } catch { return []; }
}
let switching = false;
async function useAccount(id) {
  if (!plat.WIN) return { ok: false, error: 'Steam switching is currently available on Windows.' };
  if (switching) return { ok: false, error: 'A Steam switch is already in progress.' };
  if (!SID.test(String(id))) return { ok: false, error: 'Invalid Steam account.' };
  switching = true;
  try {
    const user = (await readAccounts()).find(x => x.steamId === id);
    if (!user) return { ok: false, error: 'This account is not saved in Steam on this PC. Sign in through Steam first.' };
    if (await plat.steamUserId() === id) return { ok: true, already: true };
    if ((await plat.runningAppId()) !== '0') return { ok: false, error: 'Close the running Steam game before switching accounts.' };
    const exe = await plat.steamExe();
    if (!(await fs.stat(exe).catch(() => null))?.isFile()) return { ok: false, error: 'Steam could not be found.' };
    if (await plat.steamRunning()) {
      await launch(exe, ['-shutdown'], true);
      let stopped = false;
      for (let i = 0; i < 45; i++) { await wait(1000); if (!(await plat.steamRunning())) { stopped = true; break; } }
      if (!stopped) return { ok: false, error: 'Steam did not close. Close it manually and try again.' };
    }
    // Tell Steam which remembered account to open. Never read or supply a password.
    const key = 'HKCU\\Software\\Valve\\Steam';
    const prior = await reg(['query', key, '/v', 'AutoLoginUser']).catch(() => '');
    const previous = /AutoLoginUser\s+REG_SZ\s+([^\r\n]*)/.exec(prior)?.[1]?.trim();
    await reg(['add', key, '/v', 'AutoLoginUser', '/t', 'REG_SZ', '/d', user.accountName, '/f']);
    // Use Steam's own silent startup. Focus changes must never control its windows.
    try { await plat.startSteam(['-login', user.accountName]); }
    catch (e) {
      if (previous !== undefined) await reg(['add', key, '/v', 'AutoLoginUser', '/t', 'REG_SZ', '/d', previous, '/f']).catch(() => {});
      else await reg(['delete', key, '/v', 'AutoLoginUser', '/f']).catch(() => {});
      throw e;
    }
    return { ok: true };
  } catch { return { ok: false, error: 'Steam could not be restarted. Open Steam and sign in, then try again.' }; }
  finally { switching = false; }
}
module.exports = { savedAccounts, readAccounts, useAccount };
