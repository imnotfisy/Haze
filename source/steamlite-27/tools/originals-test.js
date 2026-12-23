'use strict';
// Run with Node 24+. Optionally pass the official release ZIP to test extraction and rollback.
const assert = require('assert/strict'), fs = require('fs'), os = require('os'), path = require('path');
const { Readable } = require('stream');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'steamlite-originals-test-'));
process.env.SL_USERDATA = tmp;
const catalog = require('../core/originals-catalog.json');
let remote = { ...catalog };
global.fetch = async (url) => {
  if (url.includes('raw.githubusercontent.com')) return new Response(JSON.stringify(remote));
  if (process.argv[2] && url === catalog.download_url) return new Response(Readable.toWeb(fs.createReadStream(process.argv[2])));
  throw new Error('Unexpected network request');
};
const originals = require('../core/originals');
async function waitForJob() {
  while (originals.busy()) await new Promise((r) => setTimeout(r, 100));
  return originals.status();
}
async function run() {
  assert.equal(originals.valid(catalog), true);
  assert.equal(originals.valid({ ...catalog, download_url: 'https://example.com/game.zip' }), false);
  assert.equal(originals.valid({ ...catalog, sha256: '' }), false);
  assert.equal(originals.compare('1.10.0', '1.9.9'), 1);
  assert.equal(originals.compare('1.0.0', '1.0.0'), 0);
  assert.equal(originals.install('unknown', null).ok, false);
  assert.equal(originals.install(originals.id, {}).ok, false);
  if (process.argv[2]) {
    assert.equal(originals.install(originals.id, null).ok, true);
    assert.equal((await waitForJob()).phase, 'complete');
    assert.equal(originals.installed().version, '1.0.0');
    remote = { ...catalog, version: '1.0.1' };
    assert.equal(originals.install(originals.id, null).ok, true);
    assert.equal((await waitForJob()).phase, 'complete');
    assert.equal(originals.installed().version, '1.0.1');
    remote = { ...catalog, version: '1.0.2', sha256: '0'.repeat(64) };
    assert.equal(originals.install(originals.id, null).ok, true);
    assert.equal((await waitForJob()).phase, 'error');
    assert.equal(originals.installed().version, '1.0.1');
  }
  console.log('Originals tests passed.');
}
run().catch((e) => { console.error(e); process.exitCode = 1; });
