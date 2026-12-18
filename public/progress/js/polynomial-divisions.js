// A polynomial divided by a number (8th grade, class g8-c005, exercise 1.9).
// As in the book, dividing is multiplying by the number flipped (its
// reciprocal), and then it is the same as exercise 1.8.

import {
  inParentheses,
  productTerms,
  productValues,
  writeFactor,
} from './polynomial-products.js';
import { typedSteps, writeTerms } from './polynomial-sums.js';

/** @typedef {import('./polynomial-sums.js').Term} Term */
/** @typedef {import('./polynomial-products.js').Product} Product */

/**
 * A polynomial divided by a number. The divisor is `[top, bottom]`, so −5 is
 * `[-5, 1]` and 3/2 is `[3, 2]`.
 * @typedef {{ divisor: [number, number], terms: Term[] }} Division
 */

const LETTERS = [
  ['a', 'b'],
  ['x', 'y'],
  ['m', 'n'],
];

/** Fractions to divide by; never 3/2, the one of the homework. */
const FRACTIONS = [
  [2, 3],
  [3, 4],
  [4, 3],
  [2, 5],
];

/**
 * The number flipped: 2 → ½, −5 → −⅕, 3/2 → 2/3. The sign stays on top.
 * @param {[number, number]} number - `[top, bottom]`.
 * @returns {[number, number]}
 */
export function reciprocal([top, bottom]) {
  return [Math.sign(top) * bottom, Math.abs(top)];
}

/**
 * The division as the product it is: the terms times the reciprocal.
 * @param {Division} division
 * @returns {Product}
 */
const asProduct = ({ divisor, terms }) => ({
  factor: reciprocal(divisor),
  terms,
});

/**
 * Divides every term by the number.
 * @param {Division} division
 * @returns {Term[]}
 */
export function quotientTerms(division) {
  return productTerms(asProduct(division));
}

/**
 * The problems of one try, each with its own letters and numbers. Every
 * division is exact, and none uses the divisors of the homework (2, −5, 3/2).
 * @param {(min: number, max: number) => number} randomBetween
 */
export function polynomialDivisionNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const times = () => randomBetween(2, 4);
  const letters = () => pick(LETTERS);

  const [m, n] = letters();
  const [c, d] = letters();
  const [p, q] = letters();
  const [r, s] = letters();
  const [t, u] = letters();
  const [v, w] = letters();
  const [y, z] = letters();
  const exampleDivisor = pick([3, 4]);
  const positiveDivisor = pick([3, 4, 6]);
  const negativeDivisor = pick([2, 3, 4, 6]);
  const aloneDivisor = pick([3, 4, 6]);
  const asked = pick(FRACTIONS);
  // The solved example does not give away the fraction of the question
  const solved = pick(FRACTIONS.filter((each) => each !== asked));
  return {
    example: /** @type {Division} */ ({
      divisor: [exampleDivisor, 1],
      terms: [
        [exampleDivisor * times(), m],
        [exampleDivisor * times(), n],
      ],
    }),
    exampleFraction: /** @type {Division} */ ({
      divisor: solved,
      terms: [
        [solved[0] * times(), c],
        [-solved[0] * times(), d],
      ],
    }),
    // As in the homework, the first term is negative: (−8x + 6y) ÷ 2
    positive: /** @type {Division} */ ({
      divisor: [positiveDivisor, 1],
      terms: [
        [-positiveDivisor * times(), p],
        [positiveDivisor * times(), q],
      ],
    }),
    negative: /** @type {Division} */ ({
      divisor: [-negativeDivisor, 1],
      terms: [
        // Sometimes 1 is left over, and «−a» is not written «−1a»
        [negativeDivisor * randomBetween(1, 3), r],
        [-negativeDivisor * times(), s],
      ],
    }),
    fraction: /** @type {Division} */ ({
      divisor: asked,
      terms: [
        [asked[0] * times(), t],
        [-asked[0] * times(), u],
      ],
    }),
    alone: /** @type {Division} */ ({
      divisor: [-aloneDivisor, 1],
      terms: [
        [-aloneDivisor * times(), v],
        [-aloneDivisor * times(), w],
      ],
    }),
    // Repaso: a product of exercise 1.8, written 5(2a − 3b)
    review: /** @type {Product} */ ({
      factor: [-times(), 1],
      terms: [
        [times(), y],
        [-times(), z],
      ],
    }),
  };
}

/**
 * The blanks of one division: those of its product (`{pdPosTimesOne}`…), plus
 * `{pdPosDivision}` «(−9x + 6y) ÷ 3» and `{pdPosAsProduct}` «(−9x + 6y) × ⅓».
 * @param {string} prefix - E.g. `'pdPos'`.
 * @param {Division} division
 */
function divisionValues(prefix, division) {
  const product = asProduct(division);
  const polynomial = `(${writeTerms(division.terms)})`;
  const divisor = writeFactor(division.divisor);
  const factor = writeFactor(product.factor);
  return {
    ...productValues(prefix, product, true),
    [`${prefix}Divisor`]: divisor,
    [`${prefix}Division`]: `${polynomial}\u00a0÷\u00a0${inParentheses(divisor)}`,
    [`${prefix}AsProduct`]: `${polynomial}\u00a0×\u00a0${inParentheses(factor)}`,
  };
}

/**
 * The blanks of the templates of exercise 1.9.
 * @param {ReturnType<typeof polynomialDivisionNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialDivisionValues(numbers) {
  const { review } = numbers;
  return {
    ...divisionValues('pdEx', numbers.example),
    ...divisionValues('pdHalf', numbers.exampleFraction),
    ...divisionValues('pdPos', numbers.positive),
    ...divisionValues('pdNeg', numbers.negative),
    ...divisionValues('pdFrac', numbers.fraction),
    ...divisionValues('pdAlone', numbers.alone),
    ...productValues('pdReview', review, false),
    pdReviewTitle: `${writeFactor(review.factor)}(${writeTerms(review.terms)})`,
  };
}

/**
 * One problem of exercise 1.9, typed one product at a time and then whole.
 * «Solo» and the review are only typed whole.
 * @param {import('./polynomial-sums.js').TypedText[]} texts - One for each step.
 * @param {ReturnType<typeof polynomialDivisionNumbers>} numbers
 * @param {'positive' | 'negative' | 'fraction' | 'alone' | 'review'} problem
 */
export function divisionSteps(texts, numbers, problem) {
  const values = polynomialDivisionValues(numbers);
  if (problem === 'review') {
    const { review } = numbers;
    return {
      ...typedSteps(
        texts,
        [productTerms(review)],
        review.terms.map(([, letter]) => letter),
        /** @type {string} */ (values.pdReviewTitle),
      ),
      isProduct: true,
    };
  }
  const division = numbers[problem];
  const prefix = {
    positive: 'pdPos',
    negative: 'pdNeg',
    fraction: 'pdFrac',
    alone: 'pdAlone',
  }[problem];
  return {
    ...typedSteps(
      texts,
      quotientTerms(division).map((term) => [term]),
      division.terms.map(([, letter]) => letter),
      /** @type {string} */ (values[`${prefix}Division`]),
    ),
    isProduct: true,
  };
}
