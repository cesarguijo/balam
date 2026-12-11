/**
 * @file The V of the operations (ADR 0096): two numbers that are operated are
 * joined with two lines that meet in a point, and the result goes under the
 * point. What is not operated is copied to the next row. This is the pure
 * part: it says which cell goes where; the drawing is in `illustration.js`.
 */

/**
 * @typedef {object} VeeJoin
 * @property {number} op - Position, in the row now, of the sign that is operated.
 * @property {string} result - What goes at the tip of the V.
 * @property {number} [wrap] - Pieces on each side of the numbers that go away
 *   with the result, such as the parentheses. 0 by default.
 * @property {boolean} [takesSign] - True if the sign before the first number
 *   also goes away: it belongs to that number, as the minus in 18 − 6 × (−7).
 *   Then `result` starts with its own sign ('+42'), written apart so the next
 *   step can operate with it: 18 + 42.
 */

/**
 * @typedef {object} VeeCell
 * @property {string} text - What is written; empty for the legs of a V.
 * @property {number} row - Row of the grid, from 1: cells and legs alternate.
 * @property {number} column - First column of the grid, from 1.
 * @property {number} span - Columns it covers.
 * @property {'plain' | 'result' | 'unknown' | 'vee'} kind
 * @property {{ width: number, left: number, right: number, tip: number }} [lines] -
 *   Only in a 'vee': the lines go from the center of each number (`left`,
 *   `right`) to the tip, which is the center of the result. All in `units`
 *   from the left edge of the cell; `width` is the width of the cell.
 */

/** Rounds to two decimals, so the lines do not carry 4.199999. */
const round = (number) => Math.round(number * 100) / 100;

/**
 * Lays out an operation and its steps as rows of a grid. Each piece of the
 * first row has its own column; a result covers the columns of the pieces it
 * replaces, so a V under it is wider.
 * @param {string[]} tokens - The pieces of the operation, e.g.
 *   `['3', '+', '4', '×', '5']`. A negative number goes in one piece: `(-3)`.
 * @param {VeeJoin[][]} steps - One list of joins for each step; the joins of a
 *   step happen at the same time, in the same row.
 * @param {object} [options]
 * @param {number} [options.shown] - How many steps to draw, from 0 (only the
 *   operation). All by default.
 * @param {boolean} [options.unknown] - True to write "?" where the last step
 *   draws its results, to ask for them.
 * @returns {{ cells: VeeCell[], columns: number, rows: number, units: number[] }}
 *   The grid. `units` is the width of each column, so the lines of a V can
 *   meet at the tip: a number is as wide as its digits, a sign one and a half,
 *   a parenthesis a bit less than one.
 * @example
 * veeCells(['3', '+', '4', '×', '5'], [[{ op: 3, result: '20' }]]);
 */
export function veeCells(
  tokens,
  steps,
  { shown = steps.length, unknown } = {},
) {
  /** @type {VeeCell[]} */
  const cells = [];
  const units = tokens.map((text) => {
    if (/^[([)\]]$/.test(text)) return 0.6;
    if (/^[-+×÷]$/.test(text)) return 1.5;
    // A negative number in parentheses is one piece, a bit shorter than it looks
    return text.startsWith('(') ? text.length - 1 : text.length;
  });
  // Where a piece starts and how wide it is, in units
  const startOf = (column) =>
    units.slice(0, column - 1).reduce((sum, unit) => sum + unit, 0);
  const widthOf = ({ column, span }) =>
    units
      .slice(column - 1, column - 1 + span)
      .reduce((sum, unit) => sum + unit, 0);
  /** @type {{ text: string, column: number, span: number, kind: VeeCell['kind'] }[]} */
  let row = tokens.map((text, index) => ({
    text,
    column: index + 1,
    span: 1,
    kind: 'plain',
  }));
  const put = (line, pieces) =>
    pieces.forEach((piece) => cells.push({ ...piece, row: line }));
  put(1, row);

  steps.slice(0, shown).forEach((joins, step) => {
    const isLast = step === shown - 1;
    const next = [];
    const legs = [];
    let from = 0;
    [...joins]
      .sort((a, b) => a.op - b.op)
      .forEach(({ op, result, wrap = 0, takesSign = false }) => {
        const first = op - 1 - wrap - (takesSign ? 1 : 0);
        const last = op + 1 + wrap;
        next.push(...row.slice(from, first));
        const [left, right] = [row[op - 1], row[op + 1]];
        const span = row[last].column + row[last].span - row[first].column;
        const column = row[first].column;
        const origin = startOf(column);
        const center = (piece) =>
          startOf(piece.column) + widthOf(piece) / 2 - origin;
        const width = widthOf({ column, span });
        const written = unknown && isLast ? '?' : result;
        const kind = unknown && isLast ? 'unknown' : 'result';
        // The new sign takes the place of the old one; the number, the rest
        const splits = takesSign && written !== '?';
        const results = splits
          ? [
              { text: written[0], column, span: row[first].span, kind },
              {
                text: written.slice(1),
                column: row[first + 1].column,
                span: span - row[first].span,
                kind,
              },
            ]
          : [{ text: written, column, span, kind }];
        legs.push({
          text: '',
          column,
          span,
          kind: 'vee',
          lines: {
            width: round(width),
            left: round(center(left)),
            right: round(center(right)),
            // The V ends over the number
            tip: round(center(results.at(-1))),
          },
        });
        next.push(...results);
        from = last + 1;
      });
    next.push(...row.slice(from));
    put(step * 2 + 2, legs);
    put(step * 2 + 3, next);
    row = next;
  });

  return { cells, columns: tokens.length, rows: shown * 2 + 1, units };
}
