'use strict';
const fs = require('node:fs'), path = require('node:path'), { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..'), outDir = path.join(root, 'third-party-licenses');
fs.mkdirSync(outDir, { recursive: true });
const records = [], copied = new Set();
// Some packages publish their licence at the workspace root or inherit it
// from the parent package instead of including a copy in the package archive.
const fallback = {
  'npm:@esbuild/win32-x64': 'npm-esbuild-LICENSE.md',
  'npm:@rollup/rollup-win32-x64-gnu': 'npm-rollup-LICENSE.md',
  'npm:@rollup/rollup-win32-x64-msvc': 'npm-rollup-LICENSE.md',
  'npm:is-reference': 'MIT-standard-text.txt (build tool, author Rich Harris)',
  'npm:locate-character': 'MIT-standard-text.txt (build tool, author Rich Harris)',
  'cargo:alloc-stdlib': 'upstream-alloc-stdlib-LICENSE.txt',
  'cargo:selectors': 'MPL-2.0.txt',
  'cargo:tauri-plugin': 'upstream-tauri-LICENSE-MIT.txt',
  'cargo:webview2-com': 'upstream-webview2-rs-LICENSE.txt',
  'cargo:webview2-com-macros': 'upstream-webview2-rs-LICENSE.txt',
  'cargo:webview2-com-sys': 'upstream-webview2-rs-LICENSE.txt'
};
function slug(s) { return String(s).replace(/[^A-Za-z0-9.-]+/g, '_').slice(0, 90); }
function add(manager, name, version, license, folder) {
  let files = [];
  if (folder && fs.existsSync(folder)) {
    files = fs.readdirSync(folder).filter(n => /^(licen[cs]e|copying|notice)([-_.].*)?$/i.test(n)).slice(0, 8);
    for (const name of files) {
      const src = path.join(folder, name), st = fs.statSync(src);
      if (!st.isFile() || st.size > 2_000_000) continue;
      const destName = slug(manager + '-' + path.basename(folder) + '-' + name);
      if (!copied.has(destName)) { copied.add(destName); fs.copyFileSync(src, path.join(outDir, destName)); }
      files[files.indexOf(name)] = destName;
    }
  }
  records.push({ manager, name, version, license: license || 'Not declared in package metadata. Review package source before distribution.', files: files.join(', ') || fallback[manager + ':' + name] || 'No package licence file found in local cache' });
}
const lock = JSON.parse(fs.readFileSync(path.join(root, 'ui-src/package-lock.json'), 'utf8'));
for (const [rel, info] of Object.entries(lock.packages || {})) {
  if (!rel.startsWith('node_modules/') || !info.version) continue;
  const pkg = path.join(root, 'ui-src', rel);
  if (!fs.existsSync(pkg)) continue;
  let license = info.license || '';
  try { license ||= JSON.parse(fs.readFileSync(path.join(pkg, 'package.json'), 'utf8')).license; } catch {}
  add('npm', rel.slice('node_modules/'.length), info.version, license, pkg);
}
const meta = spawnSync('cargo', ['metadata', '--locked', '--format-version', '1', '--filter-platform', 'x86_64-pc-windows-msvc'], { cwd: path.join(root, 'src-tauri'), encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
if (meta.status !== 0) throw new Error(meta.stderr || 'cargo metadata failed');
const cargo = JSON.parse(meta.stdout);
for (const p of cargo.packages) {
  if (!p.source || !p.source.startsWith('registry+')) continue;
  add('cargo', p.name, p.version, p.license, path.dirname(p.manifest_path));
}
records.push({ manager: 'runtime', name: 'Node.js', version: process.versions.node, license: 'MIT and included third-party components; see Node.js-LICENSE.txt', files: 'Node.js-LICENSE.txt' });
fs.writeFileSync(path.join(root, 'THIRD_PARTY_NOTICES.md'),
  '# Third party notices\n\nHaze includes Node.js, Rust crates and npm packages used by its Windows build and interface. Each dependency remains under its own licence. Package licence texts found in the local package caches are copied into `third-party-licenses/`. The Steam, Epic Games, GOG, Ubisoft, EA, Xbox and Battle.net icon attribution is in `ui-src/public/store-logos/ATTRIBUTION.txt`.\n\nThe inventory includes target-resolved Rust build dependencies as a conservative record. It can therefore list crates that are not present in the final executable. Confirm the final shipped dependency graph during each release.\n\n| Ecosystem | Package | Version | Declared licence | Included text |\n|---|---|---:|---|---|\n' +
  records.map(x => `| ${x.manager} | ${x.name.replace(/\|/g, '\\|')} | ${x.version} | ${String(x.license).replace(/\|/g, '\\|')} | ${x.files} |`).join('\n') + '\n');
console.log(`Wrote notices for ${records.length} package records and ${copied.size} distinct cached licence texts.`);
