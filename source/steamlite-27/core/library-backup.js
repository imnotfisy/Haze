'use strict';
const fs = require('fs'), path = require('path');
const FORMAT = 'steamlite-library-backup';
const keys = ['favorites', 'hiddenGames', 'collections', 'gameNotes'];
const enums = { startPage: ['home','library','last'], theme: ['default','purple','gta6','xmas','discord'], uiScale: ['small','normal','large','larger'], soundVolume: ['low','medium','high'], defaultSort: ['name','played','recent','installed','size'] };
const obj = v => v && typeof v === 'object' && !Array.isArray(v);
const id = v => typeof v === 'string' && /^(?:[\w-]+:)?[\w-]{1,80}$/.test(v);
function clean(data, prefs) {
  if (!obj(data) || data.format !== FORMAT || data.schema !== 1 || !obj(data.library)) throw new Error('This is not a supported Haze backup.');
  const l = data.library, p = {};
  if (!Array.isArray(l.favorites) || !Array.isArray(l.hiddenGames) || !obj(l.collections) || !obj(l.gameNotes)) throw new Error('The backup is incomplete.');
  for (const [k, def] of Object.entries(prefs)) {
    const v = data.preferences?.[k];
    if (typeof def === 'boolean' && typeof v === 'boolean') p[k] = v;
    else if (enums[k]?.includes(v)) p[k] = v;
  }
  const ids = v => Array.isArray(v) ? [...new Set(v.filter(id))].slice(0, 100000) : [];
  const collections = Object.create(null), notes = Object.create(null);
  for (const [k,v] of Object.entries(obj(l.collections) ? l.collections : {}).slice(0, 2000)) {
    if (k.length && k.length <= 100 && !['__proto__','constructor','prototype'].includes(k)) collections[k] = ids(v);
  }
  for (const [k,v] of Object.entries(obj(l.gameNotes) ? l.gameNotes : {}).slice(0, 100000)) {
    if (id(k) && typeof v === 'string') notes[k] = v.slice(0, 20000);
  }
  return { format: FORMAT, schema: 1, preferences: p, library: { favorites: ids(l.favorites), hiddenGames: ids(l.hiddenGames), collections, gameNotes: notes } };
}
function snapshot(store, prefs) {
  return { format: FORMAT, schema: 1, preferences: Object.fromEntries(Object.keys(prefs).map(k => [k, store.get('pref.' + k, prefs[k])])), library: Object.fromEntries(keys.map(k => [k, store.get(k, k === 'favorites' || k === 'hiddenGames' ? [] : {})])) };
}
function read(file, prefs) {
  const st = fs.statSync(file);
  if (!st.isFile() || st.size > 32 * 1024 * 1024) throw new Error('Backup is too large or is not a file.');
  return clean(JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')), prefs);
}
function apply(data, store, prefs) {
  const v = clean(data, prefs);
  // Preserve the current library data before replacing it.
  const recovery = path.join(store.userData, 'backup-before-restore-' + Date.now() + '.json');
  fs.mkdirSync(store.userData, { recursive: true });
  fs.writeFileSync(recovery, JSON.stringify(snapshot(store, prefs), null, 2), { flag: 'wx', mode: 0o600 });
  for (const [k,x] of Object.entries(v.preferences)) store.set('pref.' + k, x);
  for (const k of keys) store.set(k, v.library[k]);
  store.flush();
  return true;
}
module.exports = { clean, snapshot, read, apply };
