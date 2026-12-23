const test = require('node:test'), assert = require('node:assert/strict');
const b = require('../core/library-backup');
test('backup excludes credentials and validates shape', () => {
  const data = { format: 'steamlite-library-backup', schema: 1, preferences: { theme: 'purple', apiKey: 'secret' }, library: { favorites: ['123'], hiddenGames: [], collections: { RPG: ['123'] }, gameNotes: { '123': 'note' } } };
  const clean = b.clean(data, { theme: 'default', navSounds: true });
  assert.equal(clean.preferences.theme, 'purple');
  assert.equal(clean.preferences.apiKey, undefined);
  assert.deepEqual(clean.library.favorites, ['123']);
  assert.throws(() => b.clean({ ...data, library: {} }, {}));
  assert.throws(() => b.clean({ ...data, schema: 2 }, {}));
});
