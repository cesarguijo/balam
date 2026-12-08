// Placing the ruler, the line, the marks and the numbers of a number line on squared paper (ADR 0065).

/**
 * A line drawn along the ruler, measured in squares of the paper.
 * @typedef {object} RulerLine
 * @property {number} from - Where the finger started.
 * @property {number} to - Where the finger is.
 */

/** The paper on screen, in squares. The ruler's edge goes on row `ruler`. */
export const PAPER = { columns: 16, rows: 8, ruler: 4 };

/** How tall the ruler is, in squares. */
export const RULER_HEIGHT = 2;

/** Row where the ruler starts: near the top and between two grid lines. */
export const RULER_START = 0.4;

/**
 * Shortest line that works, in squares: 6 numbers (-3 to 3) of 2 squares each.
 * The rest of the paper lets the finger start away from the edge of the
 * phone, where Android goes back.
 */
export const SHORTEST_LINE = 12;

/**
 * Says whether a question is answered on the paper.
 * @param {import('./practice.js').PracticeQuestion} question
 * @returns {boolean}
 */
export function isOnPaper({ input }) {
  return ['place-ruler', 'draw-line', 'place-marks', 'place-numbers'].includes(
    input ?? '',
  );
}

/**
 * Says whether a practice depends on the child's notebook.
 * @param {import('./practice.js').PracticeItem[]} practice
 * @returns {boolean}
 */
export function needsNotebook(practice) {
  return practice.some(({ question }) => isOnPaper(question));
}

/**
 * Fits the drawing questions of a practice to the child's notebook: with
 * plain paper, the texts of `plainPaper` replace the usual ones.
 * Returns a new practice; the one it receives does not change.
 * @param {import('./practice.js').PracticeItem[]} practice
 * @param {boolean} hasSquares - True if the notebook has squares.
 * @returns {import('./practice.js').PracticeItem[]}
 */
export function fitNotebook(practice, hasSquares) {
  return practice.map((item) => {
    const { question } = item;
    if (!isOnPaper(question)) return item;
    const texts = hasSquares ? {} : question.plainPaper;
    return { ...item, question: { ...question, ...texts, hasSquares } };
  });
}

/** Squares between two marks: 1 cm of the ruler. */
export const MARK_SPACE = 2;

/** Marks of the line: one per number from -3 to 3. */
const MARK_COUNT = 7;

/** The first mark, already on the paper: the child follows from it. */
export const FIRST_MARK = 2;

/** The numbers, in the order they are placed: each one counts from the zero. */
export const NUMBERS = [0, 1, 2, 3, -1, -2, -3];

/** Keeps a number between two others. */
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Moves the ruler up or down with the finger, inside the paper.
 * @param {number} row - Where the ruler was when the finger went down.
 * @param {number} start - Where the finger went down, from 0 (top) to 1 (bottom).
 * @param {number} end - Where the finger is now, from 0 to 1.
 * @returns {number} The row of its edge, e.g. 3.2.
 * @example
 * moveRuler(1, 0.25, 0.5); // 3, a quarter of 8 rows lower
 */
export function moveRuler(row, start, end) {
  const moved = row + (end - start) * PAPER.rows;
  return clamp(moved, 0, PAPER.rows - RULER_HEIGHT);
}

/**
 * Says whether the ruler's edge is on the marked line, up to half a square off.
 * @param {number} row - The row of its edge.
 * @returns {boolean}
 */
export function isAligned(row) {
  return Math.abs(row - PAPER.ruler) <= 0.5;
}

/**
 * Takes a place of the finger to the nearest square, inside the paper.
 * @param {number} x - Across the paper: 0 is its left edge and 1 its right.
 */
function nearestSquare(x) {
  return clamp(Math.round(x * PAPER.columns), 0, PAPER.columns);
}

/**
 * Turns the path of a finger into a line along the ruler. How high the finger
 * is does not matter: the line always follows the ruler's edge.
 * @param {number} start - Where the finger went down, from 0 (left) to 1 (right).
 * @param {number} end - Where the finger is now, from 0 to 1.
 * @returns {RulerLine}
 * @example
 * rulerLine(0, 1); // { from: 0, to: 16 }
 */
export function rulerLine(start, end) {
  return { from: nearestSquare(start), to: nearestSquare(end) };
}

/**
 * Says whether the numbers will fit on a line, drawn in either direction.
 * @param {RulerLine} line
 * @returns {boolean}
 */
export function isLongEnough({ from, to }) {
  return Math.abs(to - from) >= SHORTEST_LINE;
}

/**
 * Finds where a mark goes: the nearest square, after the first mark.
 * @param {number} x - Where the finger is, from 0 (left) to 1 (right).
 * @returns {number} Squares from the left of the paper.
 */
export function markPlace(x) {
  return clamp(nearestSquare(x), FIRST_MARK, PAPER.columns - 1);
}

/**
 * Checks the marks, put in any order.
 * @param {number[]} marks - Where they are, in squares, without repeats.
 * @returns {'right' | 'uneven' | 'missing'} `uneven` if two neighbors are not
 *   one space apart; `missing` if they are fine so far.
 * @example
 * checkMarks([2, 4, 6]); // 'missing'
 * checkMarks([2, 4, 7]); // 'uneven'
 */
export function checkMarks(marks) {
  const inOrder = [...marks].sort((a, b) => a - b);
  const isEven = inOrder.every(
    (mark, index) => mark === FIRST_MARK + index * MARK_SPACE,
  );
  if (!isEven) return 'uneven';
  return inOrder.length === MARK_COUNT ? 'right' : 'missing';
}

/**
 * Says where a number goes on the paper, with the zero in the middle.
 * @param {number} number - From -3 to 3.
 * @returns {number} Squares from the left of the paper.
 * @example
 * placeOfNumber(-3); // 2, the first mark
 */
export function placeOfNumber(number) {
  return PAPER.columns / 2 + number * MARK_SPACE;
}

/**
 * Finds the mark nearest to the finger.
 * @param {number} x - Where the finger is, from 0 (left) to 1 (right).
 * @returns {number} The number that goes on that mark, from -3 to 3.
 */
export function numberAt(x) {
  const number = Math.round((x - 0.5) * (PAPER.columns / MARK_SPACE));
  // "|| 0" turns the -0 of JavaScript into 0
  return clamp(number, -3, 3) || 0;
}

/**
 * Checks where the child put a number.
 * @param {number} number - The number to place, e.g. -2.
 * @param {number} chosen - The number that goes on the mark chosen, e.g. 2.
 * @returns {'right' | 'zero' | 'positive' | 'negative' | 'count'} What is wrong:
 *   the zero, the side of a positive or of a negative, or only the count.
 * @example
 * checkNumber(-2, 2); // 'negative': it goes on the other side
 * checkNumber(-2, -3); // 'count': the side is right
 */
export function checkNumber(number, chosen) {
  if (number === chosen) return 'right';
  if (number === 0) return 'zero';
  if (Math.sign(number) === Math.sign(chosen)) return 'count';
  return number > 0 ? 'positive' : 'negative';
}

/**
 * Says what to show a child who does not know what to do: the path of a finger
 * on the paper, in squares.
 * @param {import('./practice.js').PracticeQuestion['input']} input
 * @param {number} row - The row of the ruler's edge now.
 * @param {number[]} marks - The marks put so far, in squares.
 * @returns {{ from: [number, number], to: [number, number] } | null} Each end is
 *   `[across, down]`. `null` when only checking is left.
 */
export function demoPath(input, row, marks) {
  const below = PAPER.ruler + 1;
  if (input === 'place-ruler') {
    const middle = PAPER.columns / 2;
    return { from: [middle, row + 1], to: [middle, below] };
  }
  if (input === 'place-marks') {
    if (checkMarks(marks) !== 'missing') return null;
    const last = Math.max(...marks);
    return { from: [last, below], to: [last + MARK_SPACE, below] };
  }
  // The line. With the numbers too: stopping on a mark would give the answer
  return { from: [2, PAPER.ruler], to: [PAPER.columns - 2, PAPER.ruler] };
}
