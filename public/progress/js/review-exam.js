// The numbers and options of the review exam at the end of a unit (ADR 0129).
// The texts are in the lesson file; here there is only the mathematics. In
// every list of options the first one is right and the others are the typical
// mistakes.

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
    options: [width, times * width, 2 * width].map((number) => `${number}\u00a0cm`),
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
  };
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

const ALL_TOPICS = { ...TOPICS, ...UNIT_TWO_TOPICS, ...UNIT_THREE_TOPICS };

/** The topics the exam can ask. */
export const EXAM_TOPICS = Object.keys(ALL_TOPICS);

/**
 * The mathematics of one question of the exam.
 * @param {string} topic - One of `EXAM_TOPICS`.
 * @param {ReturnType<typeof examNumbers>} numbers
 * @returns {{ values: Record<string, string | number>, options: string[],
 *   illustration?: object }}
 */
export function examValues(topic, numbers) {
  return ALL_TOPICS[topic](numbers);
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
