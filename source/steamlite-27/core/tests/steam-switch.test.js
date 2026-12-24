'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { savedAccounts, useAccount } = require('../steam-switch');
test('reads only valid saved Steam identities', () => {
  const vdf = '"users" { "76561190000000001" { "AccountName" "player_one" "PersonaName" "Player One" "Other" "ignored" } "bad" { "AccountName" "x" } }';
  assert.deepEqual(savedAccounts(vdf), [{ steamId:'76561190000000001', accountName:'player_one', name:'Player One' }]);
});
test('rejects malformed and unsafe names', () => {
  assert.deepEqual(savedAccounts('"users" {'), []);
  assert.deepEqual(savedAccounts('"users" { "76561190000000001" { "AccountName" "-unsafe" } }'), []);
  assert.deepEqual(savedAccounts('x'.repeat(1048577)), []);
});
test('rejects invalid account IDs before any launch', async () => {
  assert.equal((await useAccount('not-an-id')).ok, false);
});
