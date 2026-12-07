import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { newArcs } from '../../public/families/js/ring-fill.js';

describe('newArcs', () => {
  test('gives nothing when the ring did not advance', () => {
    assert.deepEqual(newArcs(30, [30]), []);
    assert.deepEqual(newArcs(60, [30, 30]), []);
  });

  test('gives only the new pieces, each from empty', () => {
    assert.deepEqual(newArcs(30, [30, 30, 30]), [
      { index: 1, from: 0, to: 30 },
      { index: 2, from: 0, to: 30 },
    ]);
  });

  test('a single arc grows from where it was', () => {
    assert.deepEqual(newArcs(5, [8]), [{ index: 0, from: 5, to: 8 }]);
  });
});
