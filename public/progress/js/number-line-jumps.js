/**
 * @file Number line with jump arrows: the child draws two arrows (jumps) to
 * add two integers (ADR 0067). One arrow goes from 0 to the first number,
 * the second arrow goes from the end of the first to the final sum.
 * When both are on the number line, they should equal the answer.
 */

/**
 * Checks whether two jumps are on the number line and sum to the answer.
 * @param {number[]} jumps - Two numbers: the first jump and the second jump.
 * @param {number} answer - The expected sum.
 * @returns {'right' | 'missing' | 'wrong'}
 *   - 'right': both jumps on the line and they sum to the answer.
 *   - 'missing': only one jump on the line, or one is at 0.
 *   - 'wrong': both jumps on the line but they don't sum to the answer.
 */
export function checkJumps(jumps, answer) {
  if (!Array.isArray(jumps) || jumps.length !== 2) return 'missing';

  const [first, second] = jumps;
  if (first === 0 || second === 0) return 'missing';

  const sum = first + second;
  if (sum === answer) return 'right';
  return 'wrong';
}

/**
 * Returns the feedback message for a jump result.
 * @param {ReturnType<checkJumps>} result - The check result.
 * @returns {string} Translated key for the message.
 */
export function jumpMessage(result) {
  if (result === 'right') return 'practice.jumps-right';
  if (result === 'missing') return 'practice.jumps-missing';
  return 'practice.jumps-wrong';
}
