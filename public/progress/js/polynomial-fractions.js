// Polynomials over numbers, added or subtracted (8th grade, class g8-c006,
// exercise 1.11). Inside it is exercise 1.10 over a common bottom:
// (3x + 2y)/2 − (2x − y)/3 is 3(3x + 2y) − 2(2x − y), all over 6.

import {
  combinationParts,
  combinationResult,
  combinationValues,
  polynomialCombinationNumbers,
} from './polynomial-combinations.js';
import { writeTyped } from './like-terms-steps.js';
import { checkProduct } from './polynomial-products.js';
import { typedSteps, writeTerms } from './polynomial-sums.js';
import { commonMultiples, lcm, multiples } from './unlike-fractions.js';

/** @typedef {import('./polynomial-sums.js').Term} Term */
/** @typedef {import('./polynomial-combinations.js').Combination} Combination */

/**
 * A polynomial over a number: (3x + 2y)/2.
 * @typedef {{ terms: Term[], bottom: number }} Fraction
 */

/**
 * Two fractions with a + or a − between them.
 * @typedef {{ first: Fraction, second: Fraction, sign: 1 | -1 }} FractionSum
 */

const LETTERS = [
  ['a', 'b'],
  ['x', 'y'],
  ['m', 'n'],
];

/**
 * Bottoms with no common factor, so the m.c.m. is their product. None is a
 * pair of the homework (2 and 5, 3 and 2) or of the guide (2 and 3).
 */
const BOTTOMS = [
  [3, 4],
  [4, 3],
  [3, 5],
  [5, 3],
  [5, 2],
];

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

/**
 * @param {FractionSum} problem
 * @returns {number} The m.c.m. of the two bottoms.
 */
export const fractionCommon = ({ first, second }) =>
  lcm(first.bottom, second.bottom);

/**
 * The same problem as in exercise 1.10: each top times what its bottom needs.
 * A minus between them goes with the second number.
 * @param {FractionSum} problem
 * @returns {Combination}
 */
function asCombination(problem) {
  const common = fractionCommon(problem);
  const { first, second, sign } = problem;
  return {
    first: { factor: [common / first.bottom, 1], terms: first.terms },
    second: {
      factor: [(sign * common) / second.bottom, 1],
      terms: second.terms,
    },
  };
}

/**
 * Each top without its parenthesis: 3(3x + 2y) and −2(2x − y).
 * @param {FractionSum} problem
 * @returns {[Term[], Term[]]}
 */
export const fractionParts = (problem) =>
  combinationParts(asCombination(problem));

/**
 * @param {FractionSum} problem
 * @returns {Term[]} The reduced top; the bottom is the m.c.m.
 */
export const fractionResult = (problem) =>
  combinationResult(asCombination(problem));

/**
 * Whether the result has two terms and cannot be simplified: no number
 * divides both of them and the bottom.
 * @param {FractionSum} problem
 */
function isSimplest(problem) {
  const result = fractionResult(problem);
  if (result.length !== 2) return false;
  const [[a], [b]] = result;
  return gcd(gcd(Math.abs(a), Math.abs(b)), fractionCommon(problem)) === 1;
}

/**
 * The first problem that ends simplest, from the numbers picked: the numbers
 * move one at a time, so there is always one and the search ends.
 * @param {(i: number, j: number) => FractionSum} build
 * @param {(problem: FractionSum) => boolean} [isWanted] - Simplest, unless
 *   it asks for more.
 * @returns {FractionSum}
 */
function firstSimplest(build, isWanted = isSimplest) {
  for (let i = 0; i < 4; i += 1) {
    for (let j = 0; j < 4; j += 1) {
      const problem = build(i, j);
      if (isWanted(problem)) return problem;
    }
  }
  throw new Error('No problem ends simplest');
}

/** A number from `min` that moves `step` places and comes back: 1, 2, 3, 1… */
const moved = (start, step, min, max) =>
  min + ((start - min + step) % (max - min + 1));

/**
 * (p·x + q·y)/b1 ± (r·x + s·y)/b2, with the numbers with their signs.
 * @returns {FractionSum}
 */
const fractionSum = ([x, y], [b1, b2], [p, q], [r, s], sign) => ({
  first: {
    terms: [
      [p, x],
      [q, y],
    ],
    bottom: b1,
  },
  second: {
    terms: [
      [r, x],
      [s, y],
    ],
    bottom: b2,
  },
  sign,
});

/**
 * The problems of one try, each with its own letters and numbers.
 * @param {(min: number, max: number) => number} randomBetween
 */
export function polynomialFractionNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const between = randomBetween;
  /**
   * A problem whose numbers p and s move until it ends simplest.
   * @param {number[][]} bottoms - Where its pair of bottoms comes from.
   * @param {(p: number, s: number) => [number[], number[]]} tops
   * @param {1 | -1} sign
   */
  const problem = (bottoms, tops, sign, isWanted = isSimplest) => {
    const letters = pick(LETTERS);
    const pair = pick(bottoms);
    const [p, s] = [between(2, 4), between(1, 3)];
    return firstSimplest(
      (i, j) =>
        fractionSum(
          letters,
          pair,
          ...tops(moved(p, i, 2, 4), moved(s, j, 1, 3)),
          sign,
        ),
      isWanted,
    );
  };
  const [q, r] = [between(1, 3), between(1, 3)];
  const [a, b] = [between(2, 5), between(1, 4)];
  const [top, times] = pick(BOTTOMS);
  const [x, y] = pick(LETTERS);
  return {
    // As the guide: (px + qy)/b1 − (rx − sy)/b2
    // As the guide, the result starts positive: (5x + 8y)/6. With 1x in the
    // second top, a p that makes it positive is always found
    example: problem(
      BOTTOMS,
      (p, s) => [
        [p, q],
        [1, -s],
      ],
      -1,
      (sum) => isSimplest(sum) && fractionResult(sum)[0][0] > 0,
    ),
    // One fraction made bigger: (2x − 3y)/4 over 12
    convert: {
      top: /** @type {Fraction} */ ({
        terms: [
          [a, x],
          [-b, y],
        ],
        bottom: top,
      }),
      times,
    },
    // The same bottom: only the minus over the whole top is new
    same: problem(
      [
        [5, 5],
        [7, 7],
      ],
      (p, s) => [
        [p + 2, q],
        [r, -s],
      ],
      -1,
    ),
    plus: problem(
      BOTTOMS,
      (p, s) => [
        [p, q],
        [r, -s],
      ],
      1,
    ),
    minus: problem(
      BOTTOMS,
      (p, s) => [
        [p, q],
        [r, -s],
      ],
      -1,
    ),
    less: problem(
      BOTTOMS,
      (p, s) => [
        [p, -q],
        [r, s],
      ],
      -1,
    ),
    alone: problem(
      BOTTOMS,
      (p, s) => [
        [p, -q],
        [r, -s],
      ],
      -1,
    ),
    // Repaso: a problem of exercise 1.10
    review: polynomialCombinationNumbers(randomBetween).alone,
  };
}

/**
 * Terms as MathML, for the top of a fraction: «3x + 2y».
 * @param {Term[]} terms
 */
function mathTerms(terms) {
  return terms
    .map(([n, letter], index) => {
      const sign = n < 0 ? '<mo>−</mo>' : index ? '<mo>+</mo>' : '';
      const size = Math.abs(n);
      const number = size === 1 && letter ? '' : `<mn>${size}</mn>`;
      // Single quotes: the steps go through JSON, where a " would end the text
      const name = letter ? `<mi class='letter'>${letter}</mi>` : '';
      return `${sign}${number}${name}`;
    })
    .join('');
}

/**
 * A fraction with a top already in MathML.
 * @param {string} top
 * @param {number} bottom
 * @param {boolean} [isMarked] - The bottom marked: the step looks at it.
 */
const fraction = (top, bottom, isMarked = false) =>
  `<math><mfrac><mrow>${top}</mrow><mn${isMarked ? " class='worked-steps__mark'" : ''}>${bottom}</mn></mfrac></math>`;

/** A whole fraction framed: the step looks at it. Single quotes, as in JSON. */
const framed = (html) => `<span class='worked-steps__frame'>${html}</span>`;

/** «3(3x + 2y)» in MathML, with its parenthesis; a 1 is not written. */
const timesTerms = (times, terms) =>
  `${times === 1 ? '' : `<mn>${times}</mn>`}<mo>(</mo>${mathTerms(terms)}<mo>)</mo>`;

/**
 * «3: 3, 6, 9, 12, 15, 18», with the numbers that are also in the other list
 * marked when `mark`: the pupil circles them and takes the smallest.
 * @param {number} bottom
 * @param {number} other - The other bottom.
 * @param {boolean} mark
 */
function listOfMultiples(bottom, other, mark) {
  const common = commonMultiples(bottom, other);
  const written = multiples(bottom).map((value) =>
    mark && common.includes(value) ? `<mark>${value}</mark>` : value,
  );
  return `${bottom}:\u00a0${written.join(',\u00a0')}`;
}

/** The space between two things that must stay on one line. */
const glue = (...parts) => parts.join('\u00a0');

/**
 * The blanks of one problem: `{pfExTitle}`, `{pfExCommon}`…
 * @param {string} prefix - E.g. `'pfEx'`.
 * @param {FractionSum} problem
 */
function fractionValues(prefix, problem) {
  const { first, second, sign } = problem;
  const common = fractionCommon(problem);
  const [k1, k2] = [common / first.bottom, common / second.bottom];
  const op = sign < 0 ? '−' : '+';
  const [one, two] = fractionParts(problem);
  const result = fractionResult(problem);
  const top1 = mathTerms(first.terms);
  const top2 = mathTerms(second.terms);
  // «12 ÷ 3 = 4», and the fraction with 4 on top and 12 below
  const divide = (bottom, times) => glue(common, '÷', bottom, '=', times);
  const wider = (top, bottom, times, terms) =>
    glue(
      fraction(top, bottom),
      '=',
      fraction(timesTerms(times, terms), common),
    );
  // «3(2x + y) = 6x + 3y», and the second with its sign: «−5(x − 2y) = …»
  const product = (times, terms, result) =>
    glue(`${times}(${writeTerms(terms)})`, '=', writeTerms(result));
  return {
    // The expression on top of each page, with what the step looks at marked
    [`${prefix}MarkBottoms`]: glue(
      fraction(top1, first.bottom, true),
      op,
      fraction(top2, second.bottom, true),
    ),
    [`${prefix}Mark1`]: glue(
      framed(fraction(top1, first.bottom)),
      op,
      fraction(top2, second.bottom),
    ),
    [`${prefix}Mark2`]: glue(
      fraction(top1, first.bottom),
      op,
      framed(fraction(top2, second.bottom)),
    ),
    [`${prefix}Wide`]: glue(
      fraction(timesTerms(k1, first.terms), common),
      op,
      fraction(timesTerms(k2, second.terms), common),
    ),
    [`${prefix}Product1`]: product(k1, first.terms, one),
    [`${prefix}Product2`]: product(
      `${sign < 0 ? '−' : ''}${k2}`,
      second.terms,
      two,
    ),
    // The like terms of the top, as in exercise 1.10: «Con x: 6x − 5x = x»
    ...combinationValues(`${prefix}Top`, asCombination(problem)),
    [`${prefix}Title`]: glue(
      fraction(top1, first.bottom),
      op,
      fraction(top2, second.bottom),
    ),
    [`${prefix}Bottom1`]: first.bottom,
    [`${prefix}Bottom2`]: second.bottom,
    [`${prefix}Common`]: common,
    [`${prefix}Times1`]: k1,
    [`${prefix}Times2`]: k2,
    [`${prefix}Factor2`]: sign < 0 ? `−${k2}` : String(k2),
    // The l.c.m. as in 7th grade (ADR 0141): six multiples of each bottom
    [`${prefix}List1`]: listOfMultiples(first.bottom, second.bottom, true),
    [`${prefix}List2`]: listOfMultiples(second.bottom, first.bottom, true),
    [`${prefix}Lists`]: [first.bottom, second.bottom]
      .map((bottom, index, both) =>
        listOfMultiples(bottom, both[1 - index], false),
      )
      .join('<br>'),
    [`${prefix}Fraction1`]: fraction(top1, first.bottom),
    [`${prefix}Fraction2`]: fraction(top2, second.bottom),
    [`${prefix}Divide1`]: divide(first.bottom, k1),
    [`${prefix}Divide2`]: divide(second.bottom, k2),
    [`${prefix}Wider1`]: wider(top1, first.bottom, k1, first.terms),
    [`${prefix}Wider2`]: wider(top2, second.bottom, k2, second.terms),
    // The two fractions over the m.c.m., apart and then on one bar
    [`${prefix}Wide1`]: fraction(timesTerms(k1, first.terms), common),
    [`${prefix}Wide2`]: fraction(timesTerms(k2, second.terms), common),
    [`${prefix}One`]: fraction(
      `${timesTerms(k1, first.terms)}<mo>${op}</mo>${timesTerms(k2, second.terms)}`,
      common,
    ),
    [`${prefix}Open`]: fraction(mathTerms([...one, ...two]), common),
    [`${prefix}OpenTop`]: writeTerms([...one, ...two]),
    [`${prefix}FirstTop`]: writeTerms(one),
    [`${prefix}SecondTop`]: writeTerms(two),
    [`${prefix}Right`]: fraction(mathTerms(result), common),
    [`${prefix}RightTop`]: writeTerms(result),
  };
}

const PREFIXES = {
  example: 'pfEx',
  same: 'pfSame',
  plus: 'pfPlus',
  minus: 'pfMinus',
  less: 'pfLess',
  alone: 'pfAlone',
};

/**
 * The blanks of the templates of exercise 1.11.
 * @param {ReturnType<typeof polynomialFractionNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialFractionValues(numbers) {
  const { top, times } = numbers.convert;
  const common = top.bottom * times;
  const bigTop = top.terms.map(([n, letter]) => [n * times, letter]);
  const values = {
    pfConvertTitle: fraction(mathTerms(top.terms), top.bottom),
    pfConvertBottom: top.bottom,
    pfConvertTimes: times,
    pfConvertCommon: common,
    pfConvertRightTop: writeTerms(/** @type {Term[]} */ (bigTop)),
    pfConvertRight: fraction(mathTerms(/** @type {Term[]} */ (bigTop)), common),
    ...combinationValues('pfReview', numbers.review),
  };
  for (const [name, prefix] of Object.entries(PREFIXES)) {
    Object.assign(values, fractionValues(prefix, numbers[name]));
  }
  return values;
}

/** The key that goes from the top of the fraction to the bottom. */
export const DOWN = '↓';

/**
 * Where each step writes in the fraction, so the pupil always sees where what
 * is found goes: the m.c.m. below, the tops above (ADR 0176).
 * @typedef {{ slot: 'top' | 'bottom' | 'both', top?: string, bottom?: number }} FractionPlace
 */

/**
 * Puts each step in its place of the fraction. A second top goes after the
 * first one, which is already written above.
 * @param {ReturnType<typeof typedSteps>} typed
 * @param {number} bottom - The m.c.m., once known.
 */
function inFraction(typed, bottom) {
  const [first] = typed.parts;
  const place = (step) => {
    if (step.step === 'common') return { slot: 'bottom' };
    if (step.step === 'whole') return { slot: 'both' };
    if (step.step === 'second')
      return { slot: 'top', top: writeTerms(first), bottom };
    return { slot: 'top', bottom };
  };
  return {
    ...typed,
    steps: typed.steps.map((step) => ({
      ...step,
      fraction: place(step),
      // The whole fraction needs a key to go down to the bottom
      keys:
        step.step === 'whole'
          ? [...step.keys.slice(0, -1), [...step.keys.at(-1), DOWN]]
          : step.keys,
    })),
  };
}

/**
 * One problem of exercise 1.11. The pupil types the m.c.m. (`common`) below
 * and the tops above, each in its place of the fraction; at the end, the whole
 * fraction at once (`whole`).
 * @param {import('./polynomial-sums.js').TypedText[]} texts - One for each step.
 * @param {ReturnType<typeof polynomialFractionNumbers>} numbers
 * @param {'convert' | 'same' | 'plus' | 'minus' | 'less' | 'alone' | 'review'} problem
 */
export function fractionSteps(texts, numbers, problem) {
  const values = polynomialFractionValues(numbers);
  if (problem === 'review') {
    const { review } = numbers;
    return {
      ...typedSteps(
        texts,
        combinationParts(review),
        review.first.terms.map(([, letter]) => letter),
        /** @type {string} */ (values.pfReviewTitle),
      ),
      isProduct: true,
    };
  }
  if (problem === 'convert') {
    const { top, times } = numbers.convert;
    const typed = typedSteps(
      texts,
      [
        top.terms.map(
          ([n, letter]) => /** @type {Term} */ ([n * times, letter]),
        ),
      ],
      top.terms.map(([, letter]) => letter),
      /** @type {string} */ (values.pfConvertTitle),
    );
    return { ...inFraction(typed, top.bottom * times), isProduct: true };
  }
  const sum = numbers[problem];
  const common = fractionCommon(sum);
  const typed = typedSteps(
    texts,
    fractionParts(sum),
    sum.first.terms.map(([, letter]) => letter),
    /** @type {string} */ (values[`${PREFIXES[problem]}Title`]),
  );
  return {
    ...inFraction(typed, common),
    isProduct: true,
    common,
    bottoms: [sum.first.bottom, sum.second.bottom],
  };
}

/**
 * The fraction being written, with the place where the keys go marked.
 * @param {FractionPlace} place
 * @param {(string | number)[]} keys - Typed; with `both`, `DOWN` goes below.
 * @param {boolean} [isDone] - Already checked: no place is marked.
 * @returns {string} HTML that never breaks in two lines.
 */
export function writeFraction(
  { slot, top = '', bottom },
  keys,
  isDone = false,
) {
  const at = keys.indexOf(DOWN);
  const above = slot === 'bottom' ? [] : at < 0 ? keys : keys.slice(0, at);
  const below =
    slot === 'top'
      ? []
      : slot === 'bottom'
        ? keys
        : at < 0
          ? []
          : keys.slice(at + 1);
  const active = slot === 'both' ? (at < 0 ? 'top' : 'bottom') : slot;
  // After a top already written, a sign is spaced as in «8x + 2y − 3x»
  const typed = writeTyped(above);
  const upper =
    top && typed
      ? `${top}\u00a0${typed.replace(/^([+−])/, '$1\u00a0')}`
      : top || typed;
  const lower = slot === 'top' ? String(bottom) : writeTyped(below);
  // Marked: the place being typed; dashed: a place still empty
  const place = (name, html) => {
    const kind =
      !isDone && name === active
        ? ' guided-steps__slot--active'
        : html
          ? ''
          : ' guided-steps__slot--empty';
    return `<span class="guided-steps__slot${kind}">${html}</span>`;
  };
  return `<span class="guided-steps__fraction">${place('top', upper)}<span class="guided-steps__bar"></span>${place('bottom', lower)}</span>`;
}

/**
 * The whole fraction typed: the top, `DOWN` and the bottom. The top is checked
 * first, and the mistake says which part is wrong.
 * @param {(string | number)[]} keys
 * @param {Term[]} terms - The terms of the top, before reducing them.
 * @param {number} common
 * @param {[number, number]} bottoms
 * @returns {string} 'right', 'noBottom', 'bottom', 'added', or a mistake of the
 *   top as in `checkProduct`.
 */
export function checkFraction(keys, terms, common, bottoms) {
  const at = keys.indexOf(DOWN);
  if (at < 0 || at === keys.length - 1) return 'noBottom';
  const top = keys.slice(0, at);
  const bottom = keys.slice(at + 1);
  if (bottom.includes(DOWN)) return 'form';
  const above = checkProduct(top, terms);
  if (above !== 'right') return above;
  const below = checkCommon(bottom, common, bottoms);
  if (below === 'right' || below === 'added') return below;
  return 'bottom';
}

/**
 * The m.c.m. typed. Adding the bottoms is the mistake of numeric fractions too,
 * so it has its own name and its own feedback.
 * @param {(string | number)[]} keys - The keys typed.
 * @param {number} common
 * @param {[number, number]} bottoms
 * @returns {string} 'right', 'added', or the mistake as in `checkProduct`.
 */
export function checkCommon(keys, common, [b1, b2]) {
  if (keys.join('') === String(b1 + b2) && b1 + b2 !== common) return 'added';
  return checkProduct(keys, [[common, '']]);
}
