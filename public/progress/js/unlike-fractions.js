// Exercise 1.18 of unit 3 (ADR 0140): equations with fractions of different
// denominator, (1/a)x + w = ±(1/b)x. Both sides are multiplied by the l.c.m.,
// so every number becomes whole. Pure functions: numbers in, numbers out.

/** The greatest common divisor of two positive whole numbers (Euclid). */
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

/**
 * The least common multiple: the first number in both lists of multiples.
 * @param {number} a - A positive whole number.
 * @param {number} b - Another one.
 * @returns {number} E.g. 12 for 4 and 6.
 */
export const lcm = (a, b) => (a * b) / gcd(a, b);

/**
 * The options of "by how much do you multiply?": the l.c.m. first, then the
 * first two real mistakes that differ from it (ADR 0140).
 * @param {number} a - One denominator.
 * @param {number} b - The other one.
 * @returns {number[]} Three numbers, all different.
 */
export function lcmOptions(a, b) {
  const right = lcm(a, b);
  // The product, the larger denominator, the g.c.d. and twice the l.c.m.
  // Multiplying by 1 changes nothing, so 1 is not a mistake anyone makes
  const mistakes = [a * b, Math.max(a, b), gcd(a, b), 2 * right].filter(
    (n) => n !== right && n !== 1,
  );
  return [right, ...new Set(mistakes)].slice(0, 3);
}

/** The denominators with an l.c.m. of 12 or less (ADR 0140). */
const PAIRS = [
  [2, 3],
  [2, 5],
  [3, 4],
  [2, 4],
  [2, 6],
  [3, 6],
  [4, 6],
];

/** The example and the three task items of the guide, as `a,b,w,s`. */
const TAKEN = ['2,3,-5,-1', '2,5,-3,1', '4,2,2,1', '3,2,-1,1'];

/**
 * The numbers of `(1/a)x + w = (s/b)x`; `swapped` writes the sides the other
 * way round.
 * @typedef {{ a: number, b: number, w: number, s: 1 | -1,
 *   swapped: boolean }} UnlikeFractionNumbers
 */

/**
 * The numbers of an equation of exercise 1.18, with x a multiple of the l.c.m.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ anySide?: boolean }} [options] - `anySide` (second practice) lets
 *   the denominators come in either order, the sides swap and x and the right
 *   fraction be negative.
 * @returns {UnlikeFractionNumbers} The numbers.
 */
export function unlikeFractionNumbers(randomBetween, { anySide = false } = {}) {
  const coin = () => anySide && randomBetween(0, 1) === 1;
  let numbers;
  do {
    const pair = PAIRS[randomBetween(0, PAIRS.length - 1)];
    const [a, b] = coin() ? [pair[1], pair[0]] : pair;
    /** @type {1 | -1} */
    const s = coin() ? -1 : 1;
    const common = lcm(a, b);
    // x is chosen first and w follows from it, so the solution is whole
    const x = common * randomBetween(1, 36 / common) * (coin() ? -1 : 1);
    const w = (s * x) / b - x / a;
    numbers = { a, b, w, s, swapped: coin() };
  } while (!isFair(numbers));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0140.
 * @param {UnlikeFractionNumbers} numbers - The equation.
 * @returns {boolean} True when the equation can be used.
 */
function isFair({ a, b, w, s }) {
  // w is never 0, since a ≠ b
  return Math.abs(w) <= 9 && !TAKEN.includes([a, b, w, s].join());
}

/** A term with a whole number, with x or without it. */
const term = (top, x = false) => ({ top, bottom: 1, ...(x && { x }) });

/** The sides as written: the other way round when `swapped`. */
const inOrder = (pair, swapped) => (swapped ? [pair[1], pair[0]] : pair);

/**
 * The equation once both sides are multiplied by the l.c.m., and the numbers
 * that solve it: `moving` are the two x terms once on the left (the second one
 * crossed), `joined`x = `rest`.
 * @param {UnlikeFractionNumbers} numbers - The equation.
 * @returns {{ sides: import('./like-fractions.js').Term[][],
 *   moving: import('./like-fractions.js').Term[], joined: number,
 *   rest: number, x: number }} Everything whole.
 */
export function wholeEquation({ a, b, w, s, swapped }) {
  const common = lcm(a, b);
  const m = common / a;
  const n = (s * common) / b;
  const loose = common * w;
  const sides = inOrder(
    [[term(m, true), term(loose)], [term(n, true)]],
    swapped,
  );
  // The x term on the right crosses; with the number on the left, it too
  const moving = swapped
    ? [term(n, true), term(-m, true)]
    : [term(m, true), term(-n, true)];
  const joined = moving[0].top + moving[1].top;
  const rest = swapped ? loose : -loose;
  return { sides, moving, joined, rest, x: rest / joined };
}

/**
 * The options of "multiply the whole equation": the right one, the whole
 * number not multiplied, and only one side multiplied.
 * @param {UnlikeFractionNumbers} numbers - The equation.
 * @returns {import('./like-fractions.js').Term[][][]} Three equations.
 */
export function multiplyOptions(numbers) {
  const { b, w, s, swapped } = numbers;
  const right = wholeEquation(numbers).sides;
  const [withWhole, onlyX] = inOrder(right, swapped);
  const asGiven = [{ top: s, bottom: b, x: true }];
  return [
    right,
    inOrder([[withWhole[0], term(w)], onlyX], swapped),
    inOrder([withWhole, asGiven], swapped),
  ];
}

/**
 * The first six multiples (ADR 0141): with six, every pair of denominators has
 * a common one.
 * @param {number} n - A positive whole number.
 * @returns {number[]} E.g. 2, 4, 6, 8, 10 and 12 for 2.
 */
export const multiples = (n) =>
  Array.from({ length: 6 }, (_, i) => n * (i + 1));

/**
 * The numbers that are in both lists of multiples; the first one is the l.c.m.
 * @param {number} a - One denominator.
 * @param {number} b - The other one.
 * @returns {number[]} E.g. 6 and 12 for 2 and 3.
 */
export function commonMultiples(a, b) {
  const second = multiples(b);
  return multiples(a).filter((n) => second.includes(n));
}

/**
 * The options of "which is your list?": the right one, counting by ones and
 * doubling.
 * @param {number} n - 2 or more, so the three lists differ.
 * @returns {number[][]} Three lists.
 */
export function multiplesOptions(n) {
  return [
    multiples(n),
    multiples(n).map((_, i) => n + i),
    multiples(n).map((_, i) => n * 2 ** i),
  ];
}

/**
 * The options of "which numbers are in both lists?": the common ones, the two
 * denominators and the last number of each list.
 * @param {number} a - The smaller denominator.
 * @param {number} b - The larger one.
 * @returns {number[][]} Three lists, all different.
 */
export function commonOptions(a, b) {
  return [commonMultiples(a, b), [a, b], [6 * a, 6 * b]];
}

/**
 * A pair of denominators to list the multiples of, the smaller one first.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {{ a: number, b: number }} The pair.
 */
export function multiplesNumbers(randomBetween) {
  const [a, b] = PAIRS[randomBetween(0, PAIRS.length - 1)];
  return { a, b };
}
