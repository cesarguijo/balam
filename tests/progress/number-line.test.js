import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { markAt, movePoint } from '../../public/progress/js/number-line.js';

const LINE = { from: -3, to: 3, step: 0.5 };

describe('movePoint', () => {
  test('moves one step to each side', () => {
    assert.equal(movePoint(0, 1, LINE), 0.5);
    assert.equal(movePoint(0, -1, LINE), -0.5);
  });

  test('stays at the ends of the line', () => {
    assert.equal(movePoint(3, 1, LINE), 3);
    assert.equal(movePoint(-3, -1, LINE), -3);
  });
});

describe('markAt', () => {
  // The drawing goes from -3.5 to 3.5: half a unit of margin on each side
  test('the middle of the drawing is zero', () => {
    assert.equal(markAt(0.5, LINE), 0);
  });

  test('snaps a touch to the nearest mark', () => {
    assert.equal(markAt((2.4 + 3.5) / 7, LINE), 2.5);
    assert.equal(markAt((-1.6 + 3.5) / 7, LINE), -1.5);
  });

  test('a touch on the margin goes to the end of the line', () => {
    assert.equal(markAt(0, LINE), -3);
    assert.equal(markAt(1, LINE), 3);
  });

  test('a touch just left of zero gives 0, not -0', () => {
    assert.equal(markAt(0.49, LINE), 0);
  });
});
