// Subtracting as adding the opposite, in a sum of several numbers (ADR 0073).

/**
 * A sum and difference of numbers with sign. `operations` has one less than
 * the others: the operation before each number but the first.
 * @typedef {object} Sum
 * @property {string[]} signs - '+' or '-' of each number.
 * @property {string[]} operations - '+' or '-'.
 * @property {number[]} sizes - The numbers without sign.
 */

/**
 * @param {string} sign - '+' or '-'.
 * @returns {string} The other one.
 */
export const opposite = (sign) => (sign === '+' ? '-' : '+');

/**
 * @param {Sum} sum
 * @returns {string} E.g. "(+4) - (+6)".
 */
export function writeSum({ signs, operations, sizes }) {
  return sizes
    .map((size, i) => {
      const number = `(${signs[i]}${size})`;
      return i === 0 ? number : `${operations[i - 1]} ${number}`;
    })
    .join(' ');
}

/**
 * Each subtraction becomes an addition, and the number after it its opposite.
 * @param {Sum} sum
 * @returns {Sum} A new sum; the one received does not change.
 */
export function asAddition({ signs, operations, sizes }) {
  return {
    sizes,
    signs: signs.map((sign, i) =>
      operations[i - 1] === '-' ? opposite(sign) : sign,
    ),
    operations: operations.map(() => '+'),
  };
}

/**
 * @param {Sum} sum
 * @returns {string} Its numbers with their signs, e.g. "+4, -6".
 */
export function writeTerms({ signs, sizes }) {
  return sizes.map((size, i) => `${signs[i]}${size}`).join(', ');
}

/**
 * The numbers of an addition without parentheses.
 * @param {{ signs: string[], sizes: number[] }} terms
 * @returns {string} E.g. "-2 + 7 - 5".
 */
export function writeShort({ signs, sizes }) {
  return sizes
    .map((size, i) => {
      if (i > 0) return `${signs[i]} ${size}`;
      return signs[i] === '-' ? `-${size}` : `${size}`;
    })
    .join(' ');
}

/**
 * The sum and its addition, as two lines of the notebook. Only what changes is
 * marked: one color for the operation, another for the sign of the number.
 * @param {Sum} sum
 * @returns {string[]}
 */
export function markChanges(sum) {
  const draw = ({ signs, operations, sizes }) =>
    sizes
      .map((size, i) => {
        if (i === 0) return `(${signs[i]}${size})`;
        if (sum.operations[i - 1] === '+') return `+ (${signs[i]}${size})`;
        return `<mark>${operations[i - 1]}</mark> (<mark class="notebook__sign">${signs[i]}</mark>${size})`;
      })
      .join(' ');
  return [draw(sum), `= ${draw(asAddition(sum))}`];
}

/**
 * Finds the mistake in a sum that is not yet the right addition.
 * @param {Sum} sum - As given.
 * @param {string} chosen - As the child left it, written by `writeSum`.
 * @returns {'extra' | 'number' | 'operation' | 'both'} Something changed that
 *   should not; a subtraction without the sign of its number; a sign without
 *   its subtraction; or a subtraction not touched.
 */
export function flipMistake(sum, chosen) {
  // Numbers are in the even places, operations in the odd ones
  const parts = chosen.split(' ');
  const given = writeSum(sum).split(' ');
  const right = writeSum(asAddition(sum)).split(' ');
  const isExtra = parts.some(
    (part, i) => part !== given[i] && given[i] === right[i],
  );
  if (isExtra) return 'extra';
  for (let i = 1; i < parts.length; i += 2) {
    if (given[i] !== '-') continue;
    const hasOperation = parts[i] === right[i];
    const hasNumber = parts[i + 1] === right[i + 1];
    if (hasOperation && !hasNumber) return 'number';
    if (!hasOperation && hasNumber) return 'operation';
  }
  return 'both';
}
