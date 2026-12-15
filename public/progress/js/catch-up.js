/**
 * @file Catch-up problems (exercise 2.3, ADR 0146): the first one leaves `h`
 * time units before the second, who is faster. When the second one reaches
 * the first, both have travelled the same distance. Pure functions: the
 * numbers of a problem, the options of each question, the table of the gap and
 * the lines of the solution.
 */

import { BUYERS } from './money.js';

/**
 * A way of travelling, with its units and the ranges of the large problems.
 * @typedef {object} Medium
 * @property {string} id - Name used in tests and in the catalog.
 * @property {string} by - How they travel, as the statement says it.
 * @property {string} speedUnit - E.g. "km/h".
 * @property {string} distanceUnit - E.g. "km".
 * @property {[string, string]} time - The time unit, singular and plural.
 * @property {number[]} firstSpeeds - What the first one can travel at.
 * @property {[number, number]} head - Least and most time units of head start.
 * @property {number} fastest - The second one never goes faster than this.
 */

/** Walking, bicycle and car (ADR 0146). */
export const MEDIA = /** @type {Medium[]} */ ([
  {
    id: 'walking',
    by: 'caminando',
    speedUnit: 'm/min',
    distanceUnit: 'm',
    time: ['minuto', 'minutos'],
    firstSpeeds: [40, 50, 60, 70, 80],
    head: [2, 10],
    fastest: 100,
  },
  {
    id: 'bicycle',
    by: 'en bicicleta',
    speedUnit: 'km/h',
    distanceUnit: 'km',
    time: ['hora', 'horas'],
    firstSpeeds: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    head: [1, 3],
    fastest: 30,
  },
  {
    id: 'car',
    by: 'en auto',
    speedUnit: 'km/h',
    distanceUnit: 'km',
    time: ['hora', 'horas'],
    firstSpeeds: [30, 40, 50, 60, 70, 80],
    head: [1, 3],
    fastest: 120,
  },
]);

/** Where both start, with its article. */
export const PLACES = ['la escuela', 'la plaza', 'el pueblo', 'la estación'];

/**
 * The numbers of a catch-up problem.
 * - `v1` is the speed of the one who leaves first, `v2 > v1` the speed of the
 *   one who leaves `h` time units later.
 * - `x` is the time of the second one until it catches up.
 * - `head = v1·h` is the distance the first one has when the second leaves,
 *   and `d = v2 − v1` is what the second one takes from it each time unit.
 * - `distance = v1(h + x) = v2·x` is where they meet.
 * - `fasterFirst`: the equation is written with the faster one on the left.
 * - `medium` is a position in MEDIA; `place`, `first` and `second` are
 *   positions in PLACES and BUYERS (`first ≠ second`).
 * @typedef {{ medium: number, place: number, first: number, second: number, v1: number, v2: number, h: number, x: number, d: number, head: number, distance: number, fasterFirst: boolean }} CatchUpNumbers
 */

// (v1, v2, h) of the task and of the example of the guide
const USED = ['50,70,2', '50,80,6'];

/**
 * The names, place and order of the equation, which are the same for small and
 * large problems.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {Pick<CatchUpNumbers, 'place' | 'first' | 'second' | 'fasterFirst'>}
 *   The story.
 */
function story(randomBetween) {
  const first = randomBetween(0, BUYERS.length - 1);
  // The other one: skip the first, so the two names always differ
  const other = randomBetween(0, BUYERS.length - 2);
  return {
    place: randomBetween(0, PLACES.length - 1),
    first,
    second: other >= first ? other + 1 : other,
    fasterFirst: randomBetween(0, 1) === 1,
  };
}

/**
 * A problem from its three speeds and times.
 * @param {number} medium - Position in MEDIA.
 * @param {{ v1: number, v2: number, h: number, x: number }} base - The numbers.
 * @param {ReturnType<typeof story>} told - The story.
 * @returns {CatchUpNumbers} The numbers.
 */
function build(medium, { v1, v2, h, x }, told) {
  return {
    medium,
    ...told,
    v1,
    v2,
    h,
    x,
    d: v2 - v1,
    head: v1 * h,
    distance: v2 * x,
  };
}

/**
 * The large problem of the second practice (ADR 0146): any medium, `x` from 2
 * to 12, and `d = v1·h / x` a whole number, so `v1(h + x) = v2·x` has a whole
 * solution. The second one never goes faster than the medium allows. The
 * distance is never `x` or `h + x`, so the options of `answer` never repeat.
 * The task and the example of the guide are never generated.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {CatchUpNumbers} The numbers.
 */
export function catchUpNumbers(randomBetween) {
  let numbers;
  do {
    const medium = randomBetween(0, MEDIA.length - 1);
    const { firstSpeeds, head } = MEDIA[medium];
    const v1 = firstSpeeds[randomBetween(0, firstSpeeds.length - 1)];
    const h = randomBetween(head[0], head[1]);
    const x = randomBetween(2, 12);
    const d = (v1 * h) / x;
    numbers = build(medium, { v1, v2: v1 + d, h, x }, story(randomBetween));
  } while (!isFair(numbers));
  return numbers;
}

/**
 * The only three small problems (ADR 0146): by car, `h = 2`, `x` 3 or 4, and
 * `d` a multiple of 10. In all three `head`, `v1` and `v2` differ, so the
 * options of the first questions never repeat.
 * @type {{ v1: number, v2: number, h: number, x: number }[]}
 */
export const SMALL_PROBLEMS = [
  { v1: 30, v2: 50, h: 2, x: 3 },
  { v1: 20, v2: 30, h: 2, x: 4 },
  { v1: 40, v2: 60, h: 2, x: 4 },
];

/**
 * The small problem of the first practice, drawn hour by hour (ADR 0146).
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {CatchUpNumbers} The numbers.
 */
export function smallCatchUpNumbers(randomBetween) {
  const car = MEDIA.findIndex(({ id }) => id === 'car');
  const base = SMALL_PROBLEMS[randomBetween(0, SMALL_PROBLEMS.length - 1)];
  return build(car, base, story(randomBetween));
}

/**
 * Whether the numbers follow the rules of ADR 0146: the second one is faster,
 * does not go over the limit of the medium, and the options never repeat.
 * @param {CatchUpNumbers} numbers - The problem.
 * @returns {boolean} True when it can be used.
 */
function isFair({ medium, v1, v2, h, x, d, distance }) {
  return (
    Number.isInteger(d) &&
    d >= 1 &&
    v2 <= MEDIA[medium].fastest &&
    distance !== x &&
    distance !== h + x &&
    !USED.includes([v1, v2, h].join())
  );
}

/**
 * A time with its unit: "1 hora", "2 horas".
 * @param {number} n - How many.
 * @param {Medium} medium - The way of travelling.
 * @returns {string} E.g. "5 horas".
 */
export function timeText(n, { time }) {
  return `${n}\u00a0${n === 1 ? time[0] : time[1]}`;
}

const NBSP = '\u00a0';
const equals = `${NBSP}=${NBSP}`;
const plus = `${NBSP}+${NBSP}`;
const minus = `${NBSP}−${NBSP}`;

/**
 * How far each one goes, written with x (ADR 0146). Distance = speed × time:
 * the second one travels x, the first one `h + x`.
 * @param {Pick<CatchUpNumbers, 'v1' | 'v2' | 'h'>} numbers - The problem.
 * @returns {{ second: { right: string, wrong: string[] }, first: { right: string, wrong: string[] } }}
 *   For each one, the right expression and the mistakes: adding speed and
 *   time, and the head start put on the wrong one, lost, subtracted or added
 *   as if it were a distance.
 */
export function catchUpDistances({ v1, v2, h }) {
  return {
    second: {
      right: `${v2}x`,
      wrong: [`${v2}${plus}x`, `${v2}(${h}${plus}x)`],
    },
    first: {
      right: `${v1}(${h}${plus}x)`,
      wrong: [`${v1}x`, `${v1}(x${minus}${h})`, `${v1}x${plus}${h}`],
    },
  };
}

/**
 * The equation: both are at the same point. The faster one's side goes first
 * when `fasterFirst`, so the order gives nothing away.
 * @param {CatchUpNumbers} numbers - The problem.
 * @returns {{ right: string, wrong: string[] }} The right one and three
 *   mistakes: the head start on the wrong one, no head start, and one side
 *   equal to a number of the story.
 */
export function catchUpEquations({ v1, v2, h, fasterFirst }) {
  const write = (first, second) =>
    fasterFirst ? `${second}${equals}${first}` : `${first}${equals}${second}`;
  const { first, second } = catchUpDistances({ v1, v2, h });
  const headOnSecond = `${v2}(${h}${plus}x)`;
  return {
    right: write(first.right, second.right),
    wrong: [
      write(first.wrong[0], headOnSecond),
      write(first.wrong[0], second.right),
      write(first.right, String(v2)),
    ],
  };
}

/**
 * The gap between the two, hour by hour (stage 2, ADR 0146): `head` when the
 * second one leaves, and `d` less each time unit, until 0.
 * @param {Pick<CatchUpNumbers, 'head' | 'd' | 'x'>} numbers - The problem.
 * @returns {{ time: number, gap: number }[]} One row for each time unit of the
 *   second one, from 0 to `x`.
 */
export function catchUpGap({ head, d, x }) {
  return Array.from({ length: x + 1 }, (_, time) => ({
    time,
    gap: head - d * time,
  }));
}

/**
 * The lines of `solve` (ADR 0146). The equation has no loose number on the
 * side of the faster one, which `solve` of 1.12 cannot write (it would show
 * `300 − 0`), so the lines are written here. The class rule: the x to the
 * left, the numbers to the right.
 * @param {CatchUpNumbers} numbers - The problem.
 * @returns {string[]} The equation, without parentheses, with the x moved, the
 *   x joined, the division and the result.
 * @example
 * catchUpSolution({ v1: 50, v2: 70, h: 2, x: 5, d: 20, head: 100,
 *   fasterFirst: false });
 * // ['50(2 + x) = 70x', '100 + 50x = 70x', '50x − 70x = −100',
 * //  '−20x = −100', 'x = −100 ÷ (−20)', 'x = 5']
 */
export function catchUpSolution({ v1, v2, h, x, d, head, fasterFirst }) {
  const { first, second } = catchUpDistances({ v1, v2, h });
  const result = `x${equals}${x}`;
  if (fasterFirst) {
    return [
      `${second.right}${equals}${first.right}`,
      `${second.right}${equals}${head}${plus}${v1}x`,
      `${v2}x${minus}${v1}x${equals}${head}`,
      `${d}x${equals}${head}`,
      `x${equals}${head}${NBSP}÷${NBSP}${d}`,
      result,
    ];
  }
  return [
    `${first.right}${equals}${second.right}`,
    `${head}${plus}${v1}x${equals}${v2}x`,
    `${v1}x${minus}${v2}x${equals}−${head}`,
    `−${d}x${equals}−${head}`,
    `x${equals}−${head}${NBSP}÷${NBSP}(−${d})`,
    result,
  ];
}
