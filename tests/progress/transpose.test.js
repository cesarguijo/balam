import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  correctMoves,
  moveTerm,
  startTranspose,
  termsOf,
  transposedEquation,
  transposeMistake,
  writeEquation,
} from '../../public/progress/js/transpose.js';

// 5x − 4 = 3x + 6  →  5x − 3x = 6 + 4
const book = { a: 5, b: -4, c: 3, d: 6 };
// −2x − 1 = 3x + 14  →  −2x − 3x = 14 + 1
const negative = { a: -2, b: -1, c: 3, d: 14 };

const plain = (text) => text.replaceAll(' ', ' ').replaceAll('−', '-');

test('nothing moved: the equation as given', () => {
  assert.equal(plain(writeEquation(startTranspose(book))), '5x - 4 = 3x + 6');
  assert.equal(
    plain(writeEquation(startTranspose(negative))),
    '-2x - 1 = 3x + 14',
  );
});

test('a term goes to the other side with the sign the child chooses', () => {
  const moved = moveTerm(startTranspose(book), 'c', '−');
  assert.equal(plain(writeEquation(moved)), '5x - 4 - 3x = 6');
  // The app does not fix a wrong sign
  const wrong = moveTerm(startTranspose(book), 'c', '+');
  assert.equal(plain(writeEquation(wrong)), '5x - 4 + 3x = 6');
});

test('the terms that stayed come first, then the ones that arrived', () => {
  const both = moveTerm(moveTerm(startTranspose(book), 'c', '−'), 'b', '+');
  assert.equal(plain(writeEquation(both)), '5x - 3x = 6 + 4');
  assert.deepEqual(
    termsOf(both, 'left').map((term) => term.id),
    ['a', 'c'],
  );
});

test('the order of the taps does not change the equation', () => {
  const first = moveTerm(moveTerm(startTranspose(book), 'b', '+'), 'c', '−');
  const second = moveTerm(moveTerm(startTranspose(book), 'c', '−'), 'b', '+');
  assert.equal(writeEquation(first), writeEquation(second));
});

test('tapping a term that already moved sends it home with its own sign', () => {
  const moved = moveTerm(startTranspose(book), 'c', '−');
  const back = moveTerm(moved, 'c', '+');
  assert.equal(writeEquation(back), writeEquation(startTranspose(book)));
});

test('it does not change the equation it receives', () => {
  const start = startTranspose(book);
  moveTerm(start, 'c', '−');
  assert.equal(
    start.every((term) => !term.moved),
    true,
  );
});

test('a first term that arrives alone keeps its minus', () => {
  // −2x − 1 = 3x + 14: moving the −2x makes the left side "−1 + 2x"
  const moved = moveTerm(startTranspose(negative), 'a', '+');
  assert.equal(plain(writeEquation(moved)), '-1 = 3x + 14 + 2x');
  // A side with nothing left is 0
  const empty = moveTerm(
    moveTerm(startTranspose(negative), 'a', '+'),
    'b',
    '+',
  );
  assert.equal(plain(writeEquation(empty)), '0 = 3x + 14 + 2x + 1');
});

test('the right answer: both terms arrive with the opposite sign', () => {
  assert.equal(plain(transposedEquation(book)), '5x - 3x = 6 + 4');
  assert.equal(plain(transposedEquation(negative)), '-2x - 3x = 14 + 1');
  // A negative term on the right arrives positive
  assert.equal(
    plain(transposedEquation({ a: 9, b: 8, c: -4, d: 20 })),
    '9x + 4x = 20 - 8',
  );
  assert.deepEqual(correctMoves(book), [
    { id: 'c', sign: '−' },
    { id: 'b', sign: '+' },
  ]);
});

test('each mistake is told apart', () => {
  const mistake = (moves) => {
    const terms = moves.reduce(
      (now, [id, sign]) => moveTerm(now, id, sign),
      startTranspose(book),
    );
    return transposeMistake(book, writeEquation(terms));
  };
  assert.equal(
    mistake([
      ['c', '−'],
      ['b', '+'],
    ]),
    'right',
  );
  // Only one of the two terms moves
  assert.equal(mistake([['c', '−']]), 'only-x');
  assert.equal(mistake([['b', '+']]), 'only-number');
  // The sign of one is not changed, or of both
  assert.equal(
    mistake([
      ['c', '+'],
      ['b', '+'],
    ]),
    'sign-x',
  );
  assert.equal(
    mistake([
      ['c', '−'],
      ['b', '−'],
    ]),
    'sign-number',
  );
  assert.equal(
    mistake([
      ['c', '+'],
      ['b', '−'],
    ]),
    'signs',
  );
  // A term of the wrong side, or nothing moved
  assert.equal(
    mistake([
      ['a', '−'],
      ['b', '+'],
    ]),
    'other',
  );
  assert.equal(mistake([]), 'other');
});
