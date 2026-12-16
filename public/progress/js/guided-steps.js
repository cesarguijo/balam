// Guided steps with help that fades, per pupil and per exercise (ADR 0151).

/**
 * How a pupil finished one step, to know how much help they needed.
 * @param {object} step
 * @param {number} step.attempts - Answers sent, counting the right one.
 * @param {boolean} step.shown - Whether the solved step was shown.
 * @returns {'alone' | 'fixed' | 'shown'} How the step ended.
 */
export function stepResult(step) {
  if (step.shown) return 'shown';
  if (step.attempts > 1) return 'fixed';
  return 'alone';
}

/**
 * Whether a problem counts as solved with no help: fixing one's own slip
 * after the feedback is part of the skill, so 'fixed' counts too.
 * @param {string[]} results - What stepResult gave for each step.
 * @returns {boolean} True when no step needed the solution.
 */
export function solvedAlone(results) {
  return results.every((result) => result === 'alone' || result === 'fixed');
}

/**
 * The level of guidance for the next problem: 1 shows every question,
 * 2 only the step labels, 3 only the problem.
 * @param {number} level - The level of the problem just finished.
 * @param {string[]} results - What stepResult gave for each step.
 * @returns {number} The level for the next problem.
 */
export function nextLevel(level, results) {
  if (solvedAlone(results)) return Math.min(level + 1, 3);
  if (results.includes('shown')) return Math.max(level - 1, 1);
  return level;
}

/**
 * Whether the pupil reached the goal of the exercise: the last two problems
 * solved alone at level 3.
 * @param {{level: number, results: string[]}[]} tries - Every problem tried,
 *   oldest first.
 * @returns {boolean} True when the goal is reached.
 */
export function goalReached(tries) {
  if (tries.length < 2) return false;
  return tries
    .slice(-2)
    .every((attempt) => attempt.level === 3 && solvedAlone(attempt.results));
}

/**
 * Whether the pupil can see the solved step. It is earned by trying: after
 * the first mistake they correct it with the feedback; the second mistake, or
 * «No sé», opens the solution.
 * @param {number} mistakes - Wrong answers on this step.
 * @param {boolean} gaveUp - Whether the pupil tapped «No sé».
 * @returns {boolean} True when the solved step can be opened.
 */
export function solutionOpen(mistakes, gaveUp) {
  return gaveUp || mistakes >= 2;
}

/**
 * The level of guidance for the next problem, from the saved tries.
 * @param {{level: number, results: string[]}[]} tries - Every problem tried,
 *   oldest first.
 * @returns {number} 1 for a new pupil, else what the last problem earned.
 */
export function currentLevel(tries) {
  if (tries.length === 0) return 1;
  const last = tries.at(-1);
  return nextLevel(last.level, last.results);
}

/**
 * Puts a number on a place of the figure, like writing it over a brace in the
 * notebook. A number goes in one place only: if it was on another place, it
 * moves. With no number, the place is emptied. Letters work the same, e.g.
 * the name of a point on the board.
 * @template {number | string} T
 * @param {Record<string, T | null>} labels - The number on each place,
 *   or null if it has none.
 * @param {string} place - The place tapped.
 * @param {T | null} number - The number chosen, or null if none.
 * @returns {Record<string, T | null>} New labels; the ones given stay.
 */
export function placeLabel(labels, place, number) {
  const placed = { ...labels };
  for (const key of Object.keys(placed)) {
    if (number !== null && placed[key] === number) placed[key] = null;
  }
  placed[place] = number;
  return placed;
}

/** Pixels a finger may move and still count as a tap: fingers shake. */
const TAP_MOVE = 8;

/**
 * Whether a finger on a number is dragging it or only tapping it.
 * @param {number} dx - Pixels moved across since it touched.
 * @param {number} dy - Pixels moved down since it touched.
 * @returns {boolean} True when it moved farther than a tap.
 */
export function isDrag(dx, dy) {
  return Math.hypot(dx, dy) > TAP_MOVE;
}

/**
 * The numbers still to put on the figure: a number placed moves there, so it
 * leaves the row below.
 * Letters work the same.
 * @template {number | string} T
 * @param {T[]} numbers - Every number of the problem, in order.
 * @param {Record<string, T | null>} labels - The number on each place.
 * @returns {T[]} The ones on no place, in the same order.
 */
export function numbersLeft(numbers, labels) {
  const placed = Object.values(labels);
  return numbers.filter((number) => !placed.includes(number));
}

/**
 * Writes a number on a place and leaves it wherever else it is, for a length
 * that two segments share. With no number, the place is emptied.
 * @param {Record<string, number | null>} labels - The number on each place.
 * @param {string} place - The place tapped.
 * @param {number | null} number - The number chosen, or null if none.
 * @returns {Record<string, number | null>} New labels; the ones given stay.
 */
export function writeLabel(labels, place, number) {
  return { ...labels, [place]: number };
}

/**
 * The pieces still in the row of a number that has several, one for each
 * segment that measures it.
 * @param {number} number - The length.
 * @param {number} times - How many pieces there are.
 * @param {Record<string, number | null>} labels - The number on each place.
 * @returns {number[]} One for each piece on no place.
 */
export function piecesLeft(number, times, labels) {
  const placed = Object.values(labels).filter((one) => one === number).length;
  return Array(Math.max(times - placed, 0)).fill(number);
}

/**
 * The steps on the screen at a level: level 3 asks only for the answer, the
 * last step (ADR 0151). An answer in more than one step, such as «which
 * point and why», marks its steps with `isAnswer` (ADR 0154).
 * @template Step
 * @param {Step[]} steps - Every step of the problem.
 * @param {number} level - 1, 2 or 3.
 * @returns {Step[]} The steps to show.
 */
export function stepsForLevel(steps, level) {
  if (level !== 3) return steps;
  const answer = steps.filter((step) => step?.isAnswer);
  return answer.length ? answer : steps.slice(-1);
}
