// Exercise 1.17 of unit 3 (ADR 0139): equations with fractions of equal
// denominator, solved with the steps of 1.12 (move, join, divide), keeping the
// fractions. Pure functions: numbers in, numbers or text out.

const NBSP = ' ';

/**
 * One term of an equation: `top` carries the sign, `bottom` 1 is a whole
 * number. `{ top: -1, bottom: 3, x: true }` is −(1/3)x.
 * @typedef {{ top: number, bottom: number, x?: boolean }} Term
 */

/**
 * The numbers of an equation of exercise 1.17. Kind A (example, item a):
 * `(a/d)x = (b/d)x + w`. Kind B (item b): `(1/d)x + p/q = r/q`, with `p` and
 * `r` signed, so `p = −1` is written "− 1/q".
 * @typedef {{ a: number, b: number, d: number, w: number }
 *   | { d: number, q: number, p: number, r: number }} LikeFractionNumbers
 */

/**
 * The numbers of an equation of exercise 1.17.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ anyKind?: boolean }} [options] - `anyKind` (second practice) makes
 *   the equation of kind A or B at random; without it, it is always kind A.
 * @returns {LikeFractionNumbers} The numbers.
 */
export function likeFractionNumbers(randomBetween, { anyKind = false } = {}) {
  const sign = () => (randomBetween(0, 1) ? 1 : -1);
  const kindB = anyKind && randomBetween(0, 1) === 1;
  let numbers;
  do {
    const d = randomBetween(3, 9);
    if (kindB) {
      const q = randomBetween(3, 9);
      // x is d or −d: the numbers join to 1 or to −1
      const s = sign();
      const m = randomBetween(1, q - 1);
      numbers = { d, q, p: -s * m, r: s * (q - m) };
    } else {
      // Proper fractions whose tops differ by 1: they join to 1/d
      const b = randomBetween(1, d - 2);
      numbers = { a: b + 1, b, d, w: randomBetween(1, 6) * sign() };
    }
  } while (!isFair(numbers));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0139.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {boolean} True when the equation can be used.
 */
function isFair(numbers) {
  const same = (other) =>
    Object.entries(other).every(([key, value]) => numbers[key] === value);
  // The example and the task items of the guide
  if (same({ a: 2, b: 1, d: 3, w: -1 }) || same({ a: 3, b: 2, d: 7, w: 2 })) {
    return false;
  }
  if (!('q' in numbers)) return true;
  const { d, q, p, r } = numbers;
  if (same({ d: 9, q: 5, p: -1, r: 4 })) return false;
  // Two different bottoms, so they are never joined by mistake. With the sign
  // not changed, the numbers join to (r + p)/q: never 0, nor worth the same
  // as the option with the bottoms added, which is worth one half
  const notChanged = r + p;
  return q !== d && notChanged !== 0 && 2 * Math.abs(notChanged) !== q;
}

/**
 * The equation as the guide writes it, `[left side, right side]`.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {Term[][]} The two sides.
 */
export function likeFractionEquation(numbers) {
  if ('q' in numbers) {
    const { d, q, p, r } = numbers;
    return [[withX(1, d), { top: p, bottom: q }], [{ top: r, bottom: q }]];
  }
  const { a, b, d, w } = numbers;
  return [[withX(a, d)], [withX(b, d), whole(w)]];
}

/** A term with x: (top/bottom)x. */
const withX = (top, bottom) => ({ top, bottom, x: true });

/** A whole number as a term. */
const whole = (n) => ({ top: n, bottom: 1 });

/**
 * The number on the right once the terms are moved and joined: the equation
 * is then `(1/d)x = n`, and x is n × d.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {number} The joined number: w in kind A, 1 or −1 in kind B.
 */
export function joinedRight(numbers) {
  return 'q' in numbers ? (numbers.r - numbers.p) / numbers.q : numbers.w;
}

/**
 * The options of "move": the right one, the sign not changed, and the sign
 * changed on the term that stays.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {Term[][][]} Three equations.
 */
export function moveOptions(numbers) {
  const { d } = numbers;
  if ('q' in numbers) {
    const { q, p, r } = numbers;
    const right = (rTop, pTop) => [
      [withX(1, d)],
      [
        { top: rTop, bottom: q },
        { top: pTop, bottom: q },
      ],
    ];
    return [right(r, -p), right(r, p), right(-r, -p)];
  }
  const { a, b, w } = numbers;
  const moved = (bTop, wTop) => [
    [withX(a, d), withX(bTop, d)],
    [whole(wTop)],
  ];
  return [moved(-b, w), moved(b, w), moved(-b, -w)];
}

/**
 * The options of "join". Kind A: the bottoms subtracted too (1/0), or the
 * bottom lost (x). Kind B: the bottoms added too (5/10), or the sign not
 * changed when moving.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {Term[][][]} Three equations.
 */
export function joinOptions(numbers) {
  const { d } = numbers;
  if ('q' in numbers) {
    const { q, p, r } = numbers;
    const joined = (term) => [[withX(1, d)], [term]];
    return [
      joined(whole(joinedRight(numbers))),
      joined({ top: r - p, bottom: 2 * q }),
      joined({ top: r + p, bottom: q }),
    ];
  }
  const right = [whole(numbers.w)];
  return [
    [[withX(1, d)], right],
    [[withX(1, 0)], right],
    [[withX(1, 1)], right],
  ];
}

/**
 * The options of "x": the right value, divided by the bottom instead of
 * multiplied, and the minus lost.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {Term[]} Three numbers.
 */
export function xOptions(numbers) {
  const n = joinedRight(numbers);
  const { d } = numbers;
  return [whole(n * d), { top: n, bottom: d }, whole(-n * d)];
}

/**
 * The options of "check": the value of the left side once x is replaced.
 * Kind A: the top only multiplied, or the minus lost. Kind B: the sign of
 * the loose fraction changed, or the minus lost.
 * @param {LikeFractionNumbers} numbers - The equation.
 * @returns {Term[]} Three numbers.
 */
export function checkOptions(numbers) {
  if ('q' in numbers) {
    const { q, p, r } = numbers;
    const s = joinedRight(numbers);
    return [
      { top: r, bottom: q },
      { top: s * q - p, bottom: q },
      { top: -r, bottom: q },
    ];
  }
  const { a, d, w } = numbers;
  return [whole(a * w), whole(a * w * d), whole(-a * w)];
}

const NAMES = {
  3: 'tercio',
  4: 'cuarto',
  5: 'quinto',
  6: 'sexto',
  7: 'séptimo',
  8: 'octavo',
  9: 'noveno',
};

/**
 * A fraction said in words, to join like terms: "2 tercios", "1 quinto".
 * @param {number} top - The top, with its sign.
 * @param {number} bottom - From 3 to 9.
 * @returns {string} The words.
 */
export function fractionName(top, bottom) {
  const number = top < 0 ? `−${-top}` : String(top);
  return `${number} ${NAMES[bottom]}${Math.abs(top) === 1 ? '' : 's'}`;
}

/**
 * A fraction as MathML, as the lesson writes it.
 * @param {number} top - Without sign.
 * @param {number} bottom - The bottom.
 * @param {string} [topClass] - A class for the top, to mark it.
 * @returns {string} The HTML.
 */
export function fractionHtml(top, bottom, topClass) {
  const mark = topClass ? ` class="${topClass}"` : '';
  return `<math><mfrac><mn${mark}>${top}</mn><mn>${bottom}</mn></mfrac></math>`;
}

/**
 * The terms of one side, with hard spaces so they never break in two.
 * @param {Term[]} terms - The terms, the first one written without "+".
 * @returns {string} The HTML.
 */
export function writeFractionTerms(terms) {
  return terms
    .map(({ top, bottom, x }, index) => {
      const size = Math.abs(top);
      const number =
        bottom === 1 ? (x && size === 1 ? '' : String(size)) : fractionHtml(size, bottom);
      const body = `${number}${x ? 'x' : ''}`;
      if (index === 0) return top < 0 ? `−${body}` : body;
      return `${top < 0 ? '−' : '+'}${NBSP}${body}`;
    })
    .join(NBSP);
}

/**
 * A whole equation, with hard spaces.
 * @param {Term[][]} sides - `[left side, right side]`.
 * @returns {string} The HTML.
 */
export function writeFractionEquation([left, right]) {
  return `${writeFractionTerms(left)}${NBSP}=${NBSP}${writeFractionTerms(right)}`;
}
