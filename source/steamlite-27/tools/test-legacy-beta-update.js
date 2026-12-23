'use strict';
// Regression test the updater shipped in v26.12.5 against a future Haze beta.
// Run from this project with: node tools/test-legacy-beta-update.js
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../../..');
const source = execFileSync('git', ['show', 'v26.12.5:source/steamlite-26/core/update.js'], { cwd: root, encoding: 'utf8' });
const stable = { version: '26.12.5', downloadUrl: 'https://github.com/imnotfisy/SteamLite/releases/download/v26.12.5/SteamLite.Setup.26.12.5.exe' };
const beta = { version: '27.1.0-beta', downloadUrl: 'https://github.com/imnotfisy/SteamLite/releases/download/v27.1.0-beta/Haze.Setup.27.1.0-beta.exe', notes: 'Haze beta' };
async function run() {
  const requests = [];
  const steam = { getJson: async url => {
    requests.push(url);
    if (url.endsWith('/version-beta.json')) return beta;
    if (url.endsWith('/version.json')) return stable;
    throw Error('Unexpected URL ' + url);
  } };
  const mod = { exports: {} };
  vm.runInNewContext(source, {
    module: mod, exports: mod.exports, process: { platform: 'win32', env: {} },
    require: name => name === './steam' ? steam : require(name), Buffer, URL
  }, { filename: 'v26.12.5/core/update.js' });
  const updater = mod.exports;
  let result = await updater.check('26.12.5', 'release');
  assert.equal(result.available, false);
  assert.equal(requests.some(u => u.endsWith('/version-beta.json')), false);
  requests.length = 0;
  result = await updater.check('26.12.5', 'beta');
  assert.equal(result.available, true);
  assert.equal(result.version, beta.version);
  assert.equal(result.notes, beta.notes);
  assert.equal(requests.some(u => u.endsWith('/version-beta.json')), true);
  assert.equal(updater.pending(), '27.1.beta');
  assert.equal(updater.compare('27.1.0', beta.version) > 0, true);
  assert.equal(updater.compare(beta.version, '26.12.5') > 0, true);
  assert.match(beta.downloadUrl, /^https:\/\/github\.com\/.+\.exe$/i);
  console.log('PASS: 26.12.5 stable stays stable; Beta discovers 27.1.0-beta and accepts its installer URL.');
}
run().catch(e => { console.error(e); process.exitCode = 1; });


