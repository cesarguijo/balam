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

/**
 * The numbers of an equation with parentheses on both sides (exercise 1.14,
 * ADR 0136): `j(rx + s) + R = L − m(px + q)`. The number outside on the right
 * is negative and hidden as a subtraction (`5 − 4(…)`, item b of the task).
 * @typedef {{ j: number, r: number, s: number, R: number, L: number, m: number, p: number, q: number }} BothParenthesesNumbers
 */

/**
 * The numbers of an equation for exercise 1.14, with a whole solution.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {BothParenthesesNumbers} The numbers.
 */
export function bothParenthesesNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const signed = () => randomBetween(1, 6) * pick([1, -1]);
  let numbers;
  let x;
  do {
    // Solutions 1 and −4 are those of the task, 3 that of the example
    x = pick([2, 5, 6, -2, -3, -5]);
    const [j, r, s] = [randomBetween(2, 5), randomBetween(1, 3), signed()];
    const [L, m, p, q] = [
      randomBetween(2, 9),
      randomBetween(2, 5),
      randomBetween(2, 4),
      signed(),
    ];
    // R is whatever makes both sides equal for x
    const R = L - m * (p * x + q) - j * (r * x + s);
    numbers = { j, r, s, R, L, m, p, q };
  } while (!isFairBothParentheses(numbers));
  return numbers;
}

/**
 * Says whether an equation for exercise 1.14 can be asked: no loose number is
 * 0, no wrong option repeats the right one, and the numbers stay small.
 * @param {BothParenthesesNumbers} numbers
 * @returns {boolean}
 */
export function isFairBothParentheses({ j, r, s, R, L, m, p, q }) {
  const { b, d } = joinedNumbers({ j, r, s, R, L, m, p, q });
  return (
    R !== 0 &&
    Math.abs(R) <= 15 &&
    b !== 0 &&
    d !== 0 &&
    Math.abs(b) <= 60 &&
    Math.abs(d) <= 60 &&
    // The wrong joins (a sign lost) are never 0 nor the right one
    s * j - R !== 0 &&
    -L - m * q !== 0 &&
    // "4 × 4x" or "2 × 2x": the two numbers would be confused
    m !== p &&
    j !== r &&
    // 5 − 4(…) read as 1(…) or as 4(…) must be three different options
    L !== m &&
    L !== 2 * m &&
    // Not the task item b, 5 − 4(3x + 1)
    !(L === 5 && m === 4 && p === 3)
  );
}

/**
 * The equation once the parentheses are gone and each side is joined, as
 * `ax + b = d + cx`: the right side keeps its loose number first.
 * @param {BothParenthesesNumbers} numbers - The equation with parentheses.
 * @returns {TransposeNumbers} The joined equation.
 */
export function joinedNumbers({ j, r, s, R, L, m, p, q }) {
  return { a: j * r, b: j * s + R, c: -m * p, d: L - m * q, looseFirst: true };
}

/**
 * The numbers of an equation with decimals (exercise 1.15, ADR 0137):
 * `x + d = 0.kx + w`, or `0.kx + w = x + d` with `bareRight`. The decimals are
 * kept as whole tenths (`k` 6 is 0.6), so no rounding can happen.
 * @typedef {{ k: number, w: number, d: number, bareRight: boolean }} DecimalNumbers
 */

/**
 * The numbers of an equation for exercise 1.15, with a whole solution.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ anySide?: boolean }} [options] - `anySide` (second practice) lets
 *   the bare x be on the right, so x can end with a negative number.
 * @returns {DecimalNumbers} The numbers.
 */
export function decimalNumbers(randomBetween, { anySide = false } = {}) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  let numbers;
  do {
    // Solutions 2, 3 and 4 are those of the task and the example
    const x = pick([1, 5, 6, 7, 8, 9]) * pick([1, -1]);
    const bareRight = anySide && randomBetween(0, 1) === 1;
    // With the bare x on the left, 0.9x would leave 1x: the answer would be
    // read directly. On the right it leaves −1x, as in item c
    const k = randomBetween(2, bareRight ? 9 : 8);
    const w = randomBetween(1, 9);
    // d is whatever makes both sides equal for x
    numbers = { k, w, d: 10 * w - (10 - k) * x, bareRight };
  } while (numbers.d <= 0 || numbers.d >= 100 || numbers.d % 10 === 0);
  return numbers;
}

/**
 * The numbers of an equation with hundredths (exercise 1.16, ADR 0138):
 * `0.tx + 0.dd = 0.hhx + w`, or the sides swapped with `tenthRight`. `t` is
 * kept in tenths (4 is 0.4); `d` and `h` in hundredths (25 is 0.25).
 * @typedef {{ t: number, d: number, h: number, w: number,
 *   tenthRight: boolean }} HundredthNumbers
 */

/**
 * The numbers of an equation for exercise 1.16, with a whole solution.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ anySide?: boolean }} [options] - `anySide` (second practice) lets
 *   the sides swap and x, w and the joined number be negative. The same
 *   option as `decimalNumbers`, so a practice can call either.
 * @returns {HundredthNumbers} The numbers.
 */
export function hundredthNumbers(randomBetween, { anySide = false } = {}) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const sign = () => (anySide ? pick([1, -1]) : 1);
  let numbers;
  do {
    // Solutions 2, 3 and 4 are those of the task and the example
    const x = pick([1, 5, 6, 7, 8, 9]) * sign();
    const t = randomBetween(1, 9);
    // Hundredths with x always end in 5, as in the guide
    const h = 10 * randomBetween(1, 9) + 5;
    const w = randomBetween(1, 9) * sign();
    const tenthRight = anySide && randomBetween(0, 1) === 1;
    // d is whatever makes both sides equal for x: 10tx + d = hx + 100w
    numbers = { t, d: 100 * w - (10 * t - h) * x, h, w, tenthRight };
  } while (!isFairHundredth(numbers, anySide));
  return numbers;
}

/**
 * Whether the numbers of exercise 1.16 follow the rules of ADR 0138.
 * @param {HundredthNumbers} numbers - The equation with hundredths.
 * @param {boolean} anySide - Second practice: the joined number may be
 *   negative.
 * @returns {boolean} True when the equation can be used.
 */
function isFairHundredth({ t, d, h }, anySide) {
  // Joined (10t − h) is 5, 15 or 25: the pupil never divides by 75. It is
  // never 0 or ±1, since h ends in 5
  const joined = anySide ? Math.abs(10 * t - h) : 10 * t - h;
  if (![5, 15, 25].includes(joined)) return false;
  // 0.dd is below 1 and is not 0
  if (d <= 0 || d >= 100) return false;
  // All decimals different, so the marked term is never ambiguous
  return d !== 10 * t && d !== h;
}

/**
 * The equation once both sides are multiplied by 10, as `ax + b = cx + d`:
 * the tenths become whole numbers, and the bare x becomes 10x.
 * @param {DecimalNumbers} numbers - The equation with decimals.
 * @returns {TransposeNumbers} The numbers without decimals.
 */
export function timesTen({ k, w, d, bareRight }) {
  return bareRight
    ? { a: k, b: 10 * w, c: 10, d }
    : { a: 10, b: d, c: k, d: 10 * w };
}

/** A number kept in tenths, written with its point: 6 → "0.6", 17 → "1.7". */
const tenths = (n) => (n / 10).toFixed(1);

/**
 * The options of a "multiply by 10" question of exercise 1.15: the right one
 * first, then the real mistakes (ADR 0137).
 * @param {DecimalNumbers} numbers - The equation with decimals.
 * @param {'decimal' | 'whole' | 'bare' | 'multiply'} step - The term being
 *   multiplied, or `multiply` for the whole equation.
 * @returns {string[]} The options, all different.
 */
export function timesTenOptions({ k, w, d, bareRight }, step) {
  // One side has x and the decimal number; the other, 0.kx and the whole one
  const side = (xTerm, loose) => `${xTerm}${NBSP}+${NBSP}${loose}`;
  const equation = (bare, other) =>
    (bareRight ? [other, bare] : [bare, other]).join(`${NBSP}=${NBSP}`);
  const bare = side('10x', d);
  const other = side(`${k}x`, 10 * w);
  const bareAsGiven = side('x', tenths(d));
  const otherAsGiven = side(`${tenths(k)}x`, w);
  return {
    // A zero added (0.30x), or the point moved two places
    decimal: [`${k}x`, `${tenths(k)}0x`, `${10 * k}x`],
    // Forgotten, or the point moved the wrong way
    whole: [`${10 * w}`, `${w}`, tenths(w)],
    // Forgotten, or added
    bare: ['10x', 'x', `x${NBSP}+${NBSP}10`],
    multiply: [
      equation(bare, other),
      // Only the terms with decimals: x and the whole number are forgotten
      equation(side('x', d), side(`${k}x`, w)),
      // Only the left side
      bareRight ? equation(bareAsGiven, other) : equation(bare, otherAsGiven),
    ],
  }[step];
}

/**
 * The equation once both sides are multiplied by 100, as `ax + b = cx + d`.
 * The tenth is kept in tenths, so it is multiplied by 10 to reach 100 times.
 * @param {HundredthNumbers} numbers - The equation with hundredths.
 * @returns {TransposeNumbers} The numbers without decimals.
 */
export function timesHundred({ t, d, h, w, tenthRight }) {
  return tenthRight
    ? { a: h, b: 100 * w, c: 10 * t, d }
    : { a: 10 * t, b: d, c: h, d: 100 * w };
}

/**
 * The options of "multiply by how much?", the right one first. It serves both
 * kinds of equation: 1.15 (tenths) and 1.16 (hundredths, which have `h`).
 * @param {DecimalNumbers | HundredthNumbers} numbers - The equation.
 * @returns {string[]} The options.
 */
export function factorOptions(numbers) {
  return 'h' in numbers ? ['100', '10', '1000'] : ['10', '100', '1000'];
}

/**
 * The options of a "multiply by 100" question of exercise 1.16: the right one
 * first, then the real mistakes (ADR 0138).
 * @param {HundredthNumbers} numbers - The equation with hundredths.
 * @param {'hundredth' | 'tenth' | 'whole' | 'multiply'} step - The term being
 *   multiplied, or `multiply` for the whole equation.
 * @returns {string[]} The options, all different.
 */
export function timesHundredOptions({ t, d, h, w, tenthRight }, step) {
  const side = (xTerm, loose) =>
    `${xTerm}${NBSP}${signOf(loose)}${NBSP}${Math.abs(loose)}`;
  // Each pair is [side of the tenth, side of the hundredth], in written order
  const inOrder = (pair) => (tenthRight ? [pair[1], pair[0]] : pair);
  const written = (sides) => sides.join(`${NBSP}=${NBSP}`);
  const given = inOrder([side(`${t / 10}x`, d / 100), side(`${h / 100}x`, w)]);
  const hundredfold = inOrder([side(`${10 * t}x`, d), side(`${h}x`, 100 * w)]);
  return {
    multiply: [
      written(hundredfold),
      // Only the terms with decimals: the whole number is forgotten
      written(inOrder([side(`${10 * t}x`, d), side(`${h}x`, w)])),
      // Only the left side
      written([hundredfold[0], given[1]]),
    ],
    whole: [`${100 * w}`, `${10 * w}`, `${w}`],
    tenth: [`${10 * t}x`, `${t}x`, `${t / 10}00x`],
    // Moved only one place (as with 10), or zeros added
    hundredth: [`${h}x`, `${h / 10}x`, `${h / 100}00x`],
  }[step];
}

/**
 * The numbers of the second practice of exercise 1.16: at random an equation
 * with tenths (1.15, times 10) or with hundredths (times 100), so choosing the
 * factor is a real choice. Both may have the sides swapped and negatives.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {DecimalNumbers | HundredthNumbers} The numbers.
 */
export function mixedDecimalNumbers(randomBetween) {
  const numbers = randomBetween(0, 1) ? hundredthNumbers : decimalNumbers;
  return numbers(randomBetween, { anySide: true });
}
