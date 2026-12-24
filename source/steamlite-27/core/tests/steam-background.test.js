'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const cp = require('node:child_process');

test('account restarts and game launches request silent Steam startup on Windows',
  { skip: process.platform !== 'win32' }, async t => {
    // Install stubs before loading the Steam modules, which capture execFile.
    // All client and registry calls stay inside this isolated test process.
    const id = '76561198000000001';
    const exe = 'C:\\Steam\\Steam.exe';
    const launches = [];
    t.mock.method(cp, 'execFile', (cmd, args, options, done) => {
      if (cmd === process.execPath) launches.push(args.slice(1));
      else if (cmd !== 'reg.exe' && cmd !== 'reg') throw Error('Unexpected command ' + cmd);
      const output = args.at(-1) === 'SteamExe' ? 'SteamExe REG_SZ ' + exe : '';
      done(null, output, '');
    });
    const plat = require('../platform');
    const sw = require('../steam-switch');
    t.mock.method(fs, 'stat', async () => ({ isFile: () => true, size: 100 }));
    t.mock.method(fs, 'readFile', async () => '"users" { "' + id + '" { "AccountName" "player_one" } }');
    t.mock.method(plat, 'steamUserId', async () => null);
    t.mock.method(plat, 'runningAppId', async () => '0');
    let running = true;
    t.mock.method(plat, 'steamRunning', async () => {
      const wasRunning = running;
      running = false;
      return wasRunning;
    });
    assert.equal((await sw.useAccount(id)).ok, true);
    await plat.startSteam(['-applaunch', '730']);
    assert.deepEqual(launches, [
      [exe, 'hidden', '-shutdown'],
      [exe, 'hidden', '-silent', '-login', 'player_one'],
      [exe, 'hidden', '-silent', '-applaunch', '730']
    ]);
  });
