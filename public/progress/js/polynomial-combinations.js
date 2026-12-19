// Two numbers times two polynomials, then reduce (8th grade, class g8-c006,
// exercise 1.10). Nothing is new: it is exercise 1.8 twice and then 1.5.

import { quotientTerms } from './polynomial-divisions.js';
import {
  inParentheses,
  productTerms,
  writeFactor,
} from './polynomial-products.js';
import { combineLikeTerms, typedSteps, writeTerms } from './polynomial-sums.js';

/** @typedef {import('./polynomial-sums.js').Term} Term */
/** @typedef {import('./polynomial-products.js').Product} Product */
/** @typedef {import('./polynomial-divisions.js').Division} Division */

/**
 * The sum of two products. A minus between them is the sign of the second
 * number: − 3(2a − 4b) multiplies by −3.
 * @typedef {{ first: Product, second: Product }} Combination
 */

const LETTERS = [
  ['a', 'b'],
  ['x', 'y'],
  ['m', 'n'],
];

/**
 * f1, f2, q and s of «alone»: f1(px − qy) − f2(rx − sy) leaves f2·s − f1·q = 1
 * as the coefficient of y. None is the pair 3 and −2 of the homework.
 */
const LEAVE_ONE = [
  [5, 2, 1, 3],
  [5, 3, 1, 2],
  [4, 5, 1, 1],
  [3, 4, 1, 1],
];

/**
 * f1(px + qy) + f2(rx + sy), from the numbers with their signs.
 * @returns {Combination}
 */
const combination = ([x, y], [f1, p, q], [f2, r, s]) => ({
  first: {
    factor: [f1, 1],
    terms: [
      [p, x],
      [q, y],
    ],
  },
  second: {
    factor: [f2, 1],
    terms: [
      [r, x],
      [s, y],
    ],
  },
});

/**
 * The problems of one try, each with its own letters and numbers. The pairs of
 * numbers outside are never those of the homework (4 and 2, 2 and 3, 6 and −7,
 * 3 and −2), and no letter cancels out.
 * @param {(min: number, max: number) => number} randomBetween
 */
export function polynomialCombinationNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const letters = () => pick(LETTERS);
  const between = randomBetween;
  // As in the guide: f1(−px + qy) − f2(rx − sy), no letter can reach 0
  const likeGuide = (f1, f2) =>
    combination(
      letters(),
      [f1, -between(3, 6), between(1, 3)],
      [-f2, between(2, 4), -between(2, 4)],
    );
  const [f1, f2, q, s] = pick(LEAVE_ONE);
  const divisor = pick([3, 4]);
  return {
    example: likeGuide(between(2, 3), between(4, 5)),
    // Only additions: 4(a + b) + 2(2a + b)
    plus: combination(
      letters(),
      [pick([3, 5]), between(1, 4), between(1, 4)],
      [pick([4, 5]), between(2, 4), between(1, 3)],
    ),
    // f1·p is at least 10 and f2·r at most 8, so x never cancels out
    minus: combination(
      letters(),
      [between(5, 6), between(2, 4), between(1, 3)],
      [-between(2, 4), between(1, 2), -between(2, 4)],
    ),
    guided: likeGuide(between(4, 5), between(2, 3)),
    alone: combination(
      letters(),
      [f1, between(3, 5), -q],
      [-f2, between(1, 2), -s],
    ),
    // Repaso: a division of exercise 1.9, (12x − 8y) ÷ (−4)
    review: /** @type {Division} */ (
      (([x, y]) => ({
        divisor: [-divisor, 1],
        terms: [
          [divisor * between(2, 4), x],
          [-divisor * between(2, 4), y],
        ],
      }))(letters())
    ),
  };
}

/**
 * Each parenthesis without it: the first line of the guide, in two parts.
 * @param {Combination} problem
 * @returns {[Term[], Term[]]}
 */
export function combinationParts({ first, second }) {
  return [productTerms(first), productTerms(second)];
}

/**
 * @param {Combination} problem
 * @returns {Term[]} The reduced result.
 */
export function combinationResult(problem) {
  return combineLikeTerms(combinationParts(problem).flat());
}

/** «2(−8a + b)», without the sign of the number. */
const writeProductOf = ({ factor: [top], terms }) =>
  `${Math.abs(top)}(${writeTerms(terms)})`;

/**
 * The four multiplications, one each: «−3 × (−4b) = 12b».
 * @param {Combination} problem
 * @returns {string[]}
 */
function writeCalculations(problem) {
  return [problem.first, problem.second].flatMap((product) =>
    productTerms(product).map((result, index) => {
      const factor = writeFactor(product.factor);
      const term = inParentheses(writeTerms([product.terms[index]]));
      return `${factor}\u00a0×\u00a0${term}\u00a0=\u00a0${writeTerms([result])}`;
    }),
  );
}

/**
 * The blanks of one problem: `{pcExTitle}`, `{pcExFirst}`…
 * @param {string} prefix - E.g. `'pcEx'`.
 * @param {Combination} problem
 */
export function combinationValues(prefix, problem) {
  const { first, second } = problem;
  const [one, two] = combinationParts(problem);
  const sign = second.factor[0] < 0 ? '−' : '+';
  const open = writeTerms([...one, ...two]);
  const [a, b] = one.map((term) => writeTerms([term]));
  // With its sign, as it is moved next to its like term
  const [c, d] = two.map(
    (term) =>
      `${term[0] < 0 ? '−' : '+'}\u00a0${writeTerms([[Math.abs(term[0]), term[1]]])}`,
  );
  const [x, y] = combinationResult(problem).map((term) => writeTerms([term]));
  const [calc1, calc2, calc3, calc4] = writeCalculations(problem);
  const [[, letterA], [, letterB]] = problem.first.terms;
  return {
    [`${prefix}Calc1`]: calc1,
    [`${prefix}Calc2`]: calc2,
    [`${prefix}Calc3`]: calc3,
    [`${prefix}Calc4`]: calc4,
    [`${prefix}LetterA`]: letterA,
    [`${prefix}LetterB`]: letterB,
    [`${prefix}Title`]: `${writeProductOf(first)}\u00a0${sign}\u00a0${writeProductOf(second)}`,
    [`${prefix}Factor1`]: writeFactor(first.factor),
    [`${prefix}Factor2`]: writeFactor(second.factor),
    [`${prefix}Size2`]: Math.abs(second.factor[0]),
    [`${prefix}FirstProduct`]: writeProductOf(first),
    [`${prefix}SecondProduct`]: `${sign}\u00a0${writeProductOf(second)}`,
    [`${prefix}First`]: writeTerms(one),
    // What follows the first part in the whole line: « − 6a + 12b»
    [`${prefix}SecondSigned`]: open.slice(writeTerms(one).length).trim(),
    [`${prefix}Open`]: open,
    // The like terms together: first those of one letter, then the other
    [`${prefix}OneA`]: a,
    [`${prefix}OneB`]: b,
    [`${prefix}TwoA`]: c,
    [`${prefix}TwoB`]: d,
    [`${prefix}ResultA`]: x,
    [`${prefix}ResultB`]: y,
    [`${prefix}Right`]: writeTerms(combinationResult(problem)),
  };
}

const PREFIXES = {
  example: 'pcEx',
  plus: 'pcPlus',
  minus: 'pcMinus',
  guided: 'pcGuide',
  alone: 'pcAlone',
};

/** «(12x − 8y) ÷ (−4)» */
const reviewTitle = ({ divisor, terms }) =>
  `(${writeTerms(terms)})\u00a0÷\u00a0${inParentheses(writeFactor(divisor))}`;

/**
 * The blanks of the templates of exercise 1.10.
 * @param {ReturnType<typeof polynomialCombinationNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialCombinationValues(numbers) {
  const values = {
    pcReviewTitle: reviewTitle(numbers.review),
    pcReviewRight: writeTerms(quotientTerms(numbers.review)),
  };
  for (const [name, prefix] of Object.entries(PREFIXES)) {
    Object.assign(values, combinationValues(prefix, numbers[name]));
  }
  return values;
}

/**
 * One problem of exercise 1.10: each parenthesis, then the reduced result.
 * @param {import('./polynomial-sums.js').TypedText[]} texts - One for each step.
 * @param {ReturnType<typeof polynomialCombinationNumbers>} numbers
 * @param {'plus' | 'minus' | 'guided' | 'alone' | 'review'} problem
 */
export function combinationSteps(texts, numbers, problem) {
  const values = polynomialCombinationValues(numbers);
  const isReview = problem === 'review';
  const parts = isReview
    ? quotientTerms(numbers.review).map((term) => [term])
    : combinationParts(numbers[problem]);
  const terms = isReview ? numbers.review.terms : numbers[problem].first.terms;
  return {
    ...typedSteps(
      texts,
      parts,
      terms.map(([, letter]) => letter),
      /** @type {string} */ (values[`${PREFIXES[problem] ?? 'pcReview'}Title`]),
    ),
    isProduct: true,
  };
}
