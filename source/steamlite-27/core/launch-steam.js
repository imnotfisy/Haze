'use strict';
const { execFile, spawn } = require('node:child_process');
const path = require('node:path');

// Windows records a parent PID even for detached children. Hand Steam off
// through a transient Node process so its lifetime is independent of the core.
if (require.main === module) {
  const [, , exe, visibility, ...args] = process.argv;
  const client = spawn(exe, args, {
    cwd: path.dirname(exe), detached: true, stdio: 'ignore', windowsHide: visibility === 'hidden'
  });
  client.once('error', err => { process.stderr.write(err.code || 'Launch failed'); process.exitCode = 1; });
  client.once('spawn', () => client.unref());
}

module.exports = function launchSteam(exe, args, hidden = false) {
  return new Promise((resolve, reject) => {
    execFile(process.execPath, [__filename, exe, hidden ? 'hidden' : 'normal', ...args],
      { windowsHide: true, timeout: 15000 }, (err, _, stderr) => {
        if (err) reject(new Error('Steam could not start (' + (stderr.trim() || err.code) + ').'));
        else resolve(true);
      });
  });
};
