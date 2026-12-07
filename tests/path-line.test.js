import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { curveThrough } from '../public/components/path-line/path-line.js';

describe('curveThrough', () => {
  test('is empty with fewer than two points', () => {
    assert.equal(curveThrough([]), '');
    assert.equal(curveThrough([{ x: 1, y: 2 }]), '');
  });

  test('goes through every point', () => {
    const d = curveThrough([
      { x: 0, y: 0 },
      { x: 30, y: 60 },
      { x: 0, y: 120 },
    ]);
    assert.equal(d, 'M 0 0 C 5 10, 30 40, 30 60 C 30 80, 5 110, 0 120');
  });
});
