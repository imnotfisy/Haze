import { test } from 'node:test';
import assert from 'node:assert/strict';
import { updateVersion, releaseSections } from '../src/lib/util.js';

test('the update dialog distinguishes beta builds, stable patches and older labels', () => {
  assert.deepEqual(updateVersion('27.1.0-beta.2'), { number: '27.1', channel: 'Beta 2', label: '27.1 Beta 2' });
  assert.equal(updateVersion('27.1.beta').label, '27.1 Beta');
  assert.equal(updateVersion('27.1.0').label, '27.1');
  assert.equal(updateVersion('26.12.5').label, '26.12.5');
});

test('grouped notes keep the introduction and nested headings under the right category', () => {
  const notes = releaseSections('Hello\n## Library\n- Added **games**\n## Fixes\n### Settings\n- Scrolling');
  assert.equal(notes.intro[0].html, 'Hello');
  assert.deepEqual(notes.sections.map(s => s.title), ['Library', 'Fixes']);
  assert.equal(notes.sections[0].body[0].html, 'Added <b>games</b>');
  assert.equal(notes.sections[1].body[0].html, 'Settings');
  assert.equal(notes.sections[1].body[1].html, 'Scrolling');
});

test('single sections stay flat and empty notes stay empty', () => {
  assert.deepEqual(releaseSections(null), { intro: [], sections: [] });
  const single = releaseSections('## Fixes\n- Faster startup');
  assert.equal(single.sections.length, 0);
  assert.deepEqual(single.intro.map(b => b.t), ['h', 'li']);
});

test('disclosure titles keep text without nested links or raw markup', () => {
  const notes = releaseSections('## [Games](https://example.com)\n- New\n## <img src=x>\n- Fixed');
  assert.deepEqual(notes.sections.map(s => s.title), ['Games', '&lt;img src=x&gt;']);
});
