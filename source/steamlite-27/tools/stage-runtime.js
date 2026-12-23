'use strict';
// Stage the Windows runtime and the launcher used by the older SteamLite updater.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
if (process.platform !== 'win32') process.exit(0);
const root = path.join(__dirname, '..'), bin = path.join(root, 'src-tauri', 'bin');
fs.mkdirSync(bin, { recursive: true });
fs.copyFileSync(process.execPath, path.join(bin, 'node.exe'));
const r = spawnSync('rustc', ['--edition=2021', '-O', path.join(__dirname, 'legacy-launcher.rs'), '-o', path.join(bin, 'SteamLite.exe')], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);

try { fs.unlinkSync(path.join(bin, 'SteamLite.pdb')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
