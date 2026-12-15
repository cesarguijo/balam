import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  likeFractionNumbers,
  moveOptions,
  joinOptions,
  xOptions,
  checkOptions,
  fractionName,
  writeFractionEquation,
  writeFractionTerms,
} from '../../public/progress/js/like-fractions.js';

// Exercise 1.17 (ADR 0139): the options of each step, the right one first

/** Fractions read as (2/3) and hard spaces as plain ones, to type them easily. */
const plain = (html) =>
  html
    .replace(
      /<math><mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1/$2)',
    )
    .replaceAll(' ', ' ');
const equations = (list) => list.map((each) => plain(writeFractionEquation(each)));
const terms = (list) => list.map((each) => plain(writeFractionTerms([each])));

// Kind A: (2/5)x = (1/5)x + 4  ->  x = 20
const kindA = { a: 2, b: 1, d: 5, w: 4 };
// Kind B: (1/4)x − 2/7 = 5/7  ->  x = 4
const kindB = { d: 4, q: 7, p: -2, r: 5 };
// Kind B with x negative: (1/4)x + 2/7 = −5/7  ->  x = −4
const kindBMinus = { d: 4, q: 7, p: 2, r: -5 };

test('the equation is written as the guide writes it', () => {
  assert.equal(
    plain(writeFractionEquation([
      [{ top: 2, bottom: 5, x: true }],
      [{ top: 1, bottom: 5, x: true }, { top: -4, bottom: 1 }],
    ])),
    '(2/5)x = (1/5)x − 4',
  );
});

test('a whole term with x and top 1 is just x', () => {
  assert.equal(plain(writeFractionTerms([{ top: -1, bottom: 1, x: true }])), '−x');
});

test('move, kind A: the sign not changed, or changed on the wrong term', () => {
  assert.deepEqual(equations(moveOptions(kindA)), [
    '(2/5)x − (1/5)x = 4',
    '(2/5)x + (1/5)x = 4',
    '(2/5)x − (1/5)x = −4',
  ]);
});

test('move, kind B: the same two mistakes', () => {
  assert.deepEqual(equations(moveOptions(kindB)), [
    '(1/4)x = (5/7) + (2/7)',
    '(1/4)x = (5/7) − (2/7)',
    '(1/4)x = −(5/7) + (2/7)',
  ]);
});

test('join, kind A: the bottoms subtracted too, or the bottom lost', () => {
  assert.deepEqual(equations(joinOptions(kindA)), [
    '(1/5)x = 4',
    '(1/0)x = 4',
    'x = 4',
  ]);
});

test('join, kind B: the bottoms added too, or the sign not changed', () => {
  assert.deepEqual(equations(joinOptions(kindB)), [
    '(1/4)x = 1',
    '(1/4)x = (7/14)',
    '(1/4)x = (3/7)',
  ]);
  assert.deepEqual(equations(joinOptions(kindBMinus)), [
    '(1/4)x = −1',
    '(1/4)x = −(7/14)',
    '(1/4)x = −(3/7)',
  ]);
});

test('x: divided by the bottom instead of multiplied, or the minus lost', () => {
  assert.deepEqual(terms(xOptions({ ...kindA, w: -1 })), [
    '−5',
    '−(1/5)',
    '5',
  ]);
  assert.deepEqual(terms(xOptions(kindBMinus)), ['−4', '−(1/4)', '4']);
});

test('check, kind A: the top only multiplied, or the minus lost', () => {
  // (2/5) × 20 = 8
  assert.deepEqual(terms(checkOptions(kindA)), ['8', '40', '−8']);
});

test('check, kind B: the loose sign changed, or the minus lost', () => {
  // (1/4) × 4 − 2/7 = 1 − 2/7 = 5/7
  assert.deepEqual(terms(checkOptions(kindB)), ['(5/7)', '(9/7)', '−(5/7)']);
});

test('fraction names: singular for one, plural otherwise', () => {
  assert.equal(fractionName(1, 3), '1 tercio');
  assert.equal(fractionName(2, 3), '2 tercios');
  assert.equal(fractionName(-5, 7), '−5 séptimos');
  assert.equal(fractionName(4, 9), '4 novenos');
});

/** The value of a single term, to compare options that look different. */
const valueOf = ([{ top, bottom }]) => top / bottom;

test('no two options of a step are worth the same, in any equation', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    let state = seed;
    const random = (min, max) => {
      state = (state * 9301 + 49297) % 233280;
      return min + Math.floor((state / 233280) * (max - min + 1));
    };
    const numbers = likeFractionNumbers(random, { anyKind: true });
    const shown = JSON.stringify(numbers);
    for (const options of [moveOptions(numbers), joinOptions(numbers)]) {
      assert.equal(new Set(equations(options)).size, 3, shown);
    }
    // The right side of "join" in kind B: 1, 1/2 and the other one differ
    if ('q' in numbers) {
      const rights = joinOptions(numbers).map(([, right]) => valueOf(right));
      assert.equal(new Set(rights).size, 3, shown);
      assert.ok(!rights.includes(0), shown);
    }
    for (const options of [xOptions(numbers), checkOptions(numbers)]) {
      const values = options.map((term) => valueOf([term]));
      assert.equal(new Set(values).size, 3, shown);
    }
  }
});
