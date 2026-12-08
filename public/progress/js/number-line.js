// The answer on a number line: where the point goes (ADR 0064).

/**
 * @typedef {object} NumberLine
 * @property {number} from - First number, e.g. -3.
 * @property {number} to - Last number, e.g. 3.
 * @property {number} step - Space between two marks, e.g. 0.5. It must be exact
 *   in binary (1, 0.5, 0.25), so the answer can be checked with `===`.
 */

/** Space of the drawing before the first number and after the last one. */
export const LINE_MARGIN = 0.5;

/**
 * Takes a value to the nearest mark of the line.
 * @param {number} value - Any number, e.g. 2.4.
 * @param {NumberLine} line
 * @returns {number} A mark of the line, e.g. 2.5.
 */
function snapToMark(value, { from, to, step }) {
  const mark = Math.round(value / step) * step;
  // "|| 0" turns the -0 of JavaScript into 0
  return Math.min(to, Math.max(from, mark)) || 0;
}

/**
 * Moves the point some steps, as the ◀ and ▶ buttons do.
 * @param {number} at - Where the point is.
 * @param {number} jumps - Steps to move: 1 to the right, -1 to the left.
 * @param {NumberLine} line
 * @returns {number} Where it ends, never outside the line.
 * @example
 * movePoint(0, -1, { from: -3, to: 3, step: 0.5 }); // -0.5
 */
export function movePoint(at, jumps, line) {
  return snapToMark(at + jumps * line.step, line);
}

/**
 * Finds the mark the child touched.
 * @param {number} ratio - Where the touch was across the drawing: 0 is its left
 *   edge and 1 its right edge.
 * @param {NumberLine} line
 * @returns {number} The nearest mark.
 * @example
 * markAt(0.5, { from: -3, to: 3, step: 0.5 }); // 0
 */
export function markAt(ratio, line) {
  const width = line.to - line.from + 2 * LINE_MARGIN;
  return snapToMark(line.from - LINE_MARGIN + ratio * width, line);
}
