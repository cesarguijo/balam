import {
  checkOneLetter,
  checkRemoved,
} from '../../public/progress/js/like-terms-steps.js';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import * as sums from '../../public/progress/js/polynomial-sums.js';

const plain = (text) => text.replace(/<\/?i>/g, '').replaceAll('\u00a0', ' ');

test('combineLikeTerms adds the coefficients of the same letters', () => {
  assert.deepEqual(
    sums.combineLikeTerms([
      [6, 'a'],
      [2, 'b'],
      [3, 'b'],
      [-4, 'a'],
    ]),
    [
      [2, 'a'],
      [5, 'b'],
    ],
  );
});

test('combineLikeTerms drops a term that ends in zero', () => {
  assert.deepEqual(
    sums.combineLikeTerms([
      [3, 'a'],
      [-3, 'a'],
      [1, ''],
    ]),
    [[1, '']],
  );
});

test('changeSigns changes every term, not only the first', () => {
  assert.deepEqual(
    sums.changeSigns([
      [5, 'a'],
      [-2, 'b'],
    ]),
    [
      [-5, 'a'],
      [2, 'b'],
    ],
  );
});

test('writeTerms writes the signs, hides the 1 and never breaks', () => {
  const written = sums.writeTerms([
    [-1, 'x'],
    [1, 'xy'],
    [-4, ''],
  ]);
  assert.equal(plain(written), '−x + xy − 4');
  assert.doesNotMatch(written, / /);
});

test('polynomialSumNumbers: four different numbers, no result of 0', () => {
  for (const pick of [(min) => min, (min, max) => max]) {
    const { a, b, c, d } = sums.polynomialSumNumbers(pick);
    assert.equal(new Set([a, b, c, d]).size, 4);
    assert.ok(a - c > 1 && b - d > 1);
  }
});

test('likeTermsProblems: two pairs, a minus, no 0 and other letters', () => {
  // A fixed sequence, so a failure can be repeated
  let seed = 1;
  const pick = (min, max) => {
    seed = (seed * 48271) % 2147483647;
    return min + (seed % (max - min + 1));
  };
  const shapes = new Set();
  for (let round = 0; round < 200; round += 1) {
    const { first, second } = sums.likeTermsProblems(pick);
    for (const terms of [first, second]) {
      assert.equal(terms.length, 4);
      assert.ok(terms[0][0] > 0);
      assert.ok(terms.some(([n]) => n < 0));
      assert.equal(sums.combineLikeTerms(terms).length, 2);
      shapes.add(terms.map(([n, l]) => `${Math.sign(n)}${l}`).join());
    }
    assert.notEqual(first[0][1], second[0][1]);
  }
  assert.ok(shapes.size > 10);
});

describe('checkOneLetter', () => {
  const term = /** @type {[number, string][]} */ ([[3, 'b']]);

  test('the term is right with or without its «+»', () => {
    assert.equal(checkOneLetter(['+', 3, 'b'], term), 'right');
    assert.equal(checkOneLetter([3, 'b'], term), 'right');
  });

  test('a sign that did not change is told apart', () => {
    assert.equal(checkOneLetter(['−', 3, 'b'], term), 'sign');
  });

  test('two terms of one letter are reduced', () => {
    assert.equal(
      checkOneLetter(
        [7, 'b'],
        [
          [5, 'b'],
          [2, 'b'],
        ],
      ),
      'right',
    );
  });
});

describe('checkRemoved', () => {
  const terms = /** @type {[number, string][]} */ ([
    [8, 'a'],
    [6, 'b'],
    [-4, 'a'],
    [2, 'b'],
  ]);
  const type = (text) => checkRemoved([...text], terms);

  test('every term with its sign is right', () => {
    assert.equal(type('8a+6b−4a+2b'), 'right');
  });

  test('a sign that did not change is told apart', () => {
    assert.equal(type('8a+6b−4a−2b'), 'sign');
  });

  test('a missing term is told apart', () => {
    assert.equal(type('8a+6b−4a'), 'incomplete');
  });
});
