/**
 * @file Sharing problems (exercise 2.2, ADR 0145): `a` each leaves `f` short,
 * `b` each leaves `s` over. Pure functions: the numbers of a problem, and the
 * words of its statement.
 */

import { BUYERS } from './money.js';

/**
 * The numbers of a sharing problem. The bag is the same in both cases.
 * - `x` children; `b` each leaves `s` over; `a = b + d` each leaves `f` short.
 * - `bag = b·x + s = a·x − f`.
 * - `shortFirst`: the statement gives the short case first (`8x − 3 = 7x + 4`).
 * - `thing`, `people` and `giver` are positions in THINGS, PEOPLE and GIVERS.
 * @typedef {{ x: number, a: number, b: number, s: number, f: number, bag: number, shortFirst: boolean, thing: number, people: number, giver: number }} SharingNumbers
 */

/** What is shared, in plural. */
export const THINGS = ['confites', 'galletas', 'lápices', 'tarjetas'];

/** Who receives it, in plural. */
export const PEOPLE = ['niños', 'amigos', 'estudiantes'];

/**
 * The numbers of a sharing problem. `x` is 3 to 12 children, `b` is 3 to 9 and
 * `a` is 1 or 2 more. What is left over is at least 1, and what is short is at
 * least 1 and less than `a`, so every child but one gets the full amount.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {SharingNumbers} The numbers.
 */
export function sharingNumbers(randomBetween) {
  let numbers;
  do {
    const x = randomBetween(3, 12);
    const b = randomBetween(3, 9);
    const d = randomBetween(1, 2);
    const a = b + d;
    // f = d·x − s must be from 1 to a − 1
    const s = randomBetween(Math.max(1, d * x - a + 1), d * x - 1);
    numbers = {
      x,
      a,
      b,
      s,
      f: d * x - s,
      bag: b * x + s,
      shortFirst: randomBetween(0, 1) === 1,
      thing: randomBetween(0, THINGS.length - 1),
      people: randomBetween(0, PEOPLE.length - 1),
      giver: randomBetween(0, BUYERS.length - 1),
    };
  } while (!isFair(numbers));
  return numbers;
}

/**
 * The small problem of the first practice, told with dots (ADR 0145): `x` is 3
 * or 4 children, `b` is 2 or 3 and `a = b + 1`, so one more each takes what was
 * left over and what was short: `s + f = x`. `s`, `f`, `a` and `b` are all
 * different, so no option repeats. Only `x = 3, b = 3` allows it: two problems.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {SharingNumbers} The numbers.
 */
export function smallSharingNumbers(randomBetween) {
  let numbers;
  do {
    const x = randomBetween(3, 4);
    const b = randomBetween(2, 3);
    const a = b + 1;
    const s = randomBetween(1, x - 1);
    numbers = {
      x,
      a,
      b,
      s,
      f: x - s,
      bag: b * x + s,
      shortFirst: randomBetween(0, 1) === 1,
      thing: randomBetween(0, THINGS.length - 1),
      people: randomBetween(0, PEOPLE.length - 1),
      giver: randomBetween(0, BUYERS.length - 1),
    };
  } while (new Set([numbers.a, numbers.b, numbers.s, numbers.f]).size < 4);
  return numbers;
}

// (a, f, b, s) of the task, the example and the extra of the guide
const USED = ['8,3,7,4', '9,2,6,7', '8,6,6,8'];

/**
 * Whether the numbers follow the rules of ADR 0145. `s ≠ b` and `f ≠ a`, so
 * the options with the numbers swapped (`4x + 7`, `3x − 8`) are never the right
 * one. The bag is never `x`, because `b ≥ 3`.
 * @param {SharingNumbers} numbers - The problem.
 * @returns {boolean} True when it can be used.
 */
function isFair({ a, b, s, f }) {
  return s !== b && f !== a && !USED.includes([a, f, b, s].join());
}

const NBSP = ' ';
const plus = `${NBSP}+${NBSP}`;
const minus = `${NBSP}−${NBSP}`;

/** A coefficient: 1 is written `x`, not `1x`. */
const times = (n) => (n === 1 ? 'x' : `${n}x`);

/**
 * The two cases written with x, and the mistakes pupils make (ADR 0145).
 * Left over adds to what was given out; short subtracts from what was needed.
 * @param {SharingNumbers} numbers - The problem.
 * @returns {{ over: { right: string, wrong: string[] }, short: { right: string, wrong: string[] } }}
 *   For each case, the right expression and two wrong ones: the sign reversed
 *   and the numbers swapped.
 */
export function sharingCases({ a, b, s, f }) {
  return {
    over: {
      right: `${times(b)}${plus}${s}`,
      wrong: [`${times(b)}${minus}${s}`, `${times(s)}${plus}${b}`],
    },
    short: {
      right: `${times(a)}${minus}${f}`,
      wrong: [`${times(a)}${plus}${f}`, `${times(f)}${minus}${a}`],
    },
  };
}

/**
 * The equation: both cases are the same bag. Both sides follow the order of
 * the statement, so the word order gives nothing away.
 * @param {SharingNumbers} numbers - The problem.
 * @returns {{ right: string, wrong: string[] }} The right one and three
 *   mistakes: signs reversed, both subtract, one case equal to a number of the
 *   story.
 */
export function sharingEquations({ a, b, s, f, shortFirst }) {
  const equals = `${NBSP}=${NBSP}`;
  const write = (short, over) =>
    shortFirst ? `${short}${equals}${over}` : `${over}${equals}${short}`;
  const { over, short } = sharingCases({ a, b, s, f });
  return {
    right: write(short.right, over.right),
    wrong: [
      write(short.wrong[0], over.wrong[0]),
      write(short.right, over.wrong[0]),
      shortFirst ? `${short.right}${equals}${s}` : `${over.right}${equals}${f}`,
    ],
  };
}

/**
 * One way of sharing, drawn with dots (stages 1 and 2, ADR 0145).
 * @typedef {object} DotCase
 * @property {'over' | 'short'} kind - `b` each (some left over) or `a` each
 *   (some short).
 * @property {number} left - Dots that stay in the bag at the end: `s` or 0.
 * @property {number[]} given - Dots each container gets, container 1 first.
 * @property {number} missing - Empty dots of the last container: 0 or `f`.
 * @property {number} width - Every container is `a` dots wide, in both cases,
 *   so the containers line up in columns.
 * @property {boolean} outlineBag - The dots left in the bag have the outline.
 * @property {boolean} outlineMissing - The empty dots have the outline.
 */

/**
 * What the drawing with dots shows at each step. `count` shows only its case;
 * `discover` shows both, in the order of the statement. The outline goes on
 * what the question asks: the dots left in the bag, or the empty dots.
 * @param {{ x: number, a: number, b: number, s: number, f: number, shortFirst: boolean, focus: 'over' | 'short' | 'both' }} bar -
 *   The problem, and the case the question talks about.
 * @returns {DotCase[]} The cases, top to bottom.
 * @example
 * sharingDotCases({ x: 3, a: 4, b: 3, s: 1, f: 2, shortFirst: false,
 *   focus: 'short' });
 * // [{ kind: 'short', left: 0, given: [4, 4, 2], missing: 2, width: 4,
 * //    outlineBag: false, outlineMissing: true }]
 */
export function sharingDotCases({ x, a, b, s, f, shortFirst, focus }) {
  const over = {
    kind: /** @type {const} */ ('over'),
    left: s,
    given: Array(x).fill(b),
    missing: 0,
    width: a,
    outlineBag: true,
    outlineMissing: false,
  };
  // Only the last child does not get the full amount: f < a
  const short = {
    kind: /** @type {const} */ ('short'),
    left: 0,
    given: [...Array(x - 1).fill(a), a - f],
    missing: f,
    width: a,
    outlineBag: false,
    outlineMissing: true,
  };
  if (focus === 'over') return [over];
  if (focus === 'short') return [short];
  return shortFirst ? [short, over] : [over, short];
}
