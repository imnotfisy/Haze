'use strict';
// Other game launchers: the games installed through Riot Games, Battle.net and the Xbox app, shown next to the Steam games and started from Haze.
// Nothing is downloaded and nobody signs in: Haze only reads the files each launcher keeps about what is installed, and starts a game the way
// that launcher does (so the launcher signs the game in).
//
//   Riot Games   <ProgramData>\Riot Games\Metadata\<product>.<patchline>\*.product_settings.yaml   -> start: RiotClientServices.exe --launch-product=<product> --launch-patchline=live
//   Battle.net   <ProgramData>\Battle.net\Agent\product.db  (a protobuf file; the known default folders too)  -> start: Battle.net.exe --exec="launch <code>"
//   Xbox app     <drive>:\XboxGames\<game>\Content\appxmanifest.xml                                  -> start: explorer.exe shell:AppsFolder\<package family>!<app id>
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const store = require('./store');

const WIN = process.platform === 'win32';
const PD = () => process.env.ProgramData || 'C:\\ProgramData';
const PF86 = () => process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
const PF = () => process.env.ProgramFiles || 'C:\\Program Files';
const LAUNCHERS = { riot: 'Riot Games', battlenet: 'Battle.net', xbox: 'Xbox' };

// ---- which launchers are switched on (all of them by default: a launcher that is not installed simply has no games)
const read = () => Object.assign({ riot: true, battlenet: true, xbox: true }, store.get('launchers', {}));
const enabled = (id) => read()[id] !== false;
const readText = (f) => { try { return fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''); } catch (e) { return ''; } };
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch (e) { return false; } };
const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch (e) { return false; } };
const norm = (p) => String(p || '').replace(/\//g, '\\').replace(/\\+$/, '');
const unxml = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");

// ================= Riot Games =================
const RIOT = { valorant: 'VALORANT', league_of_legends: 'League of Legends', bacon: 'Legends of Runeterra', lion: '2XKO' };
function riotClient() {
  try { const j = JSON.parse(readText(path.join(PD(), 'Riot Games', 'RiotClientInstalls.json'))); const c = norm(j.rc_live || j.rc_default || ''); if (c && isFile(c)) return c; } catch (e) { }
  const d = 'C:\\Riot Games\\Riot Client\\RiotClientServices.exe'; return isFile(d) ? d : '';
}
// the text of one product_settings.yaml -> the folder the game is installed in
function riotFolder(yaml) {
  const m = /^\s*product_install_full_path:\s*["']?([^"'\r\n]+?)["']?\s*$/m.exec(yaml) || /^\s*product_install_root:\s*["']?([^"'\r\n]+?)["']?\s*$/m.exec(yaml);
  return m ? norm(m[1]) : '';
}
function riotGames() {
  const out = [], meta = path.join(PD(), 'Riot Games', 'Metadata'); let dirs = [];
  try { dirs = fs.readdirSync(meta); } catch (e) { return out; }
  for (const d of dirs) {
    const m = /^(.+)\.live$/.exec(d); if (!m || m[1] === 'riot_client') continue;       // the live game only: not the test servers, and not the Riot Client itself
    const folder = riotFolder(readText(path.join(meta, d, d + '.product_settings.yaml')));
    if (!folder || !isDir(folder)) continue;
    const product = m[1];
    out.push({ id: 'riot:' + product, name: RIOT[product] || product.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), launcher: 'riot', folder, key: product });
  }
  return out;
}

// ================= Battle.net =================
const BNET = {
  wow: ['World of Warcraft', 'Wow.exe'], wow_classic: ['World of Warcraft Classic', 'WowClassic.exe'], wow_classic_era: ['World of Warcraft Classic Era', 'WowClassic.exe'],
  d3: ['Diablo III', 'Diablo III64.exe'], fenris: ['Diablo IV', 'Diablo IV.exe'], pro: ['Overwatch 2', 'Overwatch.exe'], s2: ['StarCraft II', 'SC2Switcher.exe'],
  s1: ['StarCraft', 'StarCraft.exe'], scr: ['StarCraft Remastered', 'StarCraft.exe'], hs_beta: ['Hearthstone', 'Hearthstone.exe'], hero: ['Heroes of the Storm', 'HeroesSwitcher.exe'], w3: ['Warcraft III Reforged', 'Warcraft III.exe']
};
// the default folders Blizzard games install to (a back-up for when product.db cannot be read)
const BNET_FOLDERS = { wow: 'World of Warcraft\\_retail_', wow_classic: 'World of Warcraft\\_classic_', d3: 'Diablo III', fenris: 'Diablo IV', pro: 'Overwatch', s2: 'StarCraft II', hs_beta: 'Hearthstone', hero: 'Heroes of the Storm', w3: 'Warcraft III' };

// a very small protobuf reader: enough to walk the messages in product.db. Returns [{ f: field number, v: number | Buffer }].
function pbFields(buf) {
  const out = []; let i = 0;
  const varint = () => { let r = 0, s = 0; for (; ;) { if (i >= buf.length || s > 56) throw new Error('bad varint'); const b = buf[i++]; r += (b & 0x7f) * Math.pow(2, s); if (!(b & 0x80)) return r; s += 7; } };
  while (i < buf.length) {
    const key = varint(), f = Math.floor(key / 8), t = key & 7;
    if (t === 0) out.push({ f, v: varint() });
    else if (t === 2) { const n = varint(); if (i + n > buf.length) throw new Error('bad length'); out.push({ f, v: buf.subarray(i, i + n) }); i += n; }
    else if (t === 1) { out.push({ f, v: buf.subarray(i, i + 8) }); i += 8; }
    else if (t === 5) { out.push({ f, v: buf.subarray(i, i + 4) }); i += 4; }
    else throw new Error('bad wire type');
  }
  return out;
}
// product.db: Database { repeated ProductInstall = 1 }, ProductInstall { uid = 1, product_code = 2, settings = 3 { install_path = 1 } }
function parseProductDb(buf) {
  const out = []; let tops = [];
  try { tops = pbFields(buf); } catch (e) { return out; }          // a file that is not what we expect gives no games, never an error
  for (const top of tops) {
    if (top.f !== 1 || !Buffer.isBuffer(top.v)) continue;
    let code = '', folder = '';
    try {
      for (const x of pbFields(top.v)) {
        if (x.f === 2 && Buffer.isBuffer(x.v)) code = x.v.toString('utf8');
        else if (x.f === 3 && Buffer.isBuffer(x.v)) for (const s of pbFields(x.v)) if (s.f === 1 && Buffer.isBuffer(s.v)) folder = s.v.toString('utf8');
      }
    } catch (e) { continue; }
    if (code) out.push({ code, folder: norm(folder) });
  }
  return out;
}
function bnetClient() {
  for (const c of [path.join(PF86(), 'Battle.net', 'Battle.net.exe'), path.join(PF(), 'Battle.net', 'Battle.net.exe'), 'C:\\Program Files (x86)\\Battle.net\\Battle.net.exe']) if (isFile(c)) return c;
  return '';
}
function bnetGames() {
  const found = new Map();
  try { for (const p of parseProductDb(fs.readFileSync(path.join(PD(), 'Battle.net', 'Agent', 'product.db')))) if (p.folder && !/^(bna|agent)$/i.test(p.code)) found.set(p.code, p.folder); } catch (e) { }
  for (const [code, sub] of Object.entries(BNET_FOLDERS)) {
    if (found.has(code)) continue;
    for (const base of [PF86(), PF(), 'C:\\Program Files (x86)']) { const f = path.join(base, sub); if (isDir(f)) { found.set(code, f); break; } }
  }
  const out = [];
  for (const [code, folder] of found) {
    if (!isDir(folder)) continue;
    const k = BNET[code], base = folder.split('\\').filter(Boolean).pop() || code;
    out.push({ id: 'bnet:' + code, name: k ? k[0] : base.replace(/_/g, ' '), launcher: 'battlenet', folder, key: code, exe: k && isFile(path.join(folder, k[1])) ? path.join(folder, k[1]) : '' });
  }
  return out;
}

// ================= Xbox app =================
// the short code Windows puts after a package name (the "publisher id"): a hash of the publisher text, written in a 32-letter alphabet
function publisherId(publisher) {
  const h = crypto.createHash('sha256').update(Buffer.from(publisher, 'utf16le')).digest();
  let bits = ''; for (let i = 0; i < 8; i++) bits += h[i].toString(2).padStart(8, '0');
  bits += '0'; const A = '0123456789abcdefghjkmnpqrstvwxyz'; let s = '';
  for (let i = 0; i < 13; i++) s += A[parseInt(bits.substr(i * 5, 5), 2)];
  return s;
}
const attr = (tag, name) => { const m = new RegExp('\\b' + name + '\\s*=\\s*"([^"]*)"', 'i').exec(tag || ''); return m ? unxml(m[1]) : ''; };
// the manifest and the game config of one Xbox game -> what Haze needs
function parseXbox(manifest, config, folderName) {
  const ident = /<Identity\b[^>]*>/i.exec(manifest), app = /<Application\b[^>]*>/i.exec(manifest);
  const nm = attr(ident && ident[0], 'Name'), pub = attr(ident && ident[0], 'Publisher'), appId = attr(app && app[0], 'Id');
  if (!nm || !pub || !appId) return null;
  const sv = /<ShellVisuals\b[^>]*>/i.exec(config), vis = /<(?:uap:)?VisualElements\b[^>]*>/i.exec(manifest);
  let title = attr(sv && sv[0], 'DefaultDisplayName') || attr(vis && vis[0], 'DisplayName');
  if (!title || /^ms-resource:/i.test(title)) title = folderName;
  return { title, pfn: nm + '_' + publisherId(pub), appId, exe: attr(app && app[0], 'Executable') };
}
function xboxGames() {
  const out = [];
  for (let c = 67; c <= 90; c++) {
    const root = String.fromCharCode(c) + ':\\XboxGames';
    let dirs = []; try { dirs = fs.readdirSync(root); } catch (e) { continue; }
    for (const d of dirs) {
      const content = path.join(root, d, 'Content'), manifest = readText(path.join(content, 'appxmanifest.xml'));
      if (!manifest || !isFile(path.join(content, 'MicrosoftGame.config'))) continue;       // games only: the Xbox app's own apps do not have a game config
      const x = parseXbox(manifest, readText(path.join(content, 'MicrosoftGame.config')), d); if (!x) continue;
      out.push({ id: 'xbox:' + x.pfn, name: x.title, launcher: 'xbox', folder: content, key: x.pfn + '!' + x.appId, exe: x.exe && isFile(path.join(content, x.exe)) ? path.join(content, x.exe) : '' });
    }
  }
  return out;
}

// ================= what the library gets =================
let cache = { at: 0, list: [] };
function all() {
  if (!WIN) return [];
  if (Date.now() - cache.at < 4000) return cache.list;
  const list = [];
  for (const [id, fn] of [['riot', riotGames], ['battlenet', bnetGames], ['xbox', xboxGames]]) {
    if (!enabled(id)) continue;
    try { for (const g of fn()) list.push(g); } catch (e) { }
  }
  cache = { at: Date.now(), list };
  return list;
}
// a game the way the library lists it (a game from another launcher is shown like a game added by hand, plus where it came from)
const shape = (g) => ({ id: g.id, name: g.name, nonSteam: true, launcher: g.launcher, launcherName: LAUNCHERS[g.launcher], installed: true, exePath: g.exe || '', folder: g.folder, launchKey: g.key, cover: '', size: 0, steamMinutes: 0, lastPlayed: 0 });
const games = () => all().map(shape);
const find = (id) => games().find((g) => g.id === String(id));

// the state the window shows in Settings
function status() {
  const rc = WIN ? riotClient() : '', bc = WIN ? bnetClient() : '';
  const xb = WIN && (() => { for (let c = 67; c <= 90; c++) if (isDir(String.fromCharCode(c) + ':\\XboxGames')) return true; return false; })();
  const count = (l) => games().filter((g) => g.launcher === l).length;
  return { supported: WIN, list: [
    { id: 'riot', name: LAUNCHERS.riot, on: enabled('riot'), found: !!rc || fs.existsSync(path.join(PD(), 'Riot Games', 'Metadata')), games: count('riot') },
    { id: 'battlenet', name: LAUNCHERS.battlenet, on: enabled('battlenet'), found: !!bc || fs.existsSync(path.join(PD(), 'Battle.net', 'Agent')), games: count('battlenet') },
    { id: 'xbox', name: LAUNCHERS.xbox, on: enabled('xbox'), found: !!xb, games: count('xbox') }
  ] };
}
function enable(id, on) {
  if (!LAUNCHERS[id]) return status();
  store.set('launchers', Object.assign(read(), { [id]: !!on })); cache.at = 0; return status();
}

// ================= starting a game =================
const run = (exe, args, opts) => { const c = spawn(exe, args, Object.assign({ detached: true, stdio: 'ignore', windowsHide: false }, opts || {})); c.on('error', () => { }); c.unref(); };
// -> true when a launcher was asked to start it; false when Haze has to start the game's own file instead
function launch(g) {
  if (!WIN) return false;
  if (g.launcher === 'riot') { const c = riotClient(); if (!c) return false; run(c, ['--launch-product=' + g.launchKey, '--launch-patchline=live']); return true; }
  if (g.launcher === 'battlenet') { const c = bnetClient(); if (!c) return false; run(c, ['--exec=launch ' + g.launchKey]); return true; }
  if (g.launcher === 'xbox') { run('explorer.exe', ['shell:AppsFolder\\' + g.launchKey]); return true; }
  return false;
}

module.exports = { games, find, status, enable, launch, parseProductDb, riotFolder, parseXbox, publisherId, pbFields, LAUNCHERS };
