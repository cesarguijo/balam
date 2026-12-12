/**
 * @file Moving terms across the equals sign by tapping (ADR 0132). The child
 * taps a term and chooses the sign it arrives with; the app never changes the
 * sign by itself. Pure functions: the screen only draws what they return.
 */

/**
 * @typedef {'left' | 'right'} Side
 * @typedef {'+' | '−'} Sign
 * @typedef {object} Term
 * @property {'a' | 'b' | 'c' | 'd'} id - Where it starts: a and b are on the left, c and d on the right.
 * @property {number} size - Without sign, e.g. 4 for −4x.
 * @property {boolean} isX - True if it has x (a and c).
 * @property {Sign} given - Its sign in the equation as given.
 * @property {Sign} sign - Its sign now.
 * @property {Side} home - Its side in the equation as given.
 * @property {Side} side - Its side now.
 * @property {boolean} moved - True if it crossed the equals sign.
 */

/**
 * The four numbers of `ax + b = cx + d`, with their signs.
 * `looseFirst` (exercise 1.12) writes the right side as `d + cx`.
 * @typedef {{ a: number, b: number, c: number, d: number, looseFirst?: boolean }} TransposeNumbers
 */

const NBSP = ' ';

/** @param {number} n @returns {Sign} */
const signOf = (n) => (n < 0 ? '−' : '+');

/** @param {Sign} sign @returns {Sign} */
const opposite = (sign) => (sign === '+' ? '−' : '+');

/**
 * The equation as given, with nothing moved.
 * @param {TransposeNumbers} numbers - E.g. 5, −4, 3 and 6 for 5x − 4 = 3x + 6.
 * @returns {Term[]} The four terms, in order a, b, c, d.
 */
export function startTranspose({ a, b, c, d }) {
  /** @type {[Term['id'], number, boolean, Side][]} */
  const given = [
    ['a', a, true, 'left'],
    ['b', b, false, 'left'],
    ['c', c, true, 'right'],
    ['d', d, false, 'right'],
  ];
  return given.map(([id, n, isX, side]) => ({
    id,
    size: Math.abs(n),
    isX,
    given: signOf(n),
    sign: signOf(n),
    home: side,
    side,
    moved: false,
  }));
}

/**
 * Moves a term to the other side with the sign the child chose. A term that
 * already moved goes back home with its own sign: that is how a mistake is
 * corrected.
 * @param {Term[]} terms - The equation now.
 * @param {Term['id']} id - The term tapped.
 * @param {Sign} sign - The sign it arrives with.
 * @returns {Term[]} The equation after the move; the one it receives does not change.
 */
export function moveTerm(terms, id, sign) {
  return terms.map((term) => {
    if (term.id !== id) return term;
    if (term.moved) {
      return { ...term, side: term.home, sign: term.given, moved: false };
    }
    return {
      ...term,
      side: term.home === 'left' ? 'right' : 'left',
      sign,
      moved: true,
    };
  });
}

/**
 * The terms of one side, in the order they are written: first the ones that
 * stayed, then the ones that arrived.
 * @param {Term[]} terms - The equation now.
 * @param {Side} side - Which side.
 * @returns {Term[]} Its terms.
 */
export function termsOf(terms, side) {
  const here = terms.filter((term) => term.side === side);
  return [...here.filter((t) => !t.moved), ...here.filter((t) => t.moved)];
}

/**
 * A term without its sign: "4", "3x" or "x".
 * @param {Term} term - The term.
 * @returns {string} E.g. "3x".
 */
export function bodyOf({ size, isX }) {
  if (!isX) return String(size);
  return size === 1 ? 'x' : `${size}x`;
}

/**
 * How a term is written on its button. The first term of a side has no sign
 * if it is positive: "5x", "−4"; the others always have it: "+6", "−3x".
 * @param {Term} term - The term.
 * @param {boolean} isFirst - True if it is the first of its side.
 * @returns {string} E.g. "−3x".
 */
export function termText(term, isFirst) {
  const body = bodyOf(term);
  if (isFirst) return term.sign === '−' ? `−${body}` : body;
  return `${term.sign}${body}`;
}

/**
 * One side of the equation written as in the notebook, with hard spaces so it
 * never breaks across lines: "5x − 3x".
 * @param {Term[]} terms - The equation now.
 * @param {Side} side - Which side.
 * @returns {string} The side, or "0" if no term is left.
 */
export function writeSide(terms, side) {
  const here = termsOf(terms, side);
  if (here.length === 0) return '0';
  return here
    .map((term, i) =>
      i === 0 ? termText(term, true) : `${term.sign}${NBSP}${bodyOf(term)}`,
    )
    .join(NBSP);
}

/**
 * The whole equation: "5x − 3x = 6 + 4". It is the answer of the question.
 * @param {Term[]} terms - The equation now.
 * @returns {string} The equation.
 */
export function writeEquation(terms) {
  return `${writeSide(terms, 'left')}${NBSP}=${NBSP}${writeSide(terms, 'right')}`;
}

/**
 * The two moves of the class rule (x to the left, numbers to the right): the
 * term with x on the right and the loose number on the left, each with the
 * opposite sign.
 * @param {TransposeNumbers} numbers - The equation.
 * @returns {{ id: Term['id'], sign: Sign }[]} The moves.
 */
export function correctMoves({ b, c }) {
  return [
    { id: 'c', sign: opposite(signOf(c)) },
    { id: 'b', sign: opposite(signOf(b)) },
  ];
}

/**
 * The equation after some moves, each one with the sign chosen.
 * @param {TransposeNumbers} numbers - The equation.
 * @param {{ id: Term['id'], sign: Sign }[]} moves - What the child does.
 * @returns {string} The equation written.
 */
export function writeMoves(numbers, moves) {
  const done = moves.reduce(
    (terms, { id, sign }) => moveTerm(terms, id, sign),
    startTranspose(numbers),
  );
  return writeEquation(done);
}

/**
 * The right answer: `5x − 4 = 3x + 6` becomes `5x − 3x = 6 + 4`.
 * @param {TransposeNumbers} numbers - The equation.
 * @returns {string} The equation written.
 */
export function transposedEquation(numbers) {
  return writeMoves(numbers, correctMoves(numbers));
}

/**
 * Which mistake an answer is, to tell the child why.
 * - `right`: the answer is the right one.
 * - `only-x`: the term with x moved, the loose number did not.
 * - `only-number`: the loose number moved, the term with x did not.
 * - `sign-x`: both moved, but the term with x kept its sign.
 * - `sign-number`: both moved, but the loose number kept its sign.
 * - `signs`: both moved and neither changed its sign.
 * - `other`: anything else (a term of the wrong side, or a half-done move).
 * @param {TransposeNumbers} numbers - The equation.
 * @param {string} chosen - The equation the child left.
 * @returns {'right' | 'only-x' | 'only-number' | 'sign-x' | 'sign-number' | 'signs' | 'other'}
 */
export function transposeMistake(numbers, chosen) {
  const [x, loose] = correctMoves(numbers);
  const kept = (move) => ({ ...move, sign: opposite(move.sign) });
  const cases = /** @type {const} */ ([
    ['right', [x, loose]],
    ['only-x', [x]],
    ['only-number', [loose]],
    ['sign-x', [kept(x), loose]],
    ['sign-number', [x, kept(loose)]],
    ['signs', [kept(x), kept(loose)]],
  ]);
  const found = cases.find(
    ([, moves]) => writeMoves(numbers, [...moves]) === chosen,
  );
  return found ? found[0] : 'other';
}

// Numbers of the task items of exercise 1.12 (ADR 0133): none is used.
const TASK_NUMBERS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 20, 25];

/**
 * The numbers of an equation for exercise 1.12: `ax + b = cx + d` with a whole
 * solution. Two out of three times `a − c` is negative, so the child must
 * divide by a negative number; the solution has either sign.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {TransposeNumbers} The numbers.
 */
export function fullEquationNumbers(randomBetween) {
  const sign = () => (randomBetween(0, 1) ? 1 : -1);
  const solutions = [2, 5, 7, 8, 9];
  const isNew = (n) => !TASK_NUMBERS.includes(Math.abs(n));
  let numbers;
  do {
    const joined = randomBetween(2, 9) * (randomBetween(0, 2) < 2 ? -1 : 1);
    const c = randomBetween(7, 13) * sign();
    const x = solutions[randomBetween(0, solutions.length - 1)] * sign();
    const b = randomBetween(11, 13) * sign();
    numbers = { a: c + joined, b, c, d: b + joined * x };
  } while (
    numbers.a === 0 ||
    numbers.d === 0 ||
    !isNew(numbers.a) ||
    !isNew(numbers.c) ||
    !isNew(numbers.d) ||
    Math.abs(numbers.a) > 15 ||
    Math.abs(numbers.d) > 40
  );
  return { ...numbers, looseFirst: randomBetween(0, 2) === 0 };
}

/**
 * The numbers of an equation with parentheses (exercise 1.13, ADR 0134):
 * `k(px + q) = mx + n`, or `mx + n = k(px + q)` with `parensRight`.
 * @typedef {{ k: number, p: number, q: number, m: number, n: number, parensRight?: boolean }} ParenthesesNumbers
 */

/**
 * The numbers of an equation for exercise 1.13. Without the parentheses, the
 * x left on the left are positive (the negative case was 1.12), and one out of
 * four times only `x` is left, so nothing is divided (item c of the task).
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {ParenthesesNumbers} The numbers.
 */
export function parenthesesNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  let numbers;
  do {
    const k = randomBetween(2, 5);
    const p = randomBetween(1, 3);
    // The loose numbers of the task (1, 2 and 4) are not used
    const q = pick([5, 7, 9]) * pick([1, -1]);
    const joined = randomBetween(0, 3) === 0 ? 1 : randomBetween(2, 4);
    // Solutions 3, 4 and 5 are those of the task
    const x = pick([2, 6, 7]) * (randomBetween(0, 3) === 0 ? -1 : 1);
    const parensRight = randomBetween(0, 2) === 0;
    numbers = parensRight
      ? // mx + n = (kp)x + kq, with m − kp = joined
        { k, p, q, m: k * p + joined, n: k * q - joined * x, parensRight }
      : // (kp)x + kq = mx + n, with kp − m = joined
        { k, p, q, m: k * p - joined, n: k * q + joined * x, parensRight };
  } while (
    // Never written as 1x or −1x, and never "3 × 3x": the two numbers would
    // be confused (it also keeps k + p from being the right answer, 2 × 2)
    Math.abs(numbers.m) <= 1 ||
    numbers.n === 0 ||
    Math.abs(numbers.n) > 50 ||
    numbers.k === numbers.p
  );
  return numbers;
}

/**
 * The equation once the parentheses are gone, as `ax + b = cx + d`.
 * @param {ParenthesesNumbers} numbers - The equation with parentheses.
 * @returns {TransposeNumbers} The numbers without parentheses.
 */
export function expandedNumbers({ k, p, q, m, n, parensRight }) {
  return parensRight
    ? { a: m, b: n, c: k * p, d: k * q }
    : { a: k * p, b: k * q, c: m, d: n };
}
