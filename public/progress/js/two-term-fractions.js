// Exercise 1.19 of unit 3 (ADR 0142): a fraction on each side with two terms
// on top, (px + q)/a = (rx + s)/b. The fraction bar groups them like a
// parenthesis. Pure functions: numbers in, numbers or text out.

import { lcm } from './unlike-fractions.js';

/**
 * The numbers of `(px + q)/a = (rx + s)/b`.
 * @typedef {{ a: number, b: number, p: number, q: number, r: number,
 *   s: number }} TwoTermNumbers
 */

/** The smaller denominator divides the larger one, as in the example. */
const MULTIPLE_PAIRS = [
  [2, 4],
  [2, 6],
  [3, 6],
  [4, 8],
  [5, 10],
];

/** Neither denominator divides the other (second practice). */
const OTHER_PAIRS = [
  [2, 3],
  [2, 5],
  [3, 4],
  [4, 6],
];

/** The example and the three task items of the guide, as `a,b,p,q,r,s`. */
const TAKEN = [
  '3,6,1,-2,1,4',
  '2,4,1,-4,1,2',
  '5,10,2,-7,1,-5',
  '6,2,5,-1,1,3',
];

/**
 * The numbers of an equation of exercise 1.19. The solution and `q` are chosen
 * first and `s` follows from them, so both are whole.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ anySide?: boolean }} [options] - `anySide` (second practice) adds
 *   the pairs where neither denominator divides the other, in either order.
 * @returns {TwoTermNumbers} The numbers.
 */
export function twoTermNumbers(randomBetween, { anySide = false } = {}) {
  const pairs = anySide ? [...MULTIPLE_PAIRS, ...OTHER_PAIRS] : MULTIPLE_PAIRS;
  const sign = () => (randomBetween(0, 1) === 1 ? 1 : -1);
  let numbers;
  let x;
  do {
    const pair = pairs[randomBetween(0, pairs.length - 1)];
    const [a, b] =
      anySide && sign() === 1 ? [pair[1], pair[0]] : [pair[0], pair[1]];
    const p = randomBetween(1, 5);
    const r = randomBetween(1, 5);
    const q = randomBetween(1, 9) * sign();
    x = randomBetween(1, 12) * sign();
    const s = (b * (p * x + q)) / a - r * x;
    numbers = { a, b, p, q, r, s };
  } while (!isFair(numbers, x, anySide));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0142.
 * @param {TwoTermNumbers} numbers - The equation.
 * @param {number} x - Its solution.
 * @param {boolean} checked - The practice substitutes x at the end, so each
 *   side must give a whole number.
 * @returns {boolean} True when the equation can be used.
 */
function isFair(numbers, x, checked) {
  const { a, b, p, q, r, s } = numbers;
  const value = (p * x + q) / a;
  const { left, right } = multiplied(numbers);
  const big = [
    left.x,
    left.loose,
    right.x,
    right.loose,
    right.loose - left.loose,
  ].some((n) => Math.abs(n) > 60);
  return (
    Number.isInteger(s) &&
    s !== 0 &&
    Math.abs(s) <= 9 &&
    left.x !== right.x &&
    !big &&
    (!checked || (Number.isInteger(value) && value !== 0)) &&
    !TAKEN.includes([a, b, p, q, r, s].join())
  );
}

/**
 * Both sides once multiplied by the l.c.m. and without parentheses:
 * `left.x`x + `left.loose` = `right.x`x + `right.loose`.
 * @param {TwoTermNumbers} numbers - The equation.
 * @returns {{ left: { x: number, loose: number },
 *   right: { x: number, loose: number } }} Everything whole.
 */
export function multiplied({ a, b, p, q, r, s }) {
  const common = lcm(a, b);
  return {
    left: { x: (common / a) * p, loose: (common / a) * q },
    right: { x: (common / b) * r, loose: (common / b) * s },
  };
}

const NBSP = ' ';

/** A term with x: the 1 is hidden (ADR 0114). */
const xTerm = (n) => (n === 1 ? 'x' : n === -1 ? '−x' : `${signed(n)}x`);

/** A whole number with the minus sign of the app. */
const signed = (n) => (n < 0 ? `−${-n}` : String(n));

/**
 * Two terms as written: "2x − 4".
 * @param {number} x - The number with x.
 * @param {number} loose - The loose number, not 0.
 * @returns {string} The text, with hard spaces.
 */
export const writeTerms = (x, loose) =>
  `${xTerm(x)}${NBSP}${loose < 0 ? '−' : '+'}${NBSP}${Math.abs(loose)}`;

/**
 * A fraction with two terms on top; no parenthesis, the bar groups them.
 * @param {number} p - The number with x, 1 or more.
 * @param {number} q - The loose number on top, not 0.
 * @param {number} bottom - The denominator.
 * @returns {string} MathML.
 */
export function twoTermHtml(p, q, bottom) {
  const times = p === 1 ? '' : `<mn>${p}</mn>`;
  const sign = q < 0 ? '−' : '+';
  return `<math><mfrac><mrow>${times}<mi>x</mi><mo>${sign}</mo><mn>${Math.abs(q)}</mn></mrow><mn>${bottom}</mn></mfrac></math>`;
}

/**
 * The side the new steps ask about: the one with the smaller denominator, so
 * what multiplies its parenthesis is 2 or more.
 * @param {TwoTermNumbers} numbers - The equation.
 * @returns {{ p: number, q: number, bottom: number, by: number }} `by` is the
 *   l.c.m. divided by the denominator.
 */
export function askedSide({ a, b, p, q, r, s }) {
  const side = a < b ? { p, q, bottom: a } : { p: r, q: s, bottom: b };
  return { ...side, by: lcm(a, b) / side.bottom };
}

/**
 * "6 × (x − 2)/3, what is left?": right, without the parenthesis, and
 * multiplied without dividing.
 * @param {TwoTermNumbers} numbers - The equation.
 * @returns {string[]} Three options, the right one first.
 */
export function simplifyOptions(numbers) {
  const { p, q, by } = askedSide(numbers);
  const top = writeTerms(p, q);
  const times = `${NBSP}×${NBSP}`;
  return [
    `(${top})${times}${by}`,
    `${top}${times}${by}`,
    `(${top})${times}${lcm(numbers.a, numbers.b)}`,
  ];
}

/**
 * "Which one needs a parenthesis?": two terms on top, one term, or both.
 * @param {TwoTermNumbers} numbers - The equation.
 * @param {string} both - The text of the third option.
 * @returns {string[]} Three options, the right one first.
 */
export function needsOptions(numbers, both) {
  const { p, q, bottom } = askedSide(numbers);
  const front = `${lcm(numbers.a, numbers.b)}${NBSP}×${NBSP}`;
  const oneTerm = `<math><mfrac><mn>1</mn><mn>${bottom}</mn></mfrac></math>x`;
  return [`${front}${twoTermHtml(p, q, bottom)}`, `${front}${oneTerm}`, both];
}

/**
 * "(x − 2) × 2 without parentheses": right, only the first term multiplied, and
 * the sign of the second one lost.
 * @param {TwoTermNumbers} numbers - The equation.
 * @returns {string[]} Three options, the right one first.
 */
export function expandOptions(numbers) {
  const { p, q, by } = askedSide(numbers);
  return [
    writeTerms(by * p, by * q),
    writeTerms(by * p, q),
    writeTerms(by * p, -by * q),
  ];
}

/**
 * The whole equation without fractions: right, only the first term of each side
 * multiplied, and multiplied by the l.c.m. without dividing.
 * @param {TwoTermNumbers} numbers - The equation.
 * @returns {string[]} Three options, the right one first.
 */
export function multiplyOptions(numbers) {
  const { a, b, p, q, r, s } = numbers;
  const common = lcm(a, b);
  const { left, right } = multiplied(numbers);
  const equation = (first, second) => `${first}${NBSP}=${NBSP}${second}`;
  return [
    equation(writeTerms(left.x, left.loose), writeTerms(right.x, right.loose)),
    equation(writeTerms(left.x, q), writeTerms(right.x, s)),
    equation(
      writeTerms(common * p, common * q),
      writeTerms(common * r, common * s),
    ),
  ];
}

/**
 * "How much is the other side?": the value both sides give, without its sign,
 * and without dividing.
 * @param {TwoTermNumbers} numbers - An equation whose sides give a whole number.
 * @returns {number[]} Three options, the right one first.
 */
export function checkOptions({ a, b, p, q, r, s }) {
  const x = (a * s - b * q) / (b * p - a * r);
  const value = (r * x + s) / b;
  return [value, -value, value * b];
}
