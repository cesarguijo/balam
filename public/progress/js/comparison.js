/**
 * @file Comparison problems (exercise 2.4, ADR 0147): two amounts, the long
 * one is the short one plus `d`, and together they make `total`. One letter:
 * x is the short one. Pure functions: the numbers of a problem, the options of
 * each question and the width of the bars.
 */

import { BUYERS } from './money.js';

/**
 * Two lengths, each with a name. The long one is always the second.
 * @typedef {object} LengthPair
 * @property {string} plural - E.g. "cintas".
 * @property {string} short - The short one, with its article: "la cinta amarilla".
 * @property {string} long - The long one, with its article: "la cinta verde".
 * @property {[string, string]} colors - The color of each one, as the name of
 *   the ribbon says (the bar is painted with it): short, then long.
 */

/** @type {LengthPair[]} */
export const LENGTHS = [
  {
    plural: 'cintas',
    short: 'la cinta amarilla',
    long: 'la cinta verde',
    colors: ['yellow', 'green'],
  },
  {
    plural: 'cuerdas',
    short: 'la cuerda azul',
    long: 'la cuerda roja',
    colors: ['blue', 'red'],
  },
  {
    plural: 'tablas',
    short: 'la tabla blanca',
    long: 'la tabla negra',
    colors: ['white', 'black'],
  },
];

/**
 * Two things for sale. The long one (the dearer) is always the second.
 * @typedef {object} GoodsPair
 * @property {string} short - The cheaper one, with its article: "el lápiz".
 * @property {string} long - The dearer one, with its article: "el cuaderno".
 */

/** @type {GoodsPair[]} */
export const GOODS = [
  { short: 'el lápiz', long: 'el cuaderno' },
  { short: 'el pan', long: 'el jugo' },
  { short: 'el borrador', long: 'el libro' },
];

/**
 * The numbers of a comparison problem.
 * - `x` is the short amount, `d` the difference (always even, `0 < d < x`) and
 *   `total = 2x + d` what both make together.
 * - `kind` says if the amounts are lengths (cm) or prices (lempiras); `pair`
 *   is a position in LENGTHS or GOODS; `person` a position in BUYERS.
 * - `trial` (only in small problems) is a number to try, `x ± 5`, never `x`.
 * @typedef {{ kind: 'length' | 'money', pair: number, person: number, x: number, d: number, total: number, trial?: number }} ComparisonNumbers
 */

// (x, d) of the task of the guide
const USED = ['45,10'];

/**
 * Whether the numbers can be used: `d` is even, `0 < d < x`, and the task is
 * never generated.
 * @param {{ x: number, d: number }} numbers - The amounts.
 * @returns {boolean} True when it can be used.
 */
function isFair({ x, d }) {
  return d % 2 === 0 && d > 0 && d < x && !USED.includes([x, d].join());
}

/**
 * The story, which is the same for small and large problems.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {'length' | 'money'} kind - What the amounts are.
 * @returns {Pick<ComparisonNumbers, 'kind' | 'pair' | 'person'>} The story.
 */
function story(randomBetween, kind) {
  const pairs = kind === 'length' ? LENGTHS : GOODS;
  return {
    kind,
    pair: randomBetween(0, pairs.length - 1),
    person: randomBetween(0, BUYERS.length - 1),
  };
}

/**
 * The small problem of the first practice (ADR 0147): lengths, `x` from 8 to
 * 15, `d` 4 or 6 and `x ≤ 3d`, so the total is at most 36 and the extra piece
 * is at least a seventh of both ribbons together. Small numbers, so the drawing is always
 * to scale. The trial number is `x ± 3`, and never `d`, so the options of
 * `count` (`2p + d`, `p + d`, `2p`) differ.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {ComparisonNumbers} The numbers.
 */
export function smallComparisonNumbers(randomBetween) {
  let numbers;
  do {
    const d = 2 * randomBetween(2, 3);
    const x = randomBetween(Math.max(8, d + 1), Math.min(15, 3 * d));
    numbers = {
      ...story(randomBetween, 'length'),
      x,
      d,
      total: 2 * x + d,
      trial: x + (randomBetween(0, 1) === 1 ? 3 : -3),
    };
    // p ≠ d, or `p + d` and `2p` would be the same option
  } while (!isFair(numbers) || numbers.trial === numbers.d);
  return numbers;
}

/**
 * The large problem of the second practice (ADR 0147), lengths or money at
 * random. Lengths: `x` from 50 to 200, `d` even from 10 to 80. Money: `x` from
 * 20 to 300, `d` even from 10 to 100. Always `d < x`.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {ComparisonNumbers} The numbers.
 */
export function comparisonNumbers(randomBetween) {
  let numbers;
  do {
    const kind = randomBetween(0, 1) === 1 ? 'length' : 'money';
    const [xRange, dRange] =
      kind === 'length'
        ? [
            [50, 200],
            [5, 40],
          ]
        : [
            [20, 300],
            [5, 50],
          ];
    const x = randomBetween(xRange[0], xRange[1]);
    const d = 2 * randomBetween(dRange[0], dRange[1]);
    numbers = { ...story(randomBetween, kind), x, d, total: 2 * x + d };
  } while (!isFair(numbers));
  return numbers;
}

const NBSP = ' ';
const equals = `${NBSP}=${NBSP}`;
const plus = `${NBSP}+${NBSP}`;
const minus = `${NBSP}−${NBSP}`;

/**
 * An amount with its unit, never split: "45 cm", "45 lempiras".
 * @param {number} n - How many.
 * @param {'length' | 'money'} kind - What the amount is.
 * @returns {string} E.g. "45 cm".
 */
export function amountText(n, kind) {
  return `${n}${NBSP}${kind === 'length' ? 'cm' : 'lempiras'}`;
}

/**
 * The equation: both bars together make the total. The right one puts the
 * short one first.
 * @param {Pick<ComparisonNumbers, 'd' | 'total'>} numbers - The problem.
 * @returns {{ right: string, wrong: string[] }} The right one and three
 *   mistakes: one amount forgotten, the same x for both, and the long one
 *   written with a minus.
 */
export function comparisonEquations({ d, total }) {
  const end = `${equals}${total}`;
  return {
    right: `x${plus}(x${plus}${d})${end}`,
    wrong: [
      `x${plus}${d}${end}`,
      `x${plus}x${end}`,
      `x${plus}(x${minus}${d})${end}`,
    ],
  };
}

/**
 * The long amount written with x.
 * @param {Pick<ComparisonNumbers, 'd'>} numbers - The problem.
 * @returns {{ right: string, wrong: string[] }} The right one and two
 *   mistakes: "d more" read as "d times", and the sign reversed.
 */
export function comparisonLong({ d }) {
  return {
    right: `x${plus}${d}`,
    wrong: [`${d}x`, `x${minus}${d}`],
  };
}

/**
 * The width of each bar for the drawing to scale, as a percentage of the long
 * bar (ADR 0147): the long bar is 100, the short one is `x` out of `x + d`
 * and the extra piece is what is left.
 * @param {Pick<ComparisonNumbers, 'x' | 'd'>} numbers - The problem.
 * @returns {{ long: number, short: number, extra: number }} The widths.
 */
export function comparisonWidths({ x, d }) {
  const short = Math.round((x * 100) / (x + d));
  return { long: 100, short, extra: 100 - short };
}
