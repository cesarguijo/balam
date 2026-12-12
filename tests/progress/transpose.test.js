import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  correctMoves,
  expandedNumbers,
  fullEquationNumbers,
  parenthesesNumbers,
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

// Exercise 1.12 (ADR 0133): numbers for the full procedure
const draw = (count) =>
  Array.from({ length: count }, () =>
    fullEquationNumbers(
      (min, max) => min + Math.floor(Math.random() * (max - min + 1)),
    ),
  );
const TASK_NUMBERS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 20, 25];

test('fullEquationNumbers: the solution is a whole number and a − c is 2 to 9 in size', () => {
  for (const { a, b, c, d } of draw(500)) {
    const joined = a - c;
    assert.ok(Math.abs(joined) >= 2 && Math.abs(joined) <= 9);
    assert.ok((d - b) % joined === 0);
    assert.ok(a !== 0 && c !== 0 && d !== 0);
    // Small numbers: nothing like 22x
    assert.ok(Math.abs(a) <= 15 && Math.abs(c) <= 15);
  }
});

test('fullEquationNumbers: no number of the task items is used', () => {
  for (const { a, b, c, d } of draw(500)) {
    for (const n of [a, b, c, d]) {
      assert.ok(!TASK_NUMBERS.includes(Math.abs(n)), `${n} is in the task`);
    }
  }
});

test('fullEquationNumbers: most equations end with a negative number glued to x, and the solution has both signs', () => {
  const sample = draw(500);
  const negative = sample.filter(({ a, c }) => a - c < 0).length;
  assert.ok(negative > 200 && negative < 450, `negative: ${negative}`);
  const solutions = sample.map(({ a, b, c, d }) => (d - b) / (a - c));
  assert.ok(solutions.some((x) => x < 0));
  assert.ok(solutions.some((x) => x > 0));
});

test('fullEquationNumbers: sometimes the loose number goes first on the right', () => {
  const sample = draw(300);
  assert.ok(sample.some(({ looseFirst }) => looseFirst));
  assert.ok(sample.some(({ looseFirst }) => !looseFirst));
});

// Exercise 1.13 (ADR 0134): numbers for equations with parentheses
const drawParentheses = (count) =>
  Array.from({ length: count }, () =>
    parenthesesNumbers(
      (min, max) => min + Math.floor(Math.random() * (max - min + 1)),
    ),
  );

test('parenthesesNumbers: without parentheses the solution is a whole number and the x end up positive', () => {
  for (const numbers of drawParentheses(500)) {
    const { a, b, c, d } = expandedNumbers(numbers);
    const joined = a - c;
    assert.ok(joined >= 1 && joined <= 4, `joined: ${joined}`);
    assert.ok((d - b) % joined === 0);
    assert.ok(b !== 0 && d !== 0);
  }
});

test('parenthesesNumbers: the number outside is 2 to 5, and nothing is written as 1x', () => {
  for (const { k, p, m, n } of drawParentheses(500)) {
    assert.ok(k >= 2 && k <= 5);
    // Never "3 × 3x": the two numbers would be confused
    assert.notEqual(k, p);
    assert.ok(Math.abs(m) >= 2, `m: ${m}`);
    assert.ok(Math.abs(n) <= 50);
  }
});

test('parenthesesNumbers: the solution avoids the task ones (3, 4, 5)', () => {
  for (const numbers of drawParentheses(500)) {
    const { a, b, c, d } = expandedNumbers(numbers);
    const x = (d - b) / (a - c);
    assert.ok(![3, 4, 5].includes(Math.abs(x)), `x: ${x}`);
  }
});

test('parenthesesNumbers: both signs inside, parentheses on both sides, and sometimes x alone', () => {
  const sample = drawParentheses(400);
  assert.ok(sample.some(({ q }) => q < 0));
  assert.ok(sample.some(({ q }) => q > 0));
  assert.ok(sample.some(({ parensRight }) => parensRight));
  assert.ok(sample.some(({ parensRight }) => !parensRight));
  const joined = sample.map((numbers) => {
    const { a, c } = expandedNumbers(numbers);
    return a - c;
  });
  assert.ok(joined.includes(1));
  assert.ok(joined.some((value) => value > 1));
});

test('expandedNumbers: the side with parentheses is multiplied out', () => {
  // 3(5x − 4) = 10x + 8  →  15x − 12 = 10x + 8
  assert.deepEqual(expandedNumbers({ k: 3, p: 5, q: -4, m: 10, n: 8 }), {
    a: 15,
    b: -12,
    c: 10,
    d: 8,
  });
  // 4x − 2 = 3(x + 1)  →  4x − 2 = 3x + 3
  assert.deepEqual(
    expandedNumbers({ k: 3, p: 1, q: 1, m: 4, n: -2, parensRight: true }),
    { a: 4, b: -2, c: 3, d: 3 },
  );
});
