import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hundredthNumbers } from '../../public/progress/js/transpose.js';

// Exercise 1.16 (ADR 0138): 0.tx + 0.dd = 0.hhx + w, with t kept in tenths
// and d and h kept in hundredths

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

/** The number glued to x once the x terms are on the left and joined. */
const joinedOf = ({ t, h, tenthRight }) =>
  tenthRight ? h - 10 * t : 10 * t - h;

/** The solution, from `10tx + d = hx + 100w` (the same with sides swapped). */
const solutionOf = ({ t, d, h, w }) => (100 * w - d) / (10 * t - h);

/** Every equation of both practices, from 500 fixed seeds each. */
const all = (options) =>
  Array.from({ length: 500 }, (_, i) =>
    hundredthNumbers(seeded(i + 1), options),
  );

test('the solution is whole, from 1 to 9, and never 0, 2, 3 or 4', () => {
  for (const numbers of [...all(), ...all({ anySide: true })]) {
    const x = solutionOf(numbers);
    const shown = JSON.stringify(numbers);
    assert.ok(Number.isInteger(x) && Math.abs(x) <= 9, shown);
    assert.ok(![0, 2, 3, 4].includes(Math.abs(x)), shown);
  }
});

test('each number is of its kind, and the decimals are all different', () => {
  for (const numbers of [...all(), ...all({ anySide: true })]) {
    const { t, d, h, w } = numbers;
    const shown = JSON.stringify(numbers);
    assert.ok(t >= 1 && t <= 9, shown);
    assert.ok(h >= 15 && h <= 95 && h % 10 === 5, shown);
    assert.ok(d >= 1 && d <= 99, shown);
    assert.ok(Math.abs(w) >= 1 && Math.abs(w) <= 9, shown);
    // 0.4x and 0.4, or 0.25x and 0.25: the marked term would be ambiguous
    assert.ok(d !== 10 * t && d !== h, shown);
  }
});

test('first practice: joined is 5, 15 or 25, x is positive, tenth on the left', () => {
  for (const numbers of all()) {
    const shown = JSON.stringify(numbers);
    assert.equal(numbers.tenthRight, false, shown);
    assert.ok([5, 15, 25].includes(joinedOf(numbers)), shown);
    assert.ok(solutionOf(numbers) > 0, shown);
  }
});

test('second practice: any sign and either side, joined still small', () => {
  const seen = { tenthRight: 0, minusX: 0, minusJoined: 0, minusW: 0 };
  for (const numbers of all({ anySide: true })) {
    const joined = joinedOf(numbers);
    assert.ok([5, 15, 25].includes(Math.abs(joined)), JSON.stringify(numbers));
    if (numbers.tenthRight) seen.tenthRight += 1;
    if (solutionOf(numbers) < 0) seen.minusX += 1;
    if (joined < 0) seen.minusJoined += 1;
    if (numbers.w < 0) seen.minusW += 1;
  }
  assert.ok(
    Object.values(seen).every((n) => n > 0),
    JSON.stringify(seen),
  );
});
