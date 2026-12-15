import assert from 'node:assert/strict';
import { test } from 'node:test';
import { likeFractionNumbers } from '../../public/progress/js/like-fractions.js';

// Exercise 1.17 (ADR 0139). Kind A: (a/d)x = (b/d)x + w.
// Kind B: (1/d)x + p/q = r/q, with p and r signed (p = −1 is "− 1/q").

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

/** Every equation of a practice, from 500 fixed seeds. */
const all = (options) =>
  Array.from({ length: 500 }, (_, i) =>
    likeFractionNumbers(seeded(i + 1), options),
  );

const isKindB = (numbers) => 'q' in numbers;

test('kind A: proper fractions that join to 1/d, and x = w × d', () => {
  for (const numbers of all()) {
    const { a, b, d, w } = numbers;
    const shown = JSON.stringify(numbers);
    assert.ok(d >= 3 && d <= 9, shown);
    assert.ok(b >= 1 && a === b + 1 && a <= d - 1, shown);
    assert.ok(w !== 0 && Math.abs(w) <= 6, shown);
    // Substituting x = w × d, both sides times d: a·x = b·x + w·d
    const x = w * d;
    assert.equal(a * x, b * x + w * d, shown);
  }
});

test('the first practice is always kind A', () => {
  assert.ok(all().every((numbers) => !isKindB(numbers)));
});

test('kind B: the numbers join to 1 or −1, so x = d or x = −d', () => {
  const kindB = all({ anyKind: true }).filter(isKindB);
  for (const numbers of kindB) {
    const { d, q, p, r } = numbers;
    const shown = JSON.stringify(numbers);
    assert.ok(d >= 3 && d <= 9 && q >= 3 && q <= 9, shown);
    // Two different bottoms, never joined by mistake
    assert.notEqual(q, d, shown);
    assert.ok(Math.abs(p) >= 1 && Math.abs(p) <= q - 1, shown);
    assert.ok(Math.abs(r) >= 1 && Math.abs(r) <= q - 1, shown);
    assert.equal(Math.abs(r - p), q, shown);
  }
});

test('the second practice gets both kinds and both signs of x', () => {
  const seen = { kindA: 0, kindB: 0, minusA: 0, minusB: 0 };
  for (const numbers of all({ anyKind: true })) {
    if (isKindB(numbers)) {
      seen.kindB += 1;
      if (numbers.r < 0) seen.minusB += 1;
    } else {
      seen.kindA += 1;
      if (numbers.w < 0) seen.minusA += 1;
    }
  }
  assert.ok(Object.values(seen).every((n) => n > 0), JSON.stringify(seen));
});

test('never the task items nor the example of the guide', () => {
  for (const numbers of [...all(), ...all({ anyKind: true })]) {
    const shown = JSON.stringify(numbers);
    const same = (other) =>
      Object.entries(other).every(([key, value]) => numbers[key] === value);
    // Example 1.19: (2/3)x = (1/3)x − 1
    assert.ok(!same({ a: 2, b: 1, d: 3, w: -1 }), shown);
    // Item a: (3/7)x = (2/7)x + 2
    assert.ok(!same({ a: 3, b: 2, d: 7, w: 2 }), shown);
    // Item b: (1/9)x − 1/5 = 4/5
    assert.ok(!same({ d: 9, q: 5, p: -1, r: 4 }), shown);
  }
});
