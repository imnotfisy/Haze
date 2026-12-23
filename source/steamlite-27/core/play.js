'use strict';
// Starting a game and counting the time it runs. One game at a time.
//  - a Steam game: Steam itself says which game is running (its own record), so a game that starts through a launcher, or is started from
//    Steam without Haze, is still followed. A game started outside Haze is picked up on its own.
//  - a game added by hand: followed by its program, and by anything else that is running from the game's folder (launchers start the real game
//    from another .exe), and the game only counts as closed after it has been gone for a short while.
const fs = require('fs'), path = require('path');
const steam = require('./steam');
const store = require('./store'), lib = require('./library'), plat = require('./platform');

let current = null, emit = () => { }, readProcesses, checkingOutside = false;
const setProcessReader = read => { readProcesses = read; };
const setEmit = (fn) => { emit = fn; };
const parseArgs = (s) => (String(s || '').match(/(?:[^\s"]+|"[^"]*")+/g) || []).map((a) => a.replace(/^"(.*)"$/, '$1'));
const lc = (s) => String(s || '').toLowerCase();

// Games with an anti-cheat start through a small launcher that quits again, so a game only counts as closed after it has been gone for a while.
const hasAntiCheat = (dir) => { try { return fs.readdirSync(dir).some((f) => /easyanticheat|start_protected_game|^be(client|service)|battleye/i.test(f)); } catch (e) { return false; } };
function exeNames(dir, depth = 0, out = new Set()) {
  try {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isFile() && plat.isGameProgram(e.name, path.join(dir, e.name))) out.add(e.name);
      else if (e.isDirectory() && depth < 3 && !/^(_commonredist|redist|redistributables|easyanticheat.*)$/i.test(e.name)) exeNames(path.join(dir, e.name), depth + 1, out);
    }
  } catch (e) { }
  return out;
}

// every running program with its full path (null when the list could not be read, which never counts as "the game closed")
const listProcs = () => plat.listProcs();
// a folder that belongs to one game (not Windows, not a whole "Program Files", not a user's home folder), so everything running from it is that game
function gameFolder(exe) {
  const dir = path.dirname(exe), d = lc(dir), parts = d.split(path.sep).filter(Boolean);
  const bad = plat.badFolders();
  if (parts.length < 3 || bad.some((b) => d === b || d === b + path.sep) || plat.badPrefixes().some((b) => d.startsWith(b + path.sep))) return '';
  return d;
}
const matcher = (exe, dirKey) => { const e = lc(exe), base = lc(path.basename(exe)); return (p) => { const x = lc(p); return x === e || x.endsWith(path.sep + base) || (dirKey && x.startsWith(dirKey + path.sep)); }; };

async function matchingPids(t) {
  if (readProcesses) {
    try {
      const pids = await readProcesses(t.folderOnly ? '' : t.exe, t.folderOnly || gameFolder(t.exe));
      if (Array.isArray(pids)) return pids;
    } catch { /* Older hosts use the platform fallback. */ }
    readProcesses = null;
  }
  const ps = await listProcs();
  if (!ps || !t.match) return null;
  return ps.filter(p => t.match(p.path) || (p.cmd && t.exe && lc(p.cmd).includes(lc(path.basename(t.exe))))).map(p => p.pid);
}

function begin(id, name, g, exe, extra = {}) {
  const dir = g && g.installdir ? path.join(g.commonPath, g.installdir) : '';
  const t = current = Object.assign({ owner:steam.current().steamId, id, name, exe, dir, byRegistry: !exe && /^\d+$/.test(id), started: 0, launchedAt: Date.now(), lastAlive: Date.now(), grace: hasAntiCheat(dir) ? 90000 : 12000, stopAt: 0, pids: [], external: false, match: exe ? matcher(exe, gameFolder(exe)) : null }, extra);
  emit('game:state', { id, status: t.external ? 'running' : 'starting', since: t.external ? Date.now() : undefined, steam: !!t.steamStarting });
  if (t.external) { t.started = Date.now(); }
  t.timer = setInterval(async () => {
    if (t.polling) return;
    t.polling = true;
    try { await tick(t); }
    catch (error) { console.warn('Game tracking check failed', error.message); }
    finally { t.polling = false; }
  }, 2500);
  return t;
}
async function tick(t) {
  if (current !== t) return;
  let alive = false, readOk = true;
  if (t.byRegistry) alive = (await lib.runningAppId()) === t.id;
  else {
    const pids = await matchingPids(t);
    if (pids === null) readOk = false;
    else { t.pids = pids; alive = pids.length > 0; }
  }
  if (current !== t) return;
  if (alive) t.lastAlive = Date.now();
  if (alive && !t.started) {
    const owner = t.byRegistry ? await plat.steamUserId() : null;
    if (current !== t || t.started) return;
    t.owner = owner || t.owner;
    t.started = t.lastAlive;
    emit('game:state', { id: t.id, status: 'running', since: t.started });
  }
  else if (!alive && t.started) { if ((t.stopAt && Date.now() - t.stopAt > 15000) || (readOk && Date.now() - t.lastAlive >= t.grace)) finish(t); }
  else if (!alive && !t.started && Date.now() - t.launchedAt > 5 * 60 * 1000) finish(t);       // it never started
}

// an Epic game: through the Epic launcher when it is there (it signs the game in), otherwise the game's own file
function launchEpic(g, cfg, exe, args) {
  const epic = require('./epic');
  if (!g.installed) return { ok: false, error: 'That game is not installed. Install it first.' };
  try {
    if (!cfg.exePath && g.epicVia === 'legendary') { if (!epic.launch(g)) throw new Error('The Epic add-on is missing.'); }
    else if (!cfg.exePath && epic.launcherInstalled() && g.epicNs) epic.openUri(epic.appUri(g, 'launch'));
    else if (exe) plat.runProgram(exe, args, !!cfg.admin);
    else return { ok: false, error: 'The game file was not found. Pick it again in the game settings.' };
  } catch (e) { return { ok: false, error: 'Could not start the game: ' + e.message }; }
  begin(g.id, g.name, g, exe || g.exePath, {});
  return { ok: true, steamStarting: false };
}
// a game from Riot Games, Battle.net or the Xbox app: the launcher starts it (it signs the game in); the game's own file is the back-up
function launchFromLauncher(g, cfg, exe, args) {
  const launchers = require('./launchers');
  try {
    if (cfg.exePath && exe) plat.runProgram(exe, args, !!cfg.admin);          // the user picked a file in the game's settings
    else if (!launchers.launch(g)) { if (exe) plat.runProgram(exe, args, !!cfg.admin); else return { ok: false, error: 'The ' + (g.launcherName || 'game') + ' launcher was not found. Install it, or pick the game file in the game settings.' }; }
  } catch (e) { return { ok: false, error: 'Could not start the game: ' + e.message }; }
  const key = lc(g.folder || '').replace(/[\\/]+$/, '');
  begin(g.id, g.name, g, exe, { folderOnly: key, dir: g.folder || '', grace: 45000, match: (p) => !!key && lc(p).startsWith(key + path.sep) });      // it counts as running while anything from its folder runs
  return { ok: true, steamStarting: false };
}
async function launch({ id, name }) {
  id = String(id);
  if (current) return { ok: false, error: 'Another game is already running.' };
  const games = (await lib.get()).games, g = games.find((x) => x.id === id);
  if (!g) return { ok: false, error: 'That game is not in your library.' };
  if (g.original && require('./originals').busy()) return { ok: false, error: 'Wait for the installation to finish.' };
  const cfg = store.get('gameConfigs', {})[id] || {}, exe = cfg.exePath && fs.existsSync(cfg.exePath) ? cfg.exePath : (g.exePath && fs.existsSync(g.exePath) ? g.exePath : '');
  if (cfg.exePath && !exe && /^\d+$/.test(id)) {
    return { ok:false, error:'Direct launch file missing. Choose another executable or switch back to Steam in Launch options.' };
  }
  const args = parseArgs(cfg.args);
  if (g.original && !exe) return { ok: false, error: 'Install this original before playing.' };
  if (g.epic) return launchEpic(g, cfg, exe, args);
  if (g.launcher) return launchFromLauncher(g, cfg, exe, args);
  if (g.nonSteam && !exe) return { ok: false, error: 'The game file was not found. Pick it again in the game settings.' };
  let steamDown = false;
  try {
    if (!exe) steamDown = !(await lib.steamRunning());
    if (exe) plat.runProgram(exe, args, !!cfg.admin);
    else await plat.startSteam(['-applaunch', id, ...args]);       // -silent: Steam starts in the background, -applaunch hands the game over with its launch options
  } catch (e) { return { ok: false, error: 'Could not start the game: ' + e.message }; }
  begin(id, name || g.name, g, exe, steamDown ? { steamStarting: true } : {});
  return { ok: true, steamStarting: steamDown };
}

function finish(t) {
  clearInterval(t.timer); if (current === t) current = null;
  // the session ends when the game was last seen running, not when it was noticed to be gone (that includes the grace period)
  const seconds = t.started ? Math.max(0, Math.floor((t.lastAlive - t.started) / 1000)) : 0;
  const entry = seconds >= 5 && steam.recordSession(t.owner, t, seconds);
  // A late stop must clear the running indicator without updating a different user's game.
  if (entry && t.owner === steam.current().steamId) {
    emit('game:state', { id:t.id, name:t.name, status:'stopped', steamId:t.owner, seconds, telemetry:entry });
  } else emit('game:state', { id:t.id, name:t.name, status:'stopped', seconds:0 });
}

function stop(id) {
  const t = current; if (!t || t.id !== String(id)) return false;
  t.stopAt = Date.now();
  if (t.pids.length) t.pids.forEach((p) => plat.killPid(p));
  else if (t.started && t.dir) for (const n of exeNames(t.dir)) plat.killName(n);
  else finish(t);
  return true;
}
const running = () => (current ? { id: current.id, name: current.name, since: current.started, starting: !current.started } : null);

// a Steam game that was started some other way (from Steam itself, a desktop shortcut) is noticed and its time counted too
async function watchOutside() {
  if (current) return;
  const id = await lib.runningAppId(); if (!id || id === '0') return;
  const g = await lib.runningGame(id);
  if (!g || current) return;
  const owner = await plat.steamUserId() || steam.current().steamId;
  if (await lib.runningAppId() !== id || current) return;
  begin(id, g.name, g, '', { external:true, owner });
}
setInterval(async () => {
  if (current || checkingOutside) return;
  checkingOutside = true;
  try { await watchOutside(); }
  catch { /* A transient Steam read failure can be retried on the next tick. */ }
  finally { checkingOutside = false; }
}, 6000).unref();

module.exports = { launch, stop, running, setEmit, setProcessReader };
