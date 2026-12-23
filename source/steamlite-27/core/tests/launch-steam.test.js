'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { setTimeout: wait } = require('node:timers/promises');
const launch = require('../launch-steam');

test('Windows Steam handoff leaves no running launcher and preserves arguments',
  { skip: process.platform !== 'win32' }, async t => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'handoff test '));
    const result = path.join(dir, 'probe.json');
    const script = path.join(dir, 'probe.js');
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    await fs.writeFile(script, [
      "require('fs').writeFileSync(process.argv[2], JSON.stringify({",
      "  pid: process.pid, parent: process.ppid, args: process.argv.slice(3)",
      "}));",
      "setTimeout(() => {}, 2000);"
    ].join('\n'));
    const args = ['-silent', '-applaunch', '123', 'two words', 'A&B', '"quoted"', ''];
    await launch(process.execPath, [script, result, ...args], true);
    let probe;
    for (let n = 0; n < 100 && !probe; n++) {
      await wait(30);
      try { probe = JSON.parse(await fs.readFile(result, 'utf8')); } catch {}
    }
    assert.ok(probe);
    assert.deepEqual(probe.args, args);
    assert.notEqual(probe.parent, process.pid);
    assert.throws(() => process.kill(probe.parent, 0), { code: 'ESRCH' });
    assert.doesNotThrow(() => process.kill(probe.pid, 0));
    await assert.rejects(launch(path.join(dir, 'missing.exe'), ['-silent']), /ENOENT/);
  });
