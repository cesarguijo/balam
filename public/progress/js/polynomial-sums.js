// Addition and subtraction of polynomials (8th grade, classes g8-c003 and
// g8-c004).

/**
 * A term: its coefficient and its letters. −4a is `[-4, 'a']` and the number 3
 * is `[3, '']`.
 * @typedef {[number, string]} Term
 */

/**
 * Adds the like terms (the same letters), in the order they first appear.
 * @param {Term[]} terms
 * @returns {Term[]}
 */
export function combineLikeTerms(terms) {
  const totals = new Map();
  for (const [coefficient, letters] of terms) {
    totals.set(letters, (totals.get(letters) ?? 0) + coefficient);
  }
  return [...totals]
    .filter(([, coefficient]) => coefficient !== 0)
    .map(([letters, coefficient]) => [coefficient, letters]);
}

/**
 * What a minus in front of parentheses does: every term changes its sign.
 * @param {Term[]} terms
 * @returns {Term[]}
 */
export function changeSigns(terms) {
  return terms.map(([coefficient, letters]) => [-coefficient, letters]);
}

/**
 * Writes a polynomial as in the book. Its spaces are hard ones, so it never
 * breaks in two lines.
 * @param {Term[]} terms
 * @returns {string} HTML, with the letters in `<i>`.
 */
export function writeTerms(terms) {
  return terms
    .map(([coefficient, letters], index) => {
      const size = Math.abs(coefficient);
      const number = size === 1 && letters ? '' : size;
      const term = `${number}${letters ? `<i>${letters}</i>` : ''}`;
      const minus = coefficient < 0;
      if (index === 0) return minus ? `−${term}` : term;
      return `\u00a0${minus ? '−' : '+'}\u00a0${term}`;
    })
    .join('');
}

/**
 * The numbers of classes g8-c003 and g8-c004: all different, and a − c and
 * b − d are always 2 or more. `like` has the problems solved in steps.
 * @param {(min: number, max: number) => number} randomBetween
 * @returns {{ a: number, b: number, c: number, d: number,
 *   like: ReturnType<typeof likeTermsProblems> }}
 */
export function polynomialSumNumbers(randomBetween) {
  const c = randomBetween(2, 4);
  return {
    a: randomBetween(7, 9),
    b: randomBetween(5, 6),
    c,
    d: c === 2 ? 3 : 2,
    like: likeTermsProblems(randomBetween),
  };
}

const LETTERS = [
  ['x', 'y'],
  ['a', 'b'],
];

/**
 * A polynomial with two pairs of like terms. Its letters, signs, numbers and
 * order change each time; one term at least is negative, and no result is 0.
 * @param {(min: number, max: number) => number} randomBetween
 * @param {string[]} letters - The two letters it uses.
 * @returns {Term[]} Four terms; the first one is positive.
 */
export function likeTermsPolynomial(randomBetween, [one, two]) {
  const pair = () => {
    const big = randomBetween(5, 9);
    return [big, randomBetween(2, big - 2)];
  };
  const sign = () => (randomBetween(0, 1) ? 1 : -1);
  const [first, second] = pair();
  const [third, fourth] = pair();
  const signs = [sign(), sign(), sign()];
  // With no minus there would be no sign to watch
  if (signs.every((value) => value === 1)) signs[0] = -1;
  const x1 = /** @type {Term} */ ([first, one]);
  const x2 = /** @type {Term} */ ([signs[0] * second, one]);
  const y1 = /** @type {Term} */ ([signs[1] * third, two]);
  const y2 = /** @type {Term} */ ([signs[2] * fourth, two]);
  return randomBetween(0, 1) ? [x1, y1, x2, y2] : [x1, y1, y2, x2];
}

/**
 * The two problems of exercise 1.4 that are solved in steps, each with its own
 * letters.
 * @param {(min: number, max: number) => number} randomBetween
 * @returns {Record<'first' | 'second' | 'sum' | 'sumSecond', Term[]>}
 */
export function likeTermsProblems(randomBetween) {
  const turn = randomBetween(0, 1);
  return {
    first: likeTermsPolynomial(randomBetween, LETTERS[turn]),
    second: likeTermsPolynomial(randomBetween, LETTERS[1 - turn]),
    // Exercise 1.5: the first two terms are one parenthesis, the rest the other
    sum: likeTermsPolynomial(randomBetween, LETTERS[turn]),
    sumSecond: likeTermsPolynomial(randomBetween, LETTERS[1 - turn]),
  };
}

/**
 * The keys to type a result, placed as on a calculator: only what it can need.
 * '⌫' erases.
 */
const typingKeys = ([one, two]) => [
  [7, 8, 9, '⌫'],
  [4, 5, 6, '+'],
  [1, 2, 3, '−'],
  [one, 0, two],
];

/** «(8x − 5y) + (−3x + 2y)» */
const writeSum = (terms) =>
  `(${writeTerms(terms.slice(0, 2))})\u00a0+\u00a0(${writeTerms(terms.slice(2))})`;

/**
 * The tiles to remove the parentheses: each term of the second one with both
 * signs, «+» always first so its place says nothing.
 */
function openingTiles(terms) {
  const names = {};
  const keys = [2, 3].flatMap((index) => {
    const [coefficient, letter] = terms[index];
    const size = writeTerms([[Math.abs(coefficient), letter]]);
    names[`p${index}`] = `+${size}`;
    names[`m${index}`] = `−${size}`;
    return [`p${index}`, `m${index}`];
  });
  return { names, keys };
}

/**
 * A like-terms problem, ready for <guided-steps>.
 * @param {{ step: 'open' | 'group' | 'write', question: string, label: string,
 *   solution: string, ifMistake: Record<string, string> }[]} texts - One for
 *   each step shown.
 * @param {ReturnType<typeof polynomialSumNumbers>} numbers
 * @param {'first' | 'second' | 'sum' | 'sumSecond'} problem
 */
export function likeTermsSteps(texts, numbers, problem) {
  const terms = numbers.like[problem];
  const letters = [...new Set(terms.map(([, letter]) => letter))].sort();
  const tiles = terms.map((_, index) => `t${index}`);
  const opening = openingTiles(terms);
  const isSum = problem.startsWith('sum');
  return {
    likeTerms: terms,
    names: {
      ...Object.fromEntries(
        // Each tile carries its sign, except the first of the polynomial
        terms.map((term, index) => [
          tiles[index],
          `${index && term[0] > 0 ? '+' : ''}${writeTerms([term])}`,
        ]),
      ),
      ...opening.names,
      ...Object.fromEntries(
        letters.map((letter) => [letter, `<i>${letter}</i>`]),
      ),
    },
    // Without a drawing of its own, the component draws a segment
    illustration: {
      name: 'term-boxes',
      title: isSum ? writeSum(terms) : writeTerms(terms),
      boxes: [],
    },
    isWhole: false,
    // Each step is a card with its number (ADR 0175)
    isCards: true,
    steps: texts.map((text) => ({
      ...text,
      input: 'tiles',
      ...{
        open: {
          keys: [opening.keys, ['⌫']],
          given: writeTerms(terms.slice(0, 2)),
          moves: true,
        },
        // ⌫ goes under the tiles, within reach of the thumb
        group: { keys: [tiles, ['⌫']], groups: true, moves: true },
        write: { keys: typingKeys(letters), isTyped: true },
      }[text.step],
    })),
  };
}

/**
 * The blanks of the templates of classes g8-c003 and g8-c004. In each name,
 * "right" is the answer and "wrong" a real mistake.
 * @param {ReturnType<typeof polynomialSumNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialSumValues({ a, b, c, d, like }) {
  const write = writeTerms;
  const sum = (...terms) => write(combineLikeTerms(terms));
  const group = (...terms) => `(${write(terms)})`;
  const join = (...parts) => parts.join('\u00a0');

  // Exercise 4: like terms
  const reads4 = [
    [a, 'm'],
    [b, 'n'],
    [-c, 'm'],
  ];
  // Exercise 5: addition
  const first5 = [
    [a, 'a'],
    [b, 'b'],
  ];
  const second5 = [
    [c, 'a'],
    [-d, 'b'],
  ];
  const first5x = [
    [a, 'x'],
    [-b, 'y'],
  ];
  // Exercise 6: subtraction
  const second6 = [
    [c, 'x'],
    [d, 'y'],
  ];
  const minus5 = changeSigns(second5);
  // Exercise 7: with numbers, and in columns
  const first7 = [
    [-c, 'x'],
    [a, ''],
  ];
  const second7 = [
    [1, 'x'],
    [b, ''],
  ];
  return {
    psA: a,
    psB: b,
    psC: c,
    psD: d,
    psAMinusC: a - c,
    psAPlusC: a + c,
    psBMinusD: b - d,
    psBPlusD: b + d,
    psAMinusB: a - b,

    psLike4: write(reads4),
    psLike4Groups: join(
      `(${a}<i>m</i>`,
      '−',
      `${c}<i>m</i>)`,
      '+',
      `${b}<i>n</i>`,
    ),
    psLike4Result: sum(...reads4),
    psFirstRight: sum(...like.first),
    psSecondRight: sum(...like.second),
    psSum: writeSum(like.sum),
    psSumRight: sum(...like.sum),
    psSumSecond: writeSum(like.sumSecond),
    psSumSecondRight: sum(...like.sumSecond),

    psAdd5Read: join(group([a, 'm'], [b, 'n']), '+', group([c, 'm'], [d, 'n'])),

    psSub6Read: join(
      group([a, 'm'], [b, 'n']),
      '−',
      group([c, 'm'], [-d, 'n']),
    ),
    psSub6ReadOpen: write([
      [a, 'm'],
      [b, 'n'],
      [-c, 'm'],
      [d, 'n'],
    ]),
    psSub6ReadResult: sum([a, 'm'], [b, 'n'], [-c, 'm'], [d, 'n']),
    psMinus: `−${group(...second5)}`,
    psMinusRight: write(minus5),
    psMinusFirst: write([
      [-c, 'a'],
      [-d, 'b'],
    ]),
    psMinusNone: write(second5),
    psSub6: join(group(...first5), '−', group(...second5)),
    psSub6Right: sum(...first5, ...minus5),
    psSub6First: sum(...first5, [-c, 'a'], [-d, 'b']),
    psSub6None: sum(...first5, ...second5),
    psSub6x: join(group(...first5x), '−', group(...second6)),
    psSub6xRight: sum(...first5x, ...changeSigns(second6)),
    psSub6xFirst: sum(...first5x, [-c, 'x'], [d, 'y']),
    psSub6xNone: sum(...first5x, ...second6),

    psAdd7Read: join(group([a, 'm'], [b, '']), '+', group([c, 'm'], [-d, ''])),
    psAdd7ReadResult: sum([a, 'm'], [b, ''], [c, 'm'], [-d, '']),
    psSub7: join(group(...first7), '−', group(...second7)),
    psSub7Open: write([...first7, ...changeSigns(second7)]),
    psSub7Right: sum(...first7, ...changeSigns(second7)),
    psSub7X: sum(...first7, [1, 'x'], [-b, '']),
    psSub7Number: sum(...first7, [-1, 'x'], [b, '']),
    psColumn: write([
      [a, 'x'],
      [-d, 'y'],
    ]),
    psColumnSecond: write([
      [-c, 'x'],
      [b, 'y'],
    ]),
    psColumnRight: sum([a, 'x'], [-d, 'y'], [-c, 'x'], [b, 'y']),
    psColumnSigns: sum([a, 'x'], [-d, 'y'], [c, 'x'], [b, 'y']),
    psColumnLast: sum([a, 'x'], [-d, 'y'], [-c, 'x'], [-b, 'y']),
  };
}
