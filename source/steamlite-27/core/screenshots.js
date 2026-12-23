'use strict';
const fs = require('fs').promises;
const path = require('path');

function directory(root, steamId, appId) {
  if (!root || !/^\d{17}$/.test(String(steamId)) || !/^\d{1,10}$/.test(String(appId))) return null;
  const account = BigInt(steamId) - 76561197960265728n;
  if (account < 0n || account > 4294967295n) return null;
  return path.join(root, 'userdata', String(account), '760', 'remote', String(appId), 'screenshots');
}

const valid = file => typeof file === 'string' && /^[^\\/:*?"<>|\x00-\x1f]+\.(jpe?g|png|webp)$/i.test(file);

async function list(dir) {
  if (!dir) return [];
  const files = await fs.readdir(dir, {withFileTypes:true}).catch(() => []);
  const names = files.filter(entry => entry.isFile() && valid(entry.name));
  const shots = [];
  for (let i = 0; i < names.length; i += 24) {
    await Promise.all(names.slice(i, i + 24).map(async ({name:file}) => {
      const stat = await fs.stat(path.join(dir, file)).catch(() => null);
      if (stat) shots.push({file, time:stat.mtimeMs});
    }));
  }
  return shots.sort((a,b) => b.time - a.time || b.file.localeCompare(a.file));
}

// Only serve a named capture in this user's game directory.
async function image(dir, file, full) {
  if (!dir || !valid(file)) return null;
  const root = await fs.realpath(dir).catch(() => null);
  if (!root) return null;
  for (const folder of (full ? [''] : ['thumbnails',''])) {
    const target = path.join(root, folder, file);
    try {
      if (await fs.realpath(target) !== target) continue;
      const stat = await fs.stat(target);
      if (!stat.isFile() || stat.size > 32 * 1024 * 1024) continue;
      const type = path.extname(file).slice(1).toLowerCase().replace(/^jpg$/, 'jpeg');
      return 'data:image/' + type + ';base64,' + await fs.readFile(target, 'base64');
    } catch { /* A capture or its thumbnail may have moved since enumeration. */ }
  }
  return null;
}
async function library(primary, extra) {
  const entries = await list(primary);
  if (extra && (!primary || path.relative(primary, extra))) {
    const added = await list(extra);
    for (const entry of added) entries.push({...entry, extra:true});
    entries.sort((a,b) => b.time - a.time || b.file.localeCompare(a.file));
  }
  return {entries, folder:extra ? path.basename(extra) || extra : ''};
}

module.exports = {directory, list, image, library};
