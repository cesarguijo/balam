// Dividing by a fraction as multiplying by its reciprocal (ADR 0121).

/**
 * What goes after the first term: an operation and a fraction with its sign.
 * @typedef {object} Divisor
 * @property {string} operation - '÷' or '×'.
 * @property {string} sign - '+' or '-'.
 * @property {number} top
 * @property {number} bottom
 */

/**
 * @param {Divisor} divisor
 * @returns {string} E.g. "÷ + 2/3".
 */
export const writeDivisor = ({ operation, sign, top, bottom }) =>
  `${operation} ${sign} ${top}/${bottom}`;

/**
 * The operation changes and the fraction turns over. The sign stays.
 * @param {Divisor} divisor - A division.
 * @returns {Divisor} A new one; the one received does not change.
 */
export const asProduct = ({ sign, top, bottom }) => ({
  operation: '×',
  sign,
  top: bottom,
  bottom: top,
});

/**
 * Finds the mistake in a divisor that is not yet the right product.
 * @param {Divisor} given - The division as given.
 * @param {string} chosen - As the child left it, written by `writeDivisor`.
 * @returns {'sign' | 'operation' | 'fraction' | 'both'} The sign changed; the
 *   fraction turned over but the operation did not; the opposite; or neither.
 */
export function invertMistake(given, chosen) {
  const [operation, sign, fraction] = chosen.split(' ');
  if (sign !== given.sign) return 'sign';
  const isChanged = operation === '×';
  const isTurned = fraction === `${given.bottom}/${given.top}`;
  if (isTurned && !isChanged) return 'operation';
  if (isChanged && !isTurned) return 'fraction';
  return 'both';
}
