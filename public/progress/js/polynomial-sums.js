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
 *   like: ReturnType<typeof likeTermsProblems>,
 *   typed: ReturnType<typeof typedNumbers> }}
 */
export function polynomialSumNumbers(randomBetween) {
  const c = randomBetween(2, 4);
  return {
    a: randomBetween(7, 9),
    b: randomBetween(5, 6),
    c,
    d: c === 2 ? 3 : 2,
    like: likeTermsProblems(randomBetween),
    typed: typedNumbers(randomBetween),
  };
}

const TYPED_LETTERS = [
  ['a', 'b'],
  ['x', 'y'],
  ['m', 'n'],
];

/**
 * The numbers and letters of the questions of 1.6 that are typed, so each try
 * is a different one. a − c is 2 or more and b is never d, so no result is 0.
 * @param {(min: number, max: number) => number} randomBetween
 */
function typedNumbers(randomBetween) {
  const a = randomBetween(5, 9);
  const [one, two] = TYPED_LETTERS[randomBetween(0, TYPED_LETTERS.length - 1)];
  const b = randomBetween(2, 9);
  // Any number from 2 to 9 but b
  const other = randomBetween(2, 8);
  return {
    a,
    b,
    c: randomBetween(2, a - 2),
    d: other < b ? other : other + 1,
    one,
    two,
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
  [one, 0, two].filter((key) => key !== undefined),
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
 * @typedef {{ step: 'remove' | 'first' | 'second' | 'conclusion', question: string, label: string,
 *   solution: string, ifMistake: Record<string, string> }} TypedText
 */

/**
 * The second parenthesis of exercise 1.6 with its signs changed.
 * @param {ReturnType<typeof typedNumbers>} numbers
 * @returns {Term[]}
 */
const oppositeTerms = ({ c, d, one, two }, sign = 1) => [
  [-c, one],
  [sign * d, two],
];

/**
 * @param {ReturnType<typeof typedNumbers>} numbers
 * @param {1 | -1} [sign] - Of the second term; the other parenthesis has the
 *   opposite one.
 */
const firstTerms = ({ a, b, one, two }, sign = 1) =>
  /** @type {Term[]} */ ([
    [a, one],
    [sign * b, two],
  ]);

/**
 * @param {ReturnType<typeof typedNumbers>} numbers
 * @param {1 | -1} [sign] - As in `firstTerms`.
 */
const secondTerms = ({ c, d, one, two }, sign = 1) =>
  /** @type {Term[]} */ ([
    [c, one],
    [-sign * d, two],
  ]);

/**
 * A problem typed one part at a time (ADR 0175): each step has the terms it
 * must write.
 * @param {TypedText[]} texts
 * @param {Term[][]} parts - The terms of each parenthesis or letter.
 * @param {string[]} letters
 * @param {string} title - The expression on top.
 */
export const typedSteps = (texts, parts, letters, title) => ({
  parts,
  names: Object.fromEntries(letters.map((l) => [l, `<i>${l}</i>`])),
  illustration: { name: 'term-boxes', title, boxes: [] },
  isWhole: false,
  isCards: true,
  steps: texts.map((text) => ({
    ...text,
    input: 'tiles',
    keys: typingKeys(letters),
    isTyped: true,
  })),
});

/**
 * A minus before a parenthesis: the pupil writes each term with its new sign.
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 */
export function oppositeSteps(texts, { typed }) {
  return typedSteps(
    texts,
    oppositeTerms(typed).map((term) => [term]),
    [typed.one, typed.two],
    `−(${writeTerms(secondTerms(typed))})`,
  );
}

/**
 * A subtraction of exercise 1.6: the pupil removes the parentheses, reduces one
 * letter at a time and writes the answer, as in the notebook.
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 * @param {1 | -1} [sign] - As in `firstTerms`.
 */
export function subtractionSteps(texts, { typed }, sign = 1) {
  const first = firstTerms(typed, sign);
  const opposite = oppositeTerms(typed, sign);
  const second = secondTerms(typed, sign);
  return typedSteps(
    texts,
    [
      [first[0], opposite[0]],
      [first[1], opposite[1]],
    ],
    [typed.one, typed.two],
    `(${writeTerms(first)})\u00a0−\u00a0(${writeTerms(second)})`,
  );
}

/**
 * The same with a minus in the first parenthesis: (ax − by) − (cx + dy).
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 */
export function differenceSteps(texts, numbers) {
  return subtractionSteps(texts, numbers, -1);
}

/**
 * The rows of a sum in columns, in exercise 1.7: two of them, so each question
 * of the same try is another sum.
 * @param {ReturnType<typeof typedNumbers>} numbers
 * @returns {{ column: Term[][], columnOther: Term[][] }}
 */
const columnRows = ({ a, b, c, d, one, two }) => ({
  column: [
    [
      [a, one],
      [-d, two],
    ],
    [
      [-c, one],
      [b, two],
    ],
  ],
  columnOther: [
    [
      [c, one],
      [b, two],
    ],
    [
      [-a, one],
      [-d, two],
    ],
  ],
});

/** A term of the second column, with its sign apart, as in the notebook. */
const signed = ([n, letter]) =>
  `${n < 0 ? '−' : '+'}\u00a0${writeTerms([[Math.abs(n), letter]])}`;

/**
 * A sum in columns: the pupil adds each column and writes the answer.
 * @param {TypedText[]} texts
 * @param {Term[][]} rows - The two polynomials.
 * @param {[string, string]} letters
 */
function columnTypedSteps(texts, [top, bottom], letters) {
  const row = ([first, second]) => [writeTerms([first]), signed(second)];
  return {
    ...typedSteps(
      texts,
      [
        [top[0], bottom[0]],
        [top[1], bottom[1]],
      ],
      letters,
      '',
    ),
    // The columns go inside each step, with the answer typed under its own
    illustration: undefined,
    columns: { letters, rows: [row(top), row(bottom)] },
  };
}

/**
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 */
export function columnSteps(texts, { typed }) {
  const { column } = columnRows(typed);
  return columnTypedSteps(texts, column, [typed.one, typed.two]);
}

/**
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 */
export function otherColumnSteps(texts, { typed }) {
  const { columnOther } = columnRows(typed);
  return columnTypedSteps(texts, columnOther, [typed.one, typed.two]);
}

/**
 * The parentheses of the subtraction with numbers alone: (−cx + b) − (x + d).
 * @param {ReturnType<typeof typedNumbers>} numbers
 * @returns {{ first: Term[], second: Term[], changed: Term[] }}
 */
function mixedTerms({ b, c, d, one }) {
  return {
    first: [
      [-c, one],
      [b, ''],
    ],
    second: [
      [1, one],
      [d, ''],
    ],
    changed: [
      [-1, one],
      [-d, ''],
    ],
  };
}

/**
 * A subtraction with a letter and numbers alone, typed step by step.
 * @param {TypedText[]} texts
 * @param {{ typed: ReturnType<typeof typedNumbers> }} numbers
 */
export function mixedSteps(texts, { typed }) {
  const { first, second, changed } = mixedTerms(typed);
  return typedSteps(
    texts,
    [
      [first[0], changed[0]],
      [first[1], changed[1]],
    ],
    [typed.one],
    `(${writeTerms(first)})\u00a0−\u00a0(${writeTerms(second)})`,
  );
}

/** @param {ReturnType<typeof typedNumbers>} typed - Blanks `st…`. */
function typedValues(typed) {
  const { a, b, c, d, one, two } = typed;
  const changed = [...firstTerms(typed), ...oppositeTerms(typed)];
  const other = [...firstTerms(typed, -1), ...oppositeTerms(typed, -1)];
  const { column, columnOther } = columnRows(typed);
  const mixed = mixedTerms(typed);
  const total = (terms) => writeTerms(combineLikeTerms(terms));
  return {
    stColumnRight: total(column.flat()),
    stOtherColumnRight: total(columnOther.flat()),
    stMixedOpen: writeTerms([...mixed.first, ...mixed.changed]),
    stMixedRight: total([...mixed.first, ...mixed.changed]),
    stA: a,
    stB: b,
    stC: c,
    stD: d,
    stOne: one,
    stTwo: two,
    stOpen: writeTerms(changed),
    stRight: writeTerms(combineLikeTerms(changed)),
    stMinusRight: writeTerms(oppositeTerms(typed)),
    stOtherOpen: writeTerms(other),
    stOtherRight: writeTerms(combineLikeTerms(other)),
  };
}

/**
 * The blanks of the templates of classes g8-c003 and g8-c004. In each name,
 * "right" is the answer and "wrong" a real mistake.
 * @param {ReturnType<typeof polynomialSumNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialSumValues({ a, b, c, d, like, typed }) {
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
  // Exercise 6: subtraction
  const minus5 = changeSigns(second5);
  // Exercise 7: with numbers, and in columns
  return {
    ...typedValues(typed),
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
    // One letter at a time, for the boxes in steps
    psSub6ReadM: write([
      [a, 'm'],
      [-c, 'm'],
    ]),
    psSub6ReadMResult: sum([a, 'm'], [-c, 'm']),
    psSub6ReadN: write([
      [b, 'n'],
      [d, 'n'],
    ]),
    psSub6ReadNResult: sum([b, 'n'], [d, 'n']),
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

    psAdd7Read: join(group([a, 'm'], [b, '']), '+', group([c, 'm'], [-d, ''])),
    psAdd7ReadResult: sum([a, 'm'], [b, ''], [c, 'm'], [-d, '']),
  };
}
