// The numbers and options of the review exam at the end of a unit (ADR 0129).
// The texts are in the lesson file; here there is only the mathematics. In
// every list of options the first one is right and the others are the typical
// mistakes.

import { congruentNumbers, placeSegments } from './congruent-choice.js';
import { rayNumbers } from './rays.js';
import { groupsNumbers, inLineNumbers, pairsNumbers } from './collinear.js';
import {
  askedEnds,
  checkDistance,
  checkMediatrix,
  distanceNumbers,
  mediatrixNumbers,
} from './mediatrix.js';
import {
  checkCrossingResult,
  checkMeasure,
  checkPairResult,
  crossingNumbers,
  bisectAngleNumbers,
  checkBisector,
  drawNumbers,
  pairNumbers,
} from './angle-practice.js';

/** @typedef {(from: number, to: number) => number} RandomBetween */

/** Keeps an expression on one line: its parts are joined with fixed spaces. */
const joined = (...parts) => parts.join('\u00a0');

const frac = (top, bottom) =>
  `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`;

const minusFrac = (top, bottom) => `−${frac(top, bottom)}`;

/** A number with its sign, written as in the book: +5 or −3. */
const signed = (number) => (number < 0 ? `−${-number}` : `+${number}`);

const negative = (number) => `(−${number})`;
const positive = (number) => `(+${number})`;

/**
 * Two different whole numbers.
 * @param {RandomBetween} random
 * @param {number} from
 * @param {number} to
 * @returns {number[]}
 */
function twoDifferent(random, from, to) {
  const first = random(from, to);
  const second = random(from, to - 1);
  return [first, second >= first ? second + 1 : second];
}

/**
 * The three results of `a + b × c`: right, from left to right, and with the
 * wrong pair multiplied.
 * @param {number[]} numbers - `[a, b, c]`.
 * @returns {number[]}
 */
const orderResults = ([a, b, c]) => [a + b * c, (a + b) * c, a * b + c];

/**
 * @param {RandomBetween} random
 * @returns {number[]} `[a, b, c]` whose three results are different.
 */
function orderNumbers(random) {
  const numbers = [random(2, 9), random(2, 9), random(2, 9)];
  const isClear = new Set(orderResults(numbers)).size === 3;
  return isClear ? numbers : orderNumbers(random);
}

/**
 * A term with a letter, as in the book: 1 is not written.
 * @param {number} coefficient
 * @param {string} [letter]
 * @returns {string} E.g. `−x` or `5a`.
 */
function term(coefficient, letter = 'x') {
  const size = Math.abs(coefficient);
  return `${coefficient < 0 ? '−' : ''}${size === 1 ? '' : size}${letter}`;
}

/** A term and a number, e.g. `−3x + 5`. */
const withNumber = (coefficient, number, letter = 'x') =>
  joined(term(coefficient, letter), number < 0 ? '−' : '+', Math.abs(number));

/**
 * The numbers of the topics of unit 2.
 * @param {RandomBetween} random
 */
function unitTwoNumbers(random) {
  const start = random(2, 4);
  return {
    less: random(2, 9),
    // [number inside, number outside]
    product: [random(2, 9), random(2, 9)],
    // x = −a in b − cx: [a, b, c]
    value: [random(2, 5), random(6, 12), random(2, 4)],
    // n = −a in kn + 1: [a, k]
    table: [random(2, 3), random(2, 4)],
    // −x + b − cx + d: [b, c, d]
    like: [
      ...twoDifferent(random, 1, 9).slice(0, 1),
      random(3, 8),
      random(2, 9),
    ],
    // ax − (bx − c), with b bigger than a
    minus: [start, start + random(2, 5), random(1, 6)],
    // (ax − b) + (−cx − d), with c bigger than a
    vertical: [start, random(5, 9), start + random(2, 4), random(2, 4)],
    // (−ax) × (−b)
    times: [random(3, 9), random(2, 9)],
    // ax ÷ b
    over: [random(2, 3), [5, 7][random(0, 1)]],
    // −k(a − m)
    opened: [random(2, 9), random(2, 9)],
    // (−kpx − kq) ÷ k: [k, p, q]
    split: [random(2, 5), ...twoDifferent(random, 2, 9)],
    // k(x − m) − n(x + q): [k, m, n, q]
    groups: [random(5, 7), random(2, 6), random(2, 3), random(2, 5)],
  };
}

/** For each topic of unit 2, the same as in `TOPICS`. */
const UNIT_TWO_TOPICS = {
  words: ({ less }) => ({
    values: { number: less },
    options: [
      joined('x', '−', less),
      joined(less, '−', 'x'),
      joined('x', '+', less),
    ],
  }),
  convention: ({ product: [inside, outside] }) => ({
    values: { expression: joined(`(x + ${inside})`, '×', outside) },
    options: [
      `${outside}(${joined('x', '+', inside)})`,
      `(${joined('x', '+', inside)})${outside}`,
      withNumber(outside, inside),
    ],
  }),
  value: ({ value: [size, first, times] }) => ({
    values: {
      x: `−${size}`,
      expression: joined(first, '−', `${times}x`),
    },
    options: [
      signed(first + times * size),
      signed(first - times * size),
      signed(-(first + times * size)),
    ],
  }),
  table: ({ table: [size, times] }) => ({
    values: { n: `−${size}`, expression: joined(`${times}n`, '+', 1) },
    options: [
      signed(1 - times * size),
      signed(1 + times * size),
      signed(-1 - times * size),
    ],
  }),
  coefficient: ({ product: [number] }) => ({
    values: { expression: joined('−x', '+', `${number}y`) },
    options: ['−1', '1', '0'],
  }),
  like: ({ like: [first, times, second] }) => ({
    values: {
      expression: joined('−x', '+', first, '−', `${times}x`, '+', second),
    },
    options: [
      withNumber(-(times + 1), first + second),
      withNumber(-times, first + second),
      withNumber(times - 1, first + second),
    ],
  }),
  minus: ({ minus: [a, b, c] }) => ({
    values: {
      expression: joined(term(a), '−', `(${joined(term(b), '−', c)})`),
    },
    options: [
      withNumber(a - b, c),
      withNumber(a - b, -c),
      withNumber(a + b, -c),
    ],
  }),
  vertical: ({ vertical: [a, b, c, d] }) => ({
    values: {
      first: `(${withNumber(a, -b)})`,
      second: `(${withNumber(-c, -d)})`,
    },
    options: [
      withNumber(a - c, -(b + d)),
      withNumber(a + c, -(b + d)),
      withNumber(a - c, b + d),
    ],
  }),
  times: ({ times: [a, b] }) => ({
    values: { expression: joined(`(−${a}a)`, '×', negative(b)) },
    options: [term(a * b, 'a'), term(-a * b, 'a'), term(-(a + b), 'a')],
  }),
  over: ({ over: [top, bottom] }) => ({
    values: { expression: joined(term(top), '÷', bottom) },
    options: [
      `${frac(top, bottom)}x`,
      term(top * bottom),
      `${frac(bottom, top)}x`,
    ],
  }),
  opened: ({ opened: [k, m] }) => ({
    values: { expression: `−${k}(${joined('a', '−', m)})` },
    options: [
      withNumber(-k, k * m, 'a'),
      withNumber(-k, -k * m, 'a'),
      withNumber(-k, m, 'a'),
    ],
  }),
  split: ({ split: [k, p, q] }) => ({
    values: {
      expression: joined(`(${withNumber(-k * p, -k * q)})`, '÷', k),
    },
    options: [
      withNumber(-p, -q),
      withNumber(-p, -k * q),
      withNumber(-k * p, -q),
    ],
  }),
  groups: ({ groups: [k, m, n, q] }) => ({
    values: {
      expression: joined(
        `${k}(${joined('x', '−', m)})`,
        '−',
        `${n}(${joined('x', '+', q)})`,
      ),
    },
    options: [
      withNumber(k - n, -(k * m + n * q)),
      withNumber(k - n, n * q - k * m),
      withNumber(k + n, -(k * m + n * q)),
    ],
  }),
};

/**
 * Asks for new numbers until the options they give are all different.
 * @template T
 * @param {() => T} make - Gives the numbers.
 * @param {(numbers: T) => unknown[]} optionsOf
 * @returns {T}
 */
function untilDifferent(make, optionsOf) {
  const numbers = make();
  const options = optionsOf(numbers);
  return new Set(options).size === options.length
    ? numbers
    : untilDifferent(make, optionsOf);
}

/** The solution of an equation, as the exam shows it: `x = −4`. */
const solution = (number) =>
  joined('x', '=', number < 0 ? `−${-number}` : number);

/** A decimal written with its period, as in the book. */
const decimal = (tenths) => String(tenths / 10);

/** A fraction with an expression on top: `x − 4` over 2. */
const barOf = (top, bottom) =>
  `<math><mfrac><mrow>${top}</mrow><mn>${bottom}</mn></mfrac></math>`;

/** The `x ± number` that goes on top of a fraction. */
const onTop = (sign, number) => `<mi>x</mi><mo>${sign}</mo><mn>${number}</mn>`;

/**
 * The numbers of the topics of unit 3.
 * @param {RandomBetween} random
 */
function unitThreeNumbers(random) {
  const bottom = random(4, 9);
  // x + p = qx − r has x = s when p + r = (q − 1)s
  const [q, s] = [random(3, 4), random(2, 8)];
  return {
    // ax + b = N: [a, k, b], where x = k is the solution
    checkSolution: [random(2, 5), random(2, 6), random(1, 3)],
    // x + a = −b: [a, b]
    moveNumber: [random(2, 9), random(2, 9)],
    // −ax = a × m: [a, m]
    negativeFactor: [random(2, 9), random(2, 9)],
    // −ax + b = a × m + b: [a, m, b]
    twoSteps: [random(2, 5), random(2, 6), random(2, 9)],
    // x + p = qx − r, with x = s: [q, s, p]
    moveTerms: [q, s, random(1, (q - 1) * s - 1)],
    // k(ax + b) = (ka − 1)x + s + kb: [k, a, b, s]
    brackets: [random(2, 4), random(2, 3), random(1, 6), random(2, 9)],
    // x + P = (m)x + R, in tenths, with x = s: [m, s, P]
    decimals: [random(5, 8), random(2, 9), random(1, 9)],
    // (q + 1)/b x = q/b x + n: [b, q, n]
    sameBottom: [bottom, random(2, bottom - 2), random(2, 5)],
    // (x − p)/a = (x + q)/2a: [a, p, q]
    fractionBars: [random(2, 4), random(1, 8), random(1, 8)],
    // [shirts, pants, price of one pair, price of one shirt]
    shirts: untilDifferent(
      () => [random(2, 5), random(2, 3), 5 * random(6, 16), 5 * random(4, 12)],
      ([count, pairs, price, shirt]) => [shirt, count * shirt, pairs * price],
    ),
    // [age of Carlos, years Alicia has less]
    ages: [random(12, 30), random(2, 10)],
    // [speed of the slow one, difference of speeds, steps]: x = speed × steps
    catchUp: [random(4, 7), random(2, 3), random(2, 6)],
    // [times, width]
    rectangle: [random(3, 5), random(3, 9)],
  };
}

/** For each topic of unit 3, the same as in `TOPICS`. */
const UNIT_THREE_TOPICS = {
  checkSolution: ({ checkSolution: [a, k, b] }) => {
    const equation = (right) => joined(withNumber(a, b), '=', right);
    return {
      values: { k },
      options: [
        equation(a * k + b),
        equation(a * k - b),
        equation(a * (k + b)),
      ],
    };
  },
  moveNumber: ({ moveNumber: [a, b] }) => ({
    values: { expression: joined('x', '+', a, '=', `−${b}`) },
    options: [solution(-(a + b)), solution(a + b), solution(-b)],
  }),
  negativeFactor: ({ negativeFactor: [a, m] }) => ({
    values: { expression: joined(term(-a), '=', a * m) },
    options: [solution(-m), solution(m), solution(-a * m)],
  }),
  twoSteps: ({ twoSteps: [a, m, b] }) => ({
    values: { expression: joined(withNumber(-a, b), '=', a * m + b) },
    options: [solution(-m), solution(m), solution(a * m)],
  }),
  moveTerms: ({ moveTerms: [q, s, p] }) => ({
    values: {
      expression: joined('x', '+', p, '=', `${q}x`, '−', (q - 1) * s - p),
    },
    options: [solution(s), solution(-s), solution((q - 1) * s)],
  }),
  brackets: ({ brackets: [k, a, b, s] }) => ({
    values: {
      expression: joined(
        `${k}(${withNumber(a, b)})`,
        '=',
        withNumber(k * a - 1, s + k * b),
      ),
    },
    options: [solution(s), solution(s + (k - 1) * b), solution(s + 2 * k * b)],
  }),
  decimals: ({ decimals: [m, s, first] }) => ({
    values: {
      expression: joined(
        'x',
        '+',
        decimal(first),
        '=',
        `${decimal(m)}x`,
        '+',
        decimal(first + (10 - m) * s),
      ),
    },
    options: [
      solution(s),
      joined('x', '=', decimal((10 - m) * s)),
      joined('x', '=', decimal(s)),
    ],
  }),
  sameBottom: ({ sameBottom: [bottom, q, n] }) => ({
    values: {
      expression: joined(
        `${frac(q + 1, bottom)}x`,
        '=',
        `${frac(q, bottom)}x`,
        '+',
        n,
      ),
    },
    options: [solution(bottom * n), solution(n), solution(-bottom * n)],
  }),
  fractionBars: ({ fractionBars: [a, p, q] }) => ({
    values: {
      expression: joined(
        barOf(onTop('−', p), a),
        '=',
        barOf(onTop('+', q), 2 * a),
      ),
    },
    options: [solution(2 * p + q), solution(p + q), solution(q - 2 * p)],
  }),
  shirts: ({ shirts: [count, pairs, price, shirt] }) => ({
    values: {
      shirts: count,
      pants: pairs,
      price,
      total: count * shirt + pairs * price,
    },
    options: [shirt, count * shirt, pairs * price].map(
      (number) => `${number}\u00a0lempiras`,
    ),
  }),
  ages: ({ ages: [carlos, less] }) => ({
    values: { sum: 2 * carlos - less, less },
    options: [carlos, carlos - less, 2 * carlos].map(
      (number) => `${number}\u00a0años`,
    ),
  }),
  catchUp: ({ catchUp: [speed, gap, steps] }) => ({
    values: {
      head: gap * steps,
      slow: 10 * speed,
      fast: 10 * (speed + gap),
    },
    options: [speed * steps, speed * steps + gap * steps, gap * steps].map(
      (number) => `${number}\u00a0minutos`,
    ),
  }),
  rectangle: ({ rectangle: [times, width] }) => ({
    values: { times, perimeter: 2 * (times + 1) * width },
    options: [width, times * width, 2 * width].map(
      (number) => `${number}\u00a0cm`,
    ),
  }),
};

/**
 * The numbers of every topic of the exam.
 * @param {RandomBetween} random - Gives a whole number between two.
 */
export function examNumbers(random) {
  const [hoursEast, hoursWest] = twoDifferent(random, 2, 6).sort(
    (a, b) => a - b,
  );
  return {
    ...unitTwoNumbers(random),
    ...unitThreeNumbers(random),
    turn: random(0, 2),
    // Unit 4: PO, the half of PQ. Even, so that its half is a whole number.
    half: 2 * random(2, 9),
    // [AB, AC]: AC is at least 3 longer, so BC is never tiny
    parts: unitFourParts(random),
    // Two letters to name a figure; each question has its own pair
    endless: unitFourLetters(random),
    withMiddle: unitFourLetters(random),
    // Four points, no three in a line
    fourPoints: pairsNumbers(random),
    // Four points on one line
    fourInLine: inLineNumbers(random),
    // Segments on the grid: AB and three to choose from
    sameLength: congruentNumbers(random),
    // A ray and three ways from A to B, to look at on the board
    rays: rayNumbers(random),
    // Six points in two groups of three; one group is in line
    sixPoints: groupsNumbers(random),
    // [kilometers West, kilometers East]
    situation: twoDifferent(random, 2, 9),
    // [top, bottom]
    zero: twoDifferent(random, 2, 9),
    // The point is at −(whole + ½) or +(whole + ½)
    point: [random(0, 1), random(0, 1)],
    // −(whole × bottom + rest) / bottom
    place: [random(0, 2), random(3, 5), random(1, 2)],
    // [two sizes, which one goes first]
    compare: twoDifferent(random, 2, 12),
    parentheses: twoDifferent(random, 2, 9),
    // [smaller, bigger]
    plain: twoDifferent(random, 2, 9).sort((a, b) => a - b),
    sums: [random(2, 9), random(2, 9), random(2, 9)],
    multiply: [random(2, 9), random(3, 9)],
    // [divisor, quotient]
    divide: [random(3, 6), random(2, 9)],
    reciprocal: twoDifferent(random, 2, 7),
    power: random(3, 9),
    // [number, top, bottom]
    flip: [random(2, 9), ...twoDifferent(random, 2, 7)],
    order: orderNumbers(random),
    // [hours East, hours West, speed]
    car: [hoursEast, hoursWest, 10 * random(4, 9)],
    // Unit 5: the angle to draw and where the protractor board starts
    drawing: examDrawing(random),
    complement: pairNumbers(random).complement,
    supplement: examSupplement(random),
    // Three lines: the two angles the figure shows
    oppositeLines: crossingNumbers(random).three,
    straightLines: crossingNumbers(random).three,
    // Unit 5, class 79: the triangle with the side to bisect
    mediatrix: mediatrixNumbers(random),
    // Unit 5, class 77: the angle to bisect
    bisectAngle: bisectAngleNumbers(random),
    // Unit 5, class 80: the point and the line
    distance: distanceNumbers(random),
  };
}

/** Like class 76, but never an angle of the book's exam task. */
function examDrawing(random) {
  const drawing = drawNumbers(random);
  return [55, 135, 170].includes(drawing.degrees)
    ? examDrawing(random)
    : drawing;
}

/** Acute, so that taking it from 90° (the typical mistake) can be done. */
function examSupplement(random) {
  const { supplement } = pairNumbers(random);
  return supplement < 90 ? supplement : examSupplement(random);
}

/** For each topic: the blanks of its texts, its options and its drawing. */
const TOPICS = {
  situation: ({ situation: [west, east] }) => ({
    values: { west, east },
    options: [`+${east}\u00a0km`, `−${east}\u00a0km`, `+${west}\u00a0km`],
  }),
  zero: ({ zero: [top, bottom] }) => ({
    values: { number: frac(top, bottom) },
    options: [
      minusFrac(top, bottom),
      `+${frac(top, bottom)}`,
      minusFrac(bottom, top),
    ],
  }),
  point: ({ point: [whole, isPositive] }) => {
    const size = whole + 0.5;
    const at = isPositive ? size : -size;
    return {
      values: {},
      options: [signed(at), signed(-at), signed(at < 0 ? at - 1 : at + 1)],
      illustration: {
        name: 'number-line-points',
        from: -3,
        to: 3,
        step: 0.5,
        points: [{ at }],
      },
    };
  },
  place: ({ place: [whole, bottom, rest] }) => {
    const between = (a, b) => `Entre\u00a0${a}\u00a0y\u00a0${b}`;
    const left = (n) => (n === 0 ? '0' : `−${n}`);
    return {
      values: { number: minusFrac(whole * bottom + rest, bottom) },
      options: [
        between(left(whole + 1), left(whole)),
        between(String(whole), String(whole + 1)),
        between(left(whole + 2), left(whole + 1)),
      ],
    };
  },
  compare: ({ compare: [a, b] }) => ({
    values: { expression: joined(`−${a}`, '___', `−${b}`) },
    options: a < b ? ['>', '<', '='] : ['<', '>', '='],
  }),
  parentheses: ({ parentheses: [a, b] }) => ({
    values: { expression: joined(positive(a), '−', negative(b)) },
    options: [signed(a + b), signed(a - b), signed(-(a + b))],
  }),
  plain: ({ plain: [a, b] }) => ({
    values: { expression: joined(a, '−', b) },
    options: [signed(a - b), signed(b - a), signed(-(a + b))],
  }),
  sums: ({ sums: [a, b, c] }) => {
    const sum = (second, third) => joined(negative(a), '+', second, '+', third);
    return {
      values: {
        expression: joined(negative(a), '−', positive(b), '−', negative(c)),
      },
      options: [
        sum(negative(b), positive(c)),
        sum(positive(b), positive(c)),
        sum(negative(b), negative(c)),
      ],
    };
  },
  multiply: ({ multiply: [a, b] }) => ({
    values: { expression: joined(negative(a), '×', negative(b)) },
    options: [signed(a * b), signed(-a * b), signed(-(a + b))],
  }),
  divide: ({ divide: [divisor, quotient] }) => {
    const total = divisor * quotient;
    return {
      values: { expression: joined(negative(total), '÷', positive(divisor)) },
      options: [
        signed(-quotient),
        signed(quotient),
        signed(-(total - divisor)),
      ],
    };
  },
  reciprocal: ({ reciprocal: [top, bottom] }) => ({
    values: { number: minusFrac(top, bottom) },
    options: [minusFrac(bottom, top), frac(bottom, top), frac(top, bottom)],
  }),
  power: ({ power }) => ({
    values: { expression: `−${power}²`, base: power },
    options: [
      signed(-power * power),
      signed(power * power),
      signed(-2 * power),
    ],
  }),
  flip: ({ flip: [number, top, bottom] }) => {
    const times = (factor) => joined(number, '×', factor);
    return {
      values: {
        expression: joined(number, '÷', `(${minusFrac(top, bottom)})`),
      },
      options: [
        times(`(${minusFrac(bottom, top)})`),
        times(frac(bottom, top)),
        times(`(${minusFrac(top, bottom)})`),
      ],
    };
  },
  order: ({ order }) => {
    const [a, b, c] = order;
    return {
      values: { expression: joined(a, '+', b, '×', c) },
      options: orderResults(order).map(String),
    };
  },
  car: ({ car: [east, west, speed] }) => ({
    values: { east, west, speed },
    options: [
      `${signed(speed * (east - west))}\u00a0km`,
      `${signed(speed * (west - east))}\u00a0km`,
      `${signed(-speed * (east + west))}\u00a0km`,
    ],
  }),
};

/** [AB, AC] with AB between 3 and 12 and AC longer by 3 to 12. */
function unitFourParts(random) {
  const part = random(3, 12);
  return [part, part + random(3, 12)];
}

const FIGURE_LETTERS = 'ABCDEFGHKLMNPQRST';

/** Two different letters, to name a line, a ray or a segment. */
function unitFourLetters(random) {
  const [first, second] = twoDifferent(random, 0, FIGURE_LETTERS.length - 1);
  return [FIGURE_LETTERS[first], FIGURE_LETTERS[second]];
}

/** The three figures of a pair of letters, each with a fixed space. */
const figuresOf = ([first, second]) => ({
  line: `Recta\u00a0${first}${second}`,
  ray: `Rayo\u00a0${first}${second}`,
  segment: `Segmento\u00a0${first}${second}`,
});

/**
 * Points of the board (crossings 1 to 7) as `loose-points` wants them: the
 * name and a place in its drawing of 240 × 120.
 * @param {{ name: string, x: number, y: number }[]} points
 */
const looseFrom = (points) =>
  points.map(({ name, x, y }) => [name, 30 * x - 10, 119 - 14 * y]);

const SEGMENT_NAMES = ['AB', 'CD', 'EF', 'GH'];

/** Unit 4 (geometry): O is the midpoint of PQ and PO is known. */
const UNIT_FOUR_TOPICS = {
  wholeFromHalf: ({ half }) => ({
    values: { half },
    options: [`${2 * half}\u00a0cm`, `${half}\u00a0cm`, `${half / 2}\u00a0cm`],
  }),
  // Only the line goes on both ways. The mistake: the ray (only one way).
  endlessFigure: ({ endless }) => {
    const { line, ray, segment } = figuresOf(endless);
    return { values: {}, options: [line, ray, segment] };
  },
  // Only the segment has a length to halve. The mistake: the line.
  figureWithMiddle: ({ withMiddle }) => {
    const { line, ray, segment } = figuresOf(withMiddle);
    return { values: {}, options: [segment, line, ray] };
  },
  // Six pairs, six lines. The mistakes: one per point; AB and BA as two.
  pairsCount: ({ fourPoints }) => ({
    values: {},
    options: [6, 4, 12].map((count) => `${count}\u00a0rectas`),
    illustration: { name: 'loose-points', points: looseFrom(fourPoints) },
  }),
  // One line through all of them. The mistakes: one per point; one per pair.
  lineCount: ({ fourInLine }) => ({
    values: {},
    options: ['1\u00a0recta', '4\u00a0rectas', '6\u00a0rectas'],
    illustration: { name: 'loose-points', points: looseFrom(fourInLine) },
  }),
  // The right one is moved (and maybe turned). The mistakes: the same way as
  // the right one, one square off; and the other way, one square off.
  sameLength: ({ sameLength }) => {
    const names = SEGMENT_NAMES.slice(1);
    const right = names[sameLength.correct];
    const options = [right, ...names.filter((name) => name !== right)];
    return {
      values: {},
      options,
      illustration: {
        name: 'grid-segments',
        segments: placeSegments(sameLength).map((ends, slot) => ({
          name: SEGMENT_NAMES[slot],
          ...ends,
        })),
      },
    };
  },
  // A ray on the board. The mistakes: a segment (it has an end); a line.
  rayFigure: ({ rays: { rayName } }) => {
    const [first, second] = rayName.ends;
    const name = `${first}${second}`;
    return {
      values: {},
      options: [
        `Rayo\u00a0${name}`,
        `Segmento\u00a0${name}`,
        `Recta\u00a0${name}`,
      ],
      boardFigure: {
        points: [
          { name: first, ...rayName.a },
          { name: second, ...rayName.b },
        ],
        ray: [0, 1],
      },
    };
  },
  // Three ways from A to B. The right one is the straight segment; the
  // mistake is a broken way that «looks» short.
  shortestWay: ({ rays: { shortest } }) => {
    const [first, second] = shortest.ends;
    return {
      values: { a: first, b: second },
      options: [
        `El\u00a0segmento\u00a0${first}${second}`,
        'El\u00a0camino\u00a0de\u00a0arriba',
        'El\u00a0camino\u00a0de\u00a0abajo',
      ],
      // The colour of each way goes with its option when they turn
      optionKinds: ['segment', 'above', 'below'],
      boardFigure: {
        points: [
          { name: first, ...shortest.a },
          { name: second, ...shortest.b },
        ],
        paths: shortest.paths.map(({ kind, points, length, labelAt }) => ({
          kind,
          points,
          label: `${length}\u00a0cm`,
          labelAt,
        })),
      },
    };
  },
  // Two groups of three points. The right one is in line; the other is the
  // mistake. The board gives the ruler to look with, and draws the line once
  // the question is answered.
  groupInLine: ({ sixPoints: { points, trios, collinear, line } }) => ({
    values: {},
    options: [trios[collinear], trios[1 - collinear]].map(
      ([first, second, third]) => `${first}, ${second} y\u00a0${third}`,
    ),
    boardFigure: { points, check: line },
  }),
  // B is between A and C: BC = AC − AB. The mistakes: add, or give AC.
  missingPart: ({ parts: [part, whole] }) => ({
    values: { part, whole },
    options: [whole - part, whole + part, whole].map((cm) => `${cm}\u00a0cm`),
  }),
};

const ALL_TOPICS = {
  ...TOPICS,
  ...UNIT_TWO_TOPICS,
  ...UNIT_THREE_TOPICS,
  ...UNIT_FOUR_TOPICS,
};

/** The topics the exam can ask. */
export const EXAM_TOPICS = Object.keys(ALL_TOPICS);

/**
 * The mathematics of one question of the exam.
 * @param {string} topic - One of `EXAM_TOPICS`.
 * @param {ReturnType<typeof examNumbers>} numbers
 * @returns {{ values: Record<string, string | number>, options: string[],
 *   illustration?: object, boardFigure?: object, optionKinds?: string[] }}
 */
export function examValues(topic, numbers) {
  return ALL_TOPICS[topic](numbers);
}

/**
 * Unit 5 (angles, ADR 0172): the pupil makes the answer instead of choosing
 * it. `check` says 'right', the name of a typical mistake, or 'wrong'.
 */
const PRODUCED_TOPICS = {
  drawAngle: ({ drawing }) => ({
    kind: 'draw',
    values: { degrees: drawing.degrees },
    drawing,
    check: (answer) => checkMeasure(answer, drawing.degrees),
  }),
  complement: ({ complement: degrees }) => ({
    kind: 'number',
    values: { degrees, result: 90 - degrees },
    check: (answer) => checkPairResult(answer, 'complement', degrees),
  }),
  supplement: ({ supplement: degrees }) => ({
    kind: 'number',
    values: { degrees, result: 180 - degrees },
    check: (answer) =>
      answer === 90 - degrees
        ? 'used-90'
        : checkPairResult(answer, 'supplement', degrees),
  }),
  // Asks for the angle opposite to the first one
  verticalAngle: ({ oppositeLines: { first, second } }) => ({
    kind: 'number',
    values: { first, second, result: first },
    check: (answer) => checkCrossingResult(answer, 'opposite', [first]),
  }),
  // Two angles are given; the third one completes 180°
  straightAngle: ({ straightLines: { first, second } }) => ({
    kind: 'number',
    values: { first, second, result: 180 - first - second },
    check: (answer) => checkCrossingResult(answer, 'three', [first, second]),
  }),
  // The pupil draws the perpendicular bisector of the side with the compass
  mediatrix: ({ mediatrix }) => {
    const [left, right] = askedEnds(mediatrix.top);
    return {
      kind: 'construct',
      values: {
        first: mediatrix.letters[left],
        second: mediatrix.letters[right],
      },
      construction: mediatrix,
      check: (drawn) => checkMediatrix({ ...drawn, asked: [left, right] }),
    };
  },
  // The pupil draws the bisector of the angle with the compass
  bisectAngle: ({ bisectAngle }) => ({
    kind: 'construct',
    values: { degrees: bisectAngle.degrees },
    construction: bisectAngle,
    check: checkBisector,
  }),
  // The pupil draws the distance from the point to the line with the compass
  distance: ({ distance }) => ({
    kind: 'construct',
    values: {},
    construction: distance,
    check: checkDistance,
  }),
};

/** Whether the pupil produces the answer of this topic. */
export const isProducedTopic = (topic) => topic in PRODUCED_TOPICS;

/**
 * One question of the exam whose answer the pupil produces.
 * @param {keyof typeof PRODUCED_TOPICS} topic
 * @param {ReturnType<typeof examNumbers>} numbers
 * @returns {{ kind: 'draw' | 'number' | 'construct',
 *   values: Record<string, string | number>, drawing?: object,
 *   construction?: object, check: (answer: any) => string }}
 *   `construction`: the numbers the compass board draws; `check` takes the
 *   answer of the kind: a number, or what the board drew.
 */
export function producedQuestion(topic, numbers) {
  return PRODUCED_TOPICS[topic](numbers);
}

/**
 * A practice score, to feel like an exam. It is not a grade: it is not saved.
 * @param {number} mistakes - Questions answered wrong.
 * @param {number} total - Questions of the exam.
 * @returns {number} From 0 to 50, rounded.
 * @example
 * examScore(1, 4); // 38
 */
export function examScore(mistakes, total) {
  return Math.round(((total - mistakes) * 50) / total);
}

/**
 * The practice score of a unit: all its exams together.
 * @param {Record<string, { mistakes: number, total: number }>} results - What
 *   is saved of each exam, by class id.
 * @param {string[]} examIds - The exams of the unit.
 * @returns {number | null} From 0 to 50; `null` if none was taken.
 */
export function reviewScore(results, examIds) {
  const taken = examIds.map((id) => results[id]).filter(Boolean);
  if (taken.length === 0) return null;
  const add = (key) => taken.reduce((sum, result) => sum + result[key], 0);
  return examScore(add('mistakes'), add('total'));
}
