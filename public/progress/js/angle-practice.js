// Class 76, exercise 3 (ADR 0166): the kind of an angle, then its reason.
// Pure functions: the numbers of each angle and the check of each answer.

import { classifyAngle } from './angles.js';

/**
 * The numbers of the two kinds that change: an acute angle (5° to 85°) and an
 * obtuse one (95° to 175°). Right (90°) and straight (180°) are always the
 * same, so they are never left out of a practice.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ acute: number, obtuse: number }}
 * @example
 * angleNumbers((from) => from); // { acute: 5, obtuse: 95 }
 */
export function angleNumbers(randomBetween) {
  return {
    acute: 5 * randomBetween(1, 17),
    obtuse: 5 * randomBetween(19, 35),
  };
}

/**
 * The measure of an angle of a kind: right and straight are fixed, acute and
 * obtuse are the generated numbers.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} kind
 * @param {{ acute: number, obtuse: number }} numbers - From `angleNumbers`.
 * @returns {number} Degrees.
 * @example
 * measureOf('right', { acute: 35, obtuse: 125 }); // 90
 */
export function measureOf(kind, numbers) {
  if (kind === 'right') return 90;
  if (kind === 'straight') return 180;
  return numbers[kind];
}

/** The kinds in order, from the smallest angle to the straight line. */
export const ANGLE_KINDS = ['acute', 'right', 'obtuse', 'straight'];

/**
 * The three reasons offered for a kind: the right one and its neighbours, so
 * the pupil reads the definitions that are closest to it.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} kind
 * @returns {string[]} Three kinds, in order.
 * @example
 * reasonChoices('obtuse'); // ['right', 'obtuse', 'straight']
 */
export function reasonChoices(kind) {
  const place = ANGLE_KINDS.indexOf(kind);
  // Start one before the kind, but never so late that three do not fit
  const first = Math.min(Math.max(place - 1, 0), ANGLE_KINDS.length - 3);
  return ANGLE_KINDS.slice(first, first + 3);
}

/**
 * Checks a choice of kind or of reason: right, or the kind chosen, which is
 * the key of its mistake text.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} chosen
 * @param {number} degrees The measure of the angle.
 * @returns {'right' | 'acute' | 'right' | 'obtuse' | 'straight'}
 * @example
 * checkAngleChoice('acute', 125); // 'acute'
 */
export function checkAngleChoice(chosen, degrees) {
  return chosen === classifyAngle(degrees) ? 'right' : chosen;
}

/**
 * The measure written in a hint. 90° and 180° are said as exact, because
 * «obtuso es más de 90°» only makes sense next to a 90° that is not more.
 * @param {number} degrees
 * @returns {string}
 * @example
 * measureWords(90); // 'exactamente 90°'
 */
export function measureWords(degrees) {
  return degrees === 90 || degrees === 180
    ? `exactamente ${degrees}°`
    : `${degrees}°`;
}
