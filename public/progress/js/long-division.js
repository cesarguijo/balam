// Long division step by step, as it is written in the notebook (ADR 0089).

/**
 * One step of a long division.
 * @typedef {object} Step
 * @property {number} partial - The number being divided in this step.
 * @property {number} digit - How many times the divisor fits in `partial`.
 * @property {number} product - `digit` × divisor.
 * @property {number} remainder - `partial` − `product`.
 */

/**
 * How many times it fits, multiply, subtract.
 * @param {number} partial
 * @param {number} divisor
 * @returns {Step}
 */
function divideOnce(partial, divisor) {
  const digit = Math.floor(partial / divisor);
  const product = digit * divisor;
  return { partial, digit, product, remainder: partial - product };
}

/**
 * @param {number} dividend - Whole number, not negative.
 * @param {number} divisor - Whole number, greater than 0.
 * @returns {{ steps: Step[], quotient: string, period: string }}
 *   `quotient` is written as in the book: "0.6", "0.333…". `period` is the
 *   digits that repeat, or '' if the division ends. The steps stop when a
 *   remainder comes back.
 */
export function longDivision(dividend, divisor) {
  const digits = String(dividend).split('').map(Number);
  const steps = [];
  let partial = 0;
  digits.forEach((nextDigit, i) => {
    // Bring down the next digit
    partial = partial * 10 + nextDigit;
    // At the start, take more digits until the divisor fits (17 ÷ 5: 1 → 17)
    const isLast = i === digits.length - 1;
    if (steps.length === 0 && partial < divisor && !isLast) return;
    const step = divideOnce(partial, divisor);
    steps.push(step);
    partial = step.remainder;
  });
  const wholePart = steps.map(({ digit }) => digit).join('');

  // After the point: while something is left, bring down a 0.
  // usedRemainders[i] is the remainder that gave decimal i.
  let decimals = '';
  const usedRemainders = [];
  while (partial !== 0 && !usedRemainders.includes(partial)) {
    usedRemainders.push(partial);
    const step = divideOnce(partial * 10, divisor);
    steps.push(step);
    decimals += step.digit;
    partial = step.remainder;
  }

  if (partial === 0) {
    const quotient = decimals === '' ? wholePart : `${wholePart}.${decimals}`;
    return { steps, quotient, period: '' };
  }

  // A remainder came back: from its first decimal on, the digits repeat
  const periodStart = usedRemainders.indexOf(partial);
  const period = decimals.slice(periodStart);
  const fixed = decimals.slice(0, periodStart);
  // As in the book: the period three times, then "…" (0.333…, 0.121212…)
  const quotient = `${wholePart}.${fixed}${period.repeat(3)}…`;
  return { steps, quotient, period };
}
