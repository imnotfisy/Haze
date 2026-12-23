const test = require('node:test'), assert = require('node:assert/strict');
const { weekly, journal, observeFriends, friendEvents } = require('../core/activity');
function memory() { const d = {}; return { get: (k,f) => d[k] ?? f, set: (k,v) => { d[k] = v; } }; }
test('weekly counts only overlap and compares preceding week', () => {
  const now = new Date(2026, 11, 22, 12).getTime();
  const from = new Date(2026, 11, 16).getTime();
  const d = weekly([
    { gameId: '1', name: 'Game', start: from - 60000, seconds: 120 },
    { gameId: '2', name: 'Earlier', start: from - 3600000, seconds: 60 }
  ], now);
  assert.equal(d.total, 60); assert.equal(d.previous, 120);
  assert.equal(d.sessions, 1); assert.equal(d.days.length, 7);
  assert.equal(d.games[0].id, '1');
});
test('journal is separated by account and marks read', () => {
  const s = memory(); let id = 'a'; const j = journal(s, () => id);
  j.add({ kind: 'session', title: 'Game' }); j.read(); assert.equal(j.list()[0].read, true);
  id = 'b'; assert.deepEqual(j.list(), []);
});
test('friend activity records changes after the initial observation', () => {
  const s = memory();
  observeFriends(s, 'a', [{ steamid: '1', name: 'Friend', game: '' }]);
  observeFriends(s, 'a', [{ steamid: '1', name: 'Friend', game: 'Game' }]);
  observeFriends(s, 'a', [{ steamid: '1', name: 'Friend', game: 'Game' }]);
  assert.equal(friendEvents(s, 'a').length, 1);
  assert.equal(friendEvents(s, 'a')[0].game, 'Game');
});
