// Monomials and polynomials (8th grade, classes g8-c001 and g8-c002).

import { t } from '../../js/i18n/i18n.js';

/**
 * The letters of a monomial with their exponents: ab² is `{ a: 1, b: 2 }`,
 * and a number alone is `{}`.
 * @typedef {Record<string, number>} Monomial
 */

/**
 * The degree of a monomial: how many letters are multiplied.
 * @param {Monomial} letters
 * @returns {number}
 */
export function monomialDegree(letters) {
  return Object.values(letters).reduce((sum, exponent) => sum + exponent, 0);
}

/**
 * The degree of a polynomial: the highest degree of its terms.
 * @param {Monomial[]} terms
 * @returns {number}
 */
export function polynomialDegree(terms) {
  return Math.max(...terms.map(monomialDegree));
}

const NAMES = ['monomial', 'binomial', 'trinomial'];

/**
 * The name of a polynomial by its number of terms.
 * @param {number} count - 1 or more.
 * @returns {'monomial' | 'binomial' | 'trinomial' | 'polynomial'}
 */
export function termCountName(count) {
  return /** @type {any} */ (NAMES[count - 1] ?? 'polynomial');
}

/**
 * The numbers of classes g8-c001 and g8-c002. Never the ones of the book
 * (8x², 10m², the number 8).
 * @param {(min: number, max: number) => number} randomBetween
 * @returns {{ k: number, letter: string, b: number, c: number, e: number,
 *   p: number }}
 */
export function polynomialNumbers(randomBetween) {
  const big = [6, 7, 9];
  const k = big[randomBetween(0, 2)];
  return {
    k,
    // The letter of the solved example, so another one looks different
    letter: ['a', 'b', 'm', 'y'][randomBetween(0, 3)],
    b: randomBetween(4, 5),
    // Two equal numbers on one screen would be confusing
    c: big.filter((number) => number !== k)[randomBetween(0, 1)],
    e: randomBetween(3, 4),
    p: randomBetween(2, 3),
  };
}

const POWERS = { 2: '²', 3: '³', 4: '⁴' };

/**
 * The blanks of the templates of classes g8-c001 and g8-c002. Spaces inside an
 * expression are hard ones, so it never breaks in two lines.
 * @param {ReturnType<typeof polynomialNumbers>} numbers
 * @returns {Record<string, string | number>}
 */
export function polynomialValues({ k, letter, b, c, e, p }) {
  const join = (...parts) => parts.join('\u00a0');
  return {
    monoK: k,
    monoLetter: letter,
    // The same letter as many times as the exponent says
    monoProduct: Array(e).fill(`<i>${letter}</i>`).join('\u00a0×\u00a0'),
    monoB: b,
    monoC: c,
    monoE: e,
    monoP: p,
    pow: POWERS[e],
    powP: POWERS[p],
    terms1: join(`${k}<i>x</i>²`, '−', `${b}<i>x</i>`, '+', c),
    terms2: join(`${k}<i>ab</i>`, '−', c),
    terms3: join('<i>a</i>', '−', `${b}<i>b</i>`, '+', c),
    terms4: join(
      `<math><mfrac><mi class="letter">x</mi><mn>${b}</mn></mfrac></math>`,
      '−',
      `${c}<i>y</i>`,
    ),
    poly1: join(`${k}<i>x</i>${POWERS[e]}`, '+', `${b}<i>x</i>`, '−', c),
    poly2: join(`−<i>y</i>${POWERS[e]}`, '+', `${k}<i>y</i>`, '+', c),
    poly3: join(`${k}<i>ab</i>${POWERS[p]}`, '+', `${b}<i>a</i>`),
    poly4: join('<i>x</i>', '−', '<i>y</i>', '+', c),
    monomial: t(`polynomial.${termCountName(1)}`),
    binomial: t(`polynomial.${termCountName(2)}`),
    trinomial: t(`polynomial.${termCountName(3)}`),
    degreeMono: monomialDegree({ x: e }),
    degreeTwo: monomialDegree({ x: 1, y: 2 }),
    degreeNumber: monomialDegree({}),
    degreeAb: monomialDegree({ a: 1, b: 1 }),
    degree1: polynomialDegree([{ x: e }, { x: 1 }, {}]),
    degree3: polynomialDegree([{ a: 1, b: p }, { a: 1 }]),
    degree4: polynomialDegree([{ x: 1 }, { y: 1 }, {}]),
    // The mistake of adding the degrees of the terms
    monoSum1: e + 1,
    monoSum3: p + 2,
  };
}
