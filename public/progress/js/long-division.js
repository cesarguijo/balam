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

/**
 * One piece of text of the drawing, in a grid of digits.
 * @typedef {object} Cell
 * @property {string} text - A digit, a sign, or the whole divisor.
 * @property {number} row - From 1.
 * @property {number} column - From 1.
 * @property {number} [piece] - Order in which it appears, from 0. Each step of
 *   the division has four: its digit of the quotient, its product, its
 *   remainder, and the digit that comes down (with the decimal point, when it
 *   is the first 0). The divisor and the dividend have none: they are always
 *   there.
 * @property {'dividend' | 'divisor' | 'quotient' | 'minus' | 'product' | 'remainder' | 'brought' | 'point'} kind
 *   A `point` is drawn on the digit before it, at its right edge.
 */

/**
 * Columns of the drawing: divisor | minus | dividend (ADR 0090). The digits
 * of the dividend start at column 3; column 2 holds the minus signs.
 */
const FIRST_DIGIT = 3;

/**
 * Places a long division on a grid, as the CNB writes it (ADR 0090): the
 * divisor on the left, the quotient on top. How many times it fits, multiply,
 * subtract, bring down. It stops at the remainder, before the decimal point,
 * unless `decimals` is true: then it writes the point, brings down 0s and
 * goes on until nothing is left (or a remainder comes back).
 * @param {number} dividend - Whole number, not negative, e.g. 17.
 * @param {number} divisor - Whole number, greater than 0, e.g. 5.
 * @param {object} [options]
 * @param {number} [options.shown] - How many pieces to draw (see `Cell`), to
 *   ask about the next one; all by default.
 * @param {boolean} [options.decimals] - True to go on after the point.
 * @returns {{ cells: Cell[], columns: number, quotient: string, remainder: number }}
 */
export function divisionCells(
  dividend,
  divisor,
  { shown = Infinity, decimals = false } = {},
) {
  const digits = String(dividend).split('');
  const { steps: allSteps, quotient: fullQuotient } = longDivision(
    dividend,
    divisor,
  );
  const wholePart = fullQuotient.split('.')[0];
  const wholeCount = wholePart.length;
  const steps = decimals ? allSteps : allSteps.slice(0, wholeCount);
  // Column where the number of each step ends. The whole steps end under the
  // digits of the dividend (the first one takes the digits it needs, each next
  // one brings down one more); each decimal step has a new column after them
  const lastColumn = FIRST_DIGIT + digits.length - 1;
  const ends = steps.map((_, i) => lastColumn - wholeCount + 1 + i);

  /** @type {Cell[]} */
  const cells = [{ text: String(divisor), row: 2, column: 1, kind: 'divisor' }];
  digits.forEach((digit, i) => {
    cells.push({
      text: digit,
      row: 2,
      column: FIRST_DIGIT + i,
      kind: 'dividend',
    });
  });

  // Each step has four pieces, in the order the child finds them
  const piece = (step, order) => step * 4 + order;
  // Each digit of the quotient goes above the last digit of its step
  steps.forEach(({ digit }, i) => {
    cells.push({
      text: String(digit),
      row: 1,
      column: ends[i],
      kind: 'quotient',
      piece: piece(i, 0),
    });
  });
  // A remainder came back: the digits repeat without end, written "…". It
  // comes with that remainder
  const last = steps.length - 1;
  const repeats = decimals && steps[last].remainder !== 0;
  if (repeats) {
    cells.push({
      text: '…',
      row: 1,
      column: ends[last] + 1,
      kind: 'quotient',
      piece: piece(last, 2),
    });
  }

  /** Writes a number digit by digit, its last digit on column `end`. */
  const write = (number, row, end, kind, order) =>
    number.split('').forEach((digit, i, all) => {
      const column = end - all.length + 1 + i;
      cells.push({ text: digit, row, column, kind, piece: order });
    });

  let row = 3;
  steps.forEach(({ product, remainder }, i) => {
    // When the divisor does not fit (3 ÷ 5), nothing is subtracted: the
    // notebook has no "-0" row
    if (product !== 0) {
      const productText = String(product);
      cells.push({
        text: '-',
        row,
        column: ends[i] - productText.length,
        kind: 'minus',
        piece: piece(i, 1),
      });
      write(productText, row, ends[i], 'product', piece(i, 1));
      row += 1;
    }
    write(String(remainder), row, ends[i], 'remainder', piece(i, 2));
    // The next digit comes down beside the remainder: a digit of the
    // dividend or, after the point, a 0
    if (i < steps.length - 1) {
      const isDecimal = i + 1 >= wholeCount;
      cells.push({
        text: isDecimal ? '0' : digits[ends[i + 1] - FIRST_DIGIT],
        row,
        column: ends[i + 1],
        kind: 'brought',
        piece: piece(i, 3),
      });
      // The point, in the quotient and in the dividend, comes with the first 0
      if (i + 1 === wholeCount) {
        for (const pointRow of [1, 2]) {
          cells.push({
            text: '.',
            row: pointRow,
            column: lastColumn,
            kind: 'point',
            piece: piece(i, 3),
          });
        }
      }
    }
    row += 1;
  });

  return {
    cells: cells.filter(({ piece }) => piece === undefined || piece < shown),
    columns: ends[last] + (repeats ? 1 : 0),
    quotient: decimals ? fullQuotient : wholePart,
    remainder: steps[steps.length - 1].remainder,
  };
}

/**
 * Says whether a division is a good example of bringing a digit down: two
 * digits, exact, the first digit fits at least once and leaves something over,
 * and the second digit of the quotient is not 0 (75 ÷ 3 = 25: 7 → 2, leaves 1,
 * bring down the 5).
 * @param {number} dividend - e.g. 75.
 * @param {number} divisor - e.g. 3.
 * @returns {boolean}
 */
export function isBringDown(dividend, divisor) {
  if (dividend < 10 || dividend > 99) return false;
  const first = Math.floor(dividend / 10);
  const quotient = dividend / divisor;
  return (
    first >= divisor &&
    first % divisor !== 0 &&
    Number.isInteger(quotient) &&
    quotient % 10 !== 0
  );
}
