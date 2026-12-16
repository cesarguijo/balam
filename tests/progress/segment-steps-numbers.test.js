import assert from 'node:assert/strict';
import { test } from 'node:test';
import { segmentStepsNumbers } from '../../public/progress/js/segment-steps.js';

// Exercise 2.2 of class 71 (ADR 0151): G is on FH, FH = whole, GH = known

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

/** A `randomBetween` that gives these numbers, one per call, in order. */
function scripted(...values) {
  return () => values.shift();
}

test('every problem has the whole from 5 to 15 and a smaller known part', () => {
  for (let i = 1; i <= 3000; i++) {
    const { whole, known } = segmentStepsNumbers(seeded(i));
    const shown = JSON.stringify({ whole, known });
    assert.ok(Number.isInteger(whole) && whole >= 5 && whole <= 15, shown);
    assert.ok(Number.isInteger(known) && known >= 1 && known < whole, shown);
  }
});

test("the book's numbers (FH = 9, GH = 2) are drawn again", () => {
  // First draw: whole 9. Second: known 2. Third: neither. Then the letters.
  const numbers = segmentStepsNumbers(scripted(9, 4, 7, 2, 8, 3, 0));
  assert.deepEqual(numbers, { whole: 8, known: 3, points: ['A', 'B', 'C'] });
});

test('the same numbers as the previous problem are drawn again', () => {
  const previous = { whole: 7, known: 3 };
  const numbers = segmentStepsNumbers(scripted(7, 3, 7, 4, 0), previous);
  assert.deepEqual(numbers, { whole: 7, known: 4, points: ['A', 'B', 'C'] });
});

test('the three points are three different capital letters', () => {
  for (let i = 1; i <= 200; i++) {
    const { points } = segmentStepsNumbers(seeded(i));
    assert.equal(points.length, 3);
    assert.equal(new Set(points).size, 3);
    for (const point of points) assert.match(point, /^[A-Z]$/);
  }
});
