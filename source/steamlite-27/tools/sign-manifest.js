'use strict';
// Signs a release or UI preview manifest with the Windows DPAPI protected
// release key created for this checkout.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), { spawnSync } = require('node:child_process');
const signing = require('../core/signed-release');
const file = path.resolve(process.argv[2] || '');
const purpose = process.argv[3] || '';
if (!file || !['installer', 'ui-preview'].includes(purpose) || !fs.existsSync(file)) {
  console.error('Usage: node tools/sign-manifest.js <manifest.json> installer|ui-preview');
  process.exit(2);
}
const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
manifest.purpose = purpose;
if (purpose === 'installer') {
  const exe = path.resolve(path.dirname(file), path.basename(String(manifest.downloadUrl || '')));
  if (!signing.installerUrl(manifest.version, manifest.downloadUrl) || !fs.existsSync(exe)) throw new Error('Installer must be beside the manifest at its exact signed GitHub release URL.');
  const b = fs.readFileSync(exe);
  manifest.size = b.length;
  manifest.sha256 = crypto.createHash('sha256').update(b).digest('hex');
}
if (purpose === 'ui-preview') {
  for (const f of manifest.files || []) {
    const p = path.join(path.dirname(file), f.name);
    const b = fs.readFileSync(p);
    f.size = b.length;
    f.sha256 = crypto.createHash('sha256').update(b).digest('hex');
  }
  manifest.size = manifest.files.reduce((n, f) => n + f.size, 0);
}
const script = "$ErrorActionPreference='Stop';Add-Type -AssemblyName System.Security;$p=[IO.File]::ReadAllBytes((Join-Path $env:USERPROFILE '.haze-release-keys/release-ed25519.dpapi'));[Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect($p,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser))";
const ps = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { encoding: 'utf8', windowsHide: true });
if (ps.status !== 0 || !ps.stdout.trim()) throw new Error('Cannot unlock the release signing key for this Windows user.');
const privateKey = crypto.createPrivateKey(ps.stdout.trim());
manifest.signature = crypto.sign(null, signing.message(manifest), privateKey).toString('base64');
if (!signing.verify(manifest, purpose)) throw new Error('Internal signature verification failed.');
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
console.log('Signed ' + purpose + ' manifest: ' + file);
