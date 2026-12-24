// Prepares a release folder that works with the SteamLite Updater and the in-app update check:
//   SteamLite.Setup.<version>.exe   (the updater and the in-app fallback look for exactly this name)
//   version-beta.json / version.json  ({version, downloadUrl, notes}; beta builds go to version-beta.json)
//   RELEASE-NOTES-<version>.md
// Usage: node tools/release-kit.js            (builds into ../release-kit-<version>)
// Nothing is uploaded: publishing stays a separate, deliberate step.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pkgVer = require('../package.json').version;
const core = require('../core/package.json');
const ver = core.channel === 'beta' && core.version !== pkgVer ? core.version :
  pkgVer + (core.channel === 'beta' ? '-beta' : '');
if (core.channel === 'beta' && ver.replace(/-beta(?:\.\d+)?$/, '') !== pkgVer) {
  throw new Error('The beta build in core/package.json must match the Windows version.');
}
const target = process.env.CARGO_TARGET_DIR || path.join(root, 'src-tauri', 'target');
const built = path.join(target, 'release', 'bundle', 'nsis', `Haze_${JSON.parse(fs.readFileSync(path.join(root, 'src-tauri', 'tauri.conf.json'), 'utf8')).version}_x64-setup.exe`);
if (!fs.existsSync(built)) { console.error('Build the installer first (npx tauri build):', built); process.exit(1); }
const out = process.env.HAZE_RELEASE_DIR || path.join(root, '..', 'release-kit-' + ver);
fs.mkdirSync(out, { recursive: true });
const wrapped = path.join(root, 'setup', 'target', 'release', 'steamlite-setup.exe');   // the modern Setup window (node tools/build-setup.js), used when it was built after the installer
if (!fs.existsSync(wrapped) || fs.statSync(wrapped).mtimeMs < fs.statSync(built).mtimeMs) {
  throw new Error('Build the Haze setup wrapper after the NSIS installer with node tools/build-setup.js.');
}
const name = `Haze.Setup.${ver}.exe`; fs.copyFileSync(wrapped, path.join(out, name)); fs.copyFileSync(path.join(out, name), path.join(out, 'SteamLite.Setup.' + ver + '.exe')); // Legacy updater discovery
console.log('using the Haze Setup window');
const beta = /beta/i.test(ver);
const notes = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').replace(/\r\n/g, '\n').split(/\n# /)[0].replace(/^# .*\n+/, '').trim();
const manifest = { version: ver, downloadUrl: `https://github.com/imnotfisy/Haze/releases/download/v${ver}/${name}`, notes };
const manifestPath = path.join(out, beta ? 'version-beta.json' : 'version.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
const signed = require('child_process').spawnSync(process.execPath, [path.join(root, 'tools', 'sign-manifest.js'), manifestPath, 'installer'], { stdio: 'inherit' });
if (signed.status !== 0) { console.error('Release manifest signing failed'); process.exit(1); }
fs.writeFileSync(path.join(out, `RELEASE-NOTES-${ver}.md`), `# Haze ${ver}\n\n${notes}\n`);
console.log('release kit ready:', out); console.log(fs.readdirSync(out).join('\n'));
