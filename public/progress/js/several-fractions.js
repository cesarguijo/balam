// Exercise 1.20 of unit 3 (ADR 0143): several fractions and a number alone.
// The l.c.m. multiplies every term of both sides, also the number alone.
//   fraction and number:  px/a ± n = (rx + s)/b
//   two fractions:        (px + q)/a + (rx + s)/b = n
// Pure functions: numbers in, numbers or text out.

import { lcm } from './unlike-fractions.js';
import { writeTerms } from './two-term-fractions.js';

/**
 * The numbers of `px/a + n = (rx + s)/b`.
 * @typedef {{ shape: 'fraction-and-number', a: number, b: number, p: number,
 *   n: number, r: number, s: number }} FractionAndNumber
 */

/**
 * The numbers of `(px + q)/a + (rx + s)/b = n`.
 * @typedef {{ shape: 'two-fractions', a: number, b: number, p: number,
 *   q: number, r: number, s: number, n: number }} TwoFractions
 */

/** One denominator divides the other: the l.c.m. is the larger one. */
const DIVIDING_PAIRS = [
  [2, 4],
  [3, 6],
];

/** Neither denominator divides the other. */
const OTHER_PAIRS = [
  [2, 3],
  [2, 5],
  [2, 7],
  [3, 4],
  [4, 6],
];

const NBSP = ' ';

const gcd = (m, n) => (n === 0 ? m : gcd(n, m % n));

/** A whole number with the minus sign of the app. */
const signed = (n) => (n < 0 ? `−${-n}` : String(n));

/**
 * A fraction with one term on top, x over the bottom: "3x/4" (ADR 0102).
 * @param {number} p - The number with x, 1 or more.
 * @param {number} bottom - The denominator.
 * @returns {string} MathML.
 */
export function oneTermHtml(p, bottom) {
  const times = p === 1 ? '' : `<mn>${p}</mn>`;
  return `<math><mfrac><mrow>${times}<mi>x</mi></mrow><mn>${bottom}</mn></mfrac></math>`;
}

/**
 * The x terms and the loose numbers of both sides once multiplied by the
 * l.c.m. and without parentheses: `left.x`x + `left.loose` = `right.x`x +
 * `right.loose`. With two fractions all of them are on the left.
 * @param {FractionAndNumber | TwoFractions} numbers - The equation.
 * @returns {{ left: { x: number, loose: number },
 *   right: { x: number, loose: number } }} Everything whole.
 */
export function multiplied(numbers) {
  const { a, b, p, r, s } = numbers;
  const common = lcm(a, b);
  if (numbers.shape === 'fraction-and-number') {
    return {
      left: { x: (common / a) * p, loose: common * numbers.n },
      right: { x: (common / b) * r, loose: (common / b) * s },
    };
  }
  return {
    left: {
      x: (common / a) * p + (common / b) * r,
      loose: (common / a) * numbers.q + (common / b) * s,
    },
    right: { x: 0, loose: common * numbers.n },
  };
}

/**
 * The solution of the equation, from the multiplied one.
 * @param {FractionAndNumber | TwoFractions} numbers - The equation.
 * @returns {number} x.
 */
export function solutionOf(numbers) {
  const { left, right } = multiplied(numbers);
  return (right.loose - left.loose) / (left.x - right.x);
}

/**
 * The numbers of an equation of the first practice, `px/a ± n = (rx + s)/b`.
 * x is a multiple of `a` and `s` follows from the rest, so both sides are whole
 * at x. The fraction with two terms is never over the l.c.m. (it would end
 * × 1), so with 2,4 or 3,6 the larger denominator goes under px.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {FractionAndNumber} The numbers.
 */
export function fractionAndNumberNumbers(randomBetween) {
  const sign = () => (randomBetween(0, 1) === 1 ? 1 : -1);
  const pairs = [...DIVIDING_PAIRS, ...OTHER_PAIRS];
  let numbers;
  do {
    const pair = pairs[randomBetween(0, pairs.length - 1)];
    const dividing = DIVIDING_PAIRS.includes(pair);
    const [a, b] =
      dividing || sign() === -1 ? [pair[1], pair[0]] : [pair[0], pair[1]];
    const p = randomBetween(1, 5);
    const r = randomBetween(1, 5);
    const n = randomBetween(1, 9) * sign();
    const k = randomBetween(1, Math.floor(12 / a)) * sign();
    const s = b * (p * k + n) - r * a * k;
    numbers = { shape: 'fraction-and-number', a, b, p, n, r, s };
  } while (!isFairFractionAndNumber(numbers));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0143.
 * @param {FractionAndNumber} numbers - The equation.
 * @returns {boolean} True when the equation can be used.
 */
function isFairFractionAndNumber(numbers) {
  const { a, b, p, n, r, s } = numbers;
  const { left, right } = multiplied(numbers);
  const shown = [left.x, left.loose, right.x, right.loose];
  return (
    gcd(p, a) === 1 &&
    s !== 0 &&
    Math.abs(s) <= 9 &&
    left.x !== right.x &&
    shown.every((value) => Math.abs(value) <= 60) &&
    Math.abs(right.loose - left.loose) <= 60 &&
    Math.abs(solutionOf(numbers)) <= 12 &&
    // The task item c of the guide
    [a, b, p, n, r, s].join() !== '2,3,1,-4,1,-6' &&
    allDifferent([wholeOptions(numbers), multiplyOptions(numbers)])
  );
}

/**
 * The numbers of an equation of the second practice,
 * `(px + q)/a + (rx + s)/b = n`. The value of each fraction at x is chosen
 * first, so `q` and `s` follow and `n` is their sum.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {TwoFractions} The numbers.
 */
export function twoFractionsNumbers(randomBetween) {
  const sign = () => (randomBetween(0, 1) === 1 ? 1 : -1);
  let numbers;
  do {
    const pair = OTHER_PAIRS[randomBetween(0, OTHER_PAIRS.length - 1)];
    const [a, b] = sign() === 1 ? pair : [pair[1], pair[0]];
    const p = randomBetween(1, 5);
    const r = randomBetween(1, 5);
    const x = randomBetween(1, 12) * sign();
    const first = randomBetween(1, 9) * sign();
    const second = randomBetween(1, 9) * sign();
    numbers = {
      shape: 'two-fractions',
      a,
      b,
      p,
      q: a * first - p * x,
      r,
      s: b * second - r * x,
      n: first + second,
    };
  } while (!isFairTwoFractions(numbers));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0143.
 * @param {TwoFractions} numbers - The equation.
 * @returns {boolean} True when the equation can be used.
 */
function isFairTwoFractions(numbers) {
  const { a, b, p, q, r, s, n } = numbers;
  const common = lcm(a, b);
  const { left, right } = multiplied(numbers);
  // What the pupil writes: each product, the joined sides and n × l.c.m.
  const shown = [
    (common / a) * p,
    (common / a) * q,
    (common / b) * r,
    (common / b) * s,
    left.x,
    left.loose,
    right.loose,
  ];
  const key = [a, b, p, q, r, s, n].join();
  // The task item a of the guide, written in either order
  const taken = ['7,2,1,4,1,-8,3', '2,7,1,-8,1,4,3'];
  return (
    [q, s, n].every((value) => value !== 0 && Math.abs(value) <= 9) &&
    // No loose number of 0 in the right option or the wrong ones: "9x + 0"
    [left.loose, q + s, (common / a) * q - (common / b) * s].every(
      (loose) => loose !== 0,
    ) &&
    shown.every((value) => Math.abs(value) <= 60) &&
    // The last step moves one number: the sum of two that are 60 or less
    Math.abs(right.loose - left.loose) <= 120 &&
    !taken.includes(key) &&
    allDifferent([
      multiplyOptions(numbers),
      joinOptions(numbers),
      checkOptions(numbers),
    ])
  );
}

/**
 * Whether each list has no repeated option.
 * @param {(string | number)[][]} lists - The options of each screen.
 * @returns {boolean} True when the three of each list differ.
 */
function allDifferent(lists) {
  return lists.every((list) => new Set(list).size === list.length);
}

/**
 * "Which terms do you multiply by 6?": all of them, only the fractions, or only
 * the left side. The right one is first.
 * @param {{ all: string, onlyFractions: string, onlyLeft: string }} texts - The
 *   three options as the template writes them.
 * @returns {string[]} Three options, the right one first.
 */
export function whichTermsOptions({ all, onlyFractions, onlyLeft }) {
  return [all, onlyFractions, onlyLeft];
}

/**
 * "6 × (−4)": the product, the number not multiplied, and the minus lost.
 * @param {FractionAndNumber} numbers - The equation.
 * @returns {number[]} Three numbers, the right one first.
 */
export function wholeOptions({ a, b, n }) {
  const product = lcm(a, b) * n;
  return [product, n, -product];
}

/**
 * The whole equation without fractions. With a fraction and a number: right,
 * the number forgotten, and only the first term of the parenthesis multiplied.
 * With two fractions (parentheses still there): right, the number forgotten,
 * and the l.c.m. instead of the l.c.m. divided by the bottom.
 * @param {FractionAndNumber | TwoFractions} numbers - The equation.
 * @returns {string[]} Three options, the right one first.
 */
export function multiplyOptions(numbers) {
  const { a, b, p, r, s } = numbers;
  const common = lcm(a, b);
  const equation = (first, second) => `${first}${NBSP}=${NBSP}${second}`;
  if (numbers.shape === 'fraction-and-number') {
    const { left, right } = multiplied(numbers);
    return [
      equation(
        writeTerms(left.x, left.loose),
        writeTerms(right.x, right.loose),
      ),
      equation(writeTerms(left.x, numbers.n), writeTerms(right.x, right.loose)),
      equation(writeTerms(left.x, left.loose), writeTerms(right.x, s)),
    ];
  }
  const { q, n } = numbers;
  const sum = (first, second) =>
    `(${writeTerms(p, q)})${NBSP}×${NBSP}${first}${NBSP}+${NBSP}(${writeTerms(r, s)})${NBSP}×${NBSP}${second}`;
  return [
    equation(sum(common / a, common / b), signed(common * n)),
    equation(sum(common / a, common / b), signed(n)),
    equation(sum(common, common), signed(common * n)),
  ];
}

/**
 * "Remove the parentheses and join like terms": right, only the first term of
 * each parenthesis multiplied, and the minus of the second one lost.
 * @param {TwoFractions} numbers - The equation.
 * @returns {string[]} Three options, the right one first.
 */
export function joinOptions({ a, b, p, q, r, s, n }) {
  const common = lcm(a, b);
  const x = (common / a) * p + (common / b) * r;
  const equation = (loose) =>
    `${writeTerms(x, loose)}${NBSP}=${NBSP}${signed(common * n)}`;
  const first = (common / a) * q;
  const second = (common / b) * s;
  return [equation(first + second), equation(q + s), equation(first - second)];
}

/**
 * "How much is the second fraction?": its value, without its sign, and the top
 * not divided by the bottom.
 * @param {TwoFractions} numbers - The equation.
 * @returns {number[]} Three numbers, the right one first.
 */
export function checkOptions(numbers) {
  const { b, r, s } = numbers;
  const top = r * solutionOf(numbers) + s;
  return [top / b, -top / b, top];
}
