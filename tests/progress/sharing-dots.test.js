import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sharingDotCases } from '../../public/progress/js/sharing.js';

// The bag of 10: 3 children; 3 each leaves 1 in the bag; 4 each, 2 are short
const bag = { x: 3, a: 4, b: 3, s: 1, f: 2, shortFirst: false };

test('count over: only its case, and what stays in the bag has the outline', () => {
  assert.deepEqual(sharingDotCases({ ...bag, focus: 'over' }), [
    {
      kind: 'over',
      left: 1,
      given: [3, 3, 3],
      missing: 0,
      width: 4,
      outlineBag: true,
      outlineMissing: false,
    },
  ]);
});

test('count short: only its case, the bag ends empty, the empty dots have the outline', () => {
  assert.deepEqual(sharingDotCases({ ...bag, focus: 'short' }), [
    {
      kind: 'short',
      left: 0,
      given: [4, 4, 2],
      missing: 2,
      width: 4,
      outlineBag: false,
      outlineMissing: true,
    },
  ]);
});

test('discover: both cases in the order of the statement, both outlined', () => {
  const kinds = (shortFirst) =>
    sharingDotCases({ ...bag, shortFirst, focus: 'both' }).map(
      ({ kind }) => kind,
    );
  assert.deepEqual(kinds(false), ['over', 'short']);
  assert.deepEqual(kinds(true), ['short', 'over']);
  const [over, short] = sharingDotCases({ ...bag, focus: 'both' });
  assert.equal(over.outlineBag, true);
  assert.equal(short.outlineMissing, true);
});

test('every case holds the same bag, and every container is a dots wide', () => {
  for (const one of sharingDotCases({ ...bag, focus: 'both' })) {
    const given = one.given.reduce((sum, n) => sum + n, 0);
    assert.equal(given + one.left, 10);
    assert.equal(one.width, bag.a);
    assert.equal(one.given.length, bag.x);
  }
});
