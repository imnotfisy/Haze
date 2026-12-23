'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { execFileSync } = require('node:child_process');

test('Haze reads and saves the existing SteamLite data directory', { skip: process.platform !== 'win32' }, () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'haze-upgrade-'));
  try {
    const legacy = path.join(base, 'SteamLite');
    fs.mkdirSync(legacy);
    const config = path.join(legacy, 'config.json');
    const original = { favorites: ['730'], sessionHistory: [{ gameId: '730', seconds: 120 }], profiles: { activeId: '76561198000000001' } };
    fs.writeFileSync(config, JSON.stringify(original));
    const env = { ...process.env, APPDATA: base };
    delete env.SL_USERDATA;
    const store = require.resolve('../store');
    const script = 'const s=require(process.argv[1]); const before=s.get("favorites"); s.set("testUpgrade",true); s.flush(); process.stdout.write(JSON.stringify({dir:s.userData,before}));';
    const result = JSON.parse(execFileSync(process.execPath, ['-e', script, store], { env, encoding: 'utf8' }));
    assert.equal(result.dir, legacy);
    assert.deepEqual(result.before, original.favorites);
    const saved = JSON.parse(fs.readFileSync(config, 'utf8'));
    assert.deepEqual(saved.sessionHistory, original.sessionHistory);
    assert.deepEqual(saved.profiles, original.profiles);
    assert.equal(saved.testUpgrade, true);
  } finally { fs.rmSync(base, { recursive: true, force: true }); }
});
