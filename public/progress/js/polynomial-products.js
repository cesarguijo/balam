// A polynomial times a number (8th grade, class g8-c005, exercise 1.8).

import { checkOneLetter } from './like-terms-steps.js';
import { combineLikeTerms, typedSteps, writeTerms } from './polynomial-sums.js';

/** @typedef {import('./polynomial-sums.js').Term} Term */

/**
 * A number times a polynomial. The factor is `[top, bottom]`, so −5 is
 * `[-5, 1]` and −⅓ is `[-1, 3]`.
 * @typedef {{ factor: [number, number], terms: Term[] }} Product
 */

const LETTERS = [
  ['a', 'b'],
  ['x', 'y'],
  ['m', 'n'],
];

/**
 * The problems of one try, each with its own letters and numbers. None of them
 * is one of the homework.
 * @param {(min: number, max: number) => number} randomBetween
 */
export function polynomialProductNumbers(randomBetween) {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const number = () => randomBetween(2, 6);
  const letters = () => pick(LETTERS);

  const [p, q] = letters();
  const [r, s] = letters();
  const [t, u] = letters();
  const [v, w] = letters();
  const [y, z] = letters();
  const [m, n] = letters();
  const bottom = pick([2, 3, 5]);
  // The solved example does not give away the fraction of the question
  const solved = pick([2, 3, 5].filter((each) => each !== bottom));
  const [c, d] = letters();
  // a − c is 2 or more, so the review never ends in 1a
  const a = randomBetween(5, 9);
  return {
    example: {
      factor: /** @type {[number, number]} */ ([pick([2, 3]), 1]),
      terms: /** @type {Term[]} */ ([
        [number(), m],
        [number(), n],
      ]),
    },
    exampleFraction: /** @type {Product} */ ({
      factor: [-1, solved],
      terms: [
        [solved * randomBetween(2, 4), c],
        [-solved * randomBetween(2, 3), d],
      ],
    }),
    positive: /** @type {Product} */ ({
      factor: [pick([3, 5, 6, 8]), 1],
      terms: [
        [number(), p],
        [number(), q],
      ],
    }),
    negative: /** @type {Product} */ ({
      factor: [-pick([2, 3, 5, 6]), 1],
      terms: [
        [number(), r],
        [-number(), s],
      ],
    }),
    fraction: /** @type {Product} */ ({
      factor: [-1, bottom],
      terms: [
        [bottom * number(), t],
        // Sometimes 1 is left over, and «b» is not written «1b»
        [-bottom * randomBetween(1, 4), u],
      ],
    }),
    alone: /** @type {Product} */ ({
      factor: [-number(), 1],
      terms: [
        [number(), v],
        [number(), w],
      ],
    }),
    review: {
      first: /** @type {Term[]} */ ([
        [a, y],
        [number(), z],
      ]),
      second: /** @type {Term[]} */ ([
        [randomBetween(2, a - 2), y],
        [-number(), z],
      ]),
    },
  };
}

/**
 * Multiplies the number by every term.
 * @param {Product} product
 * @returns {Term[]}
 */
export function productTerms({ factor: [top, bottom], terms }) {
  return terms.map(([n, letter]) => [(n * top) / bottom, letter]);
}

/**
 * The review is a subtraction: the second parenthesis changes its signs.
 * @param {{ first: Term[], second: Term[] }} review
 * @returns {Term[]}
 */
export function reviewTerms({ first, second }) {
  return combineLikeTerms([
    ...first,
    ...second.map(([n, l]) => /** @type {Term} */ ([-n, l])),
  ]);
}

/**
 * A typed product. A right answer with «1b» is not finished: it is written «b».
 * @param {(string | number)[]} keys - The keys typed.
 * @param {Term[]} terms
 * @returns {string} 'right', 'one', or the mistake as in `checkWritten`.
 */
export function checkProduct(keys, terms) {
  const result = checkOneLetter(keys, terms);
  const writesOne = /(^|[+−])1[a-z]/.test(keys.join(''));
  return result === 'right' && writesOne ? 'one' : result;
}

/** «−⅓» as the book writes it; a whole number stays as it is. */
export const writeFactor = ([top, bottom]) => {
  if (bottom === 1) return `${top < 0 ? '−' : ''}${Math.abs(top)}`;
  return `${top < 0 ? '−' : ''}<math><mfrac><mn>${Math.abs(top)}</mn><mn>${bottom}</mn></mfrac></math>`;
};

/** A negative number goes in parentheses after ×. */
export const inParentheses = (text) => (text.startsWith('−') ? `(${text})` : text);

/**
 * The blanks of one problem: `{ppPosFactor}`, `{ppPosOne}`, `{ppPosTimesOne}`…
 * @param {string} prefix - E.g. `'ppPos'`.
 * @param {Product} product
 * @param {boolean} isBehind - As in the book: the number behind the
 *   parenthesis is written after, `(2a − 3) × (−3)`.
 */
export function productValues(prefix, product, isBehind) {
  const factor = writeFactor(product.factor);
  const [one, two] = product.terms.map((term) => writeTerms([term]));
  const [first, second] = productTerms(product).map((term) =>
    writeTerms([term]),
  );
  const times = (term) => {
    const pair = [inParentheses(factor), inParentheses(term)];
    return (isBehind ? pair.reverse() : pair).join('\u00a0×\u00a0');
  };
  const top = Math.abs(product.factor[0]);
  return {
    [`${prefix}Factor`]: factor,
    [`${prefix}Top`]: top,
    [`${prefix}Bottom`]: product.factor[1],
    [`${prefix}Polynomial`]: `(${writeTerms(product.terms)})`,
    [`${prefix}One`]: one,
    [`${prefix}Two`]: two,
    [`${prefix}TimesOne`]: times(one),
    [`${prefix}TimesTwo`]: times(two),
    [`${prefix}First`]: first,
    [`${prefix}Second`]: second,
    [`${prefix}Right`]: writeTerms(productTerms(product)),
    // The numbers without sign, to say what is multiplied and divided
    [`${prefix}OneSize`]: Math.abs(product.terms[0][0]),
    [`${prefix}TwoSize`]: Math.abs(product.terms[1][0]),
    [`${prefix}OneUp`]: Math.abs(product.terms[0][0]) * top,
    [`${prefix}TwoUp`]: Math.abs(product.terms[1][0]) * top,
    [`${prefix}FirstSize`]: Math.abs(productTerms(product)[0][0]),
    [`${prefix}SecondSize`]: Math.abs(productTerms(product)[1][0]),
  };
}

/** Whether a 1.8 problem writes its number behind the parenthesis. */
const isBehind = (name, product) => product.factor[1] > 1 || name === 'Alone';

/**
 * The blanks of the templates of class g8-c005.
 * @param {ReturnType<typeof polynomialProductNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialProductValues(numbers) {
  const { example, exampleFraction, positive, negative } = numbers;
  const { fraction, alone, review } = numbers;
  const [first, second] = [review.first, review.second].map(writeTerms);
  const problems = {
    Ex: example,
    Half: exampleFraction,
    Pos: positive,
    Neg: negative,
    Frac: fraction,
    Alone: alone,
  };
  const values = {};
  for (const [name, product] of Object.entries(problems)) {
    const behind = isBehind(name, product);
    Object.assign(values, productValues(`pp${name}`, product, behind));
  }
  return {
    ...values,
    ppReview: `(${first})\u00a0−\u00a0(${second})`,
    ppReviewRight: writeTerms(reviewTerms(review)),
  };
}

/**
 * One problem of exercise 1.8, typed one product at a time and then whole. The
 * review is only typed whole.
 * @param {import('./polynomial-sums.js').TypedText[]} texts - One for each step.
 * @param {ReturnType<typeof polynomialProductNumbers>} numbers
 * @param {'positive' | 'negative' | 'fraction' | 'alone' | 'review'} problem
 */
export function productSteps(texts, numbers, problem) {
  if (problem === 'review') {
    const terms = reviewTerms(numbers.review);
    return {
      ...typedSteps(
        texts,
        [terms],
        terms.map(([, letter]) => letter),
        polynomialProductValues(numbers).ppReview,
      ),
      isProduct: true,
    };
  }
  const product = numbers[problem];
  const factor = writeFactor(product.factor);
  const polynomial = `(${writeTerms(product.terms)})`;
  // As in the book: 5(2a + 3), but (2a − 3) × (−3)
  const title = ['positive', 'negative'].includes(problem)
    ? `${factor}${polynomial}`
    : `${polynomial}\u00a0×\u00a0${inParentheses(factor)}`;
  return {
    ...typedSteps(
      texts,
      productTerms(product).map((term) => [term]),
      product.terms.map(([, letter]) => letter),
      title,
    ),
    isProduct: true,
  };
}
