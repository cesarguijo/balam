// The degree of a monomial solved in steps: write the letters that multiply,
// then how many they are (8th grade, class g8-c002, ADR 0175).

import { monomialDegree } from './polynomials.js';

/** @typedef {import('./polynomials.js').Monomial} Monomial */

/**
 * Step 1: whether each letter was written as many times as its exponent.
 * @param {string[]} keys - The letters typed, in any order.
 * @param {Monomial} letters
 * @returns {'right' | 'letter' | 'count'}
 */
export function checkFactors(keys, letters) {
  if (keys.some((key) => !(key in letters))) return 'letter';
  const isRight = Object.entries(letters).every(
    ([letter, times]) => keys.filter((key) => key === letter).length === times,
  );
  return isRight ? 'right' : 'count';
}

/**
 * Step 2: the degree typed.
 * @param {number[]} keys - The digits typed.
 * @param {Monomial} letters
 * @param {number} coefficient
 * @returns {'right' | 'coefficient' | 'exponent' | 'count'}
 */
export function checkDegree(keys, letters, coefficient) {
  const typed = Number(keys.join(''));
  if (typed === monomialDegree(letters)) return 'right';
  if (typed === coefficient) return 'coefficient';
  // Only the biggest small number: the letters without one were not counted
  return typed === Math.max(0, ...Object.values(letters))
    ? 'exponent'
    : 'count';
}

/**
 * @param {string[]} keys
 * @returns {string} HTML that never breaks in two lines.
 */
export function writeProduct(keys) {
  return keys.map((key) => `<i>${key}</i>`).join('\u00a0×\u00a0');
}

const POWERS = { 1: '', 2: '²', 3: '³', 4: '⁴' };

/**
 * The monomials of exercise 2.
 * @param {{ k: number, b: number, c: number, e: number, p: number }} numbers
 */
export function degreeProblems({ k, b, c, e, p }) {
  return {
    power: { coefficient: k, letters: { x: e } },
    two: { coefficient: b, letters: { x: 1, y: p } },
    number: { coefficient: c, letters: {} },
    pair: { coefficient: b, letters: { a: p, b: 1 } },
  };
}

const NUMBER_KEYS = [[7, 8, 9, '⌫'], [4, 5, 6], [1, 2, 3], [0]];

/**
 * A degree problem, ready for <guided-steps>.
 * @param {{ step: 'factors' | 'degree', question: string, label: string,
 *   solution: string, ifMistake: Record<string, string> }[]} texts
 * @param {Parameters<typeof degreeProblems>[0]} numbers
 * @param {keyof ReturnType<typeof degreeProblems>} problem
 */
export function degreeSteps(texts, numbers, problem) {
  const monomial = degreeProblems(numbers)[problem];
  const { coefficient, letters } = monomial;
  const used = Object.keys(letters);
  // Always two letter keys, so one alone does not give the answer away
  const keys = used.includes('a') ? ['a', 'b'] : ['x', 'y'];
  const written = Object.entries(letters)
    .map(([letter, times]) => `<i>${letter}</i>${POWERS[times]}`)
    .join('');
  return {
    monomial,
    names: Object.fromEntries(keys.map((key) => [key, `<i>${key}</i>`])),
    illustration: {
      name: 'term-boxes',
      title: `${coefficient}${written}`,
      boxes: [],
    },
    isWhole: false,
    isCards: true,
    steps: texts.map((text) => ({
      ...text,
      input: 'tiles',
      isTyped: true,
      ...(text.step === 'factors'
        ? { keys: [[...keys, '⌫']], isProduct: true }
        : { keys: NUMBER_KEYS }),
    })),
  };
}
