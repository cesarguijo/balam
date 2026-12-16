/**
 * Checks for the guided steps of the midpoint (class 72): M is the midpoint
 * of AC, so AM = MC. Segments go by their role, as in segment-steps.js:
 * - `known`: AM, the half we know.
 * - `unknown`: MC, the other half.
 * - `whole`: AC, what the problem asks for.
 */

/**
 * The data on the figure: the known length goes on both halves.
 * @param {Labels} labels - The number on each segment, or null if it has none.
 * @param {{ known: number }} numbers - The length given.
 * @returns {'right' | 'whole-misplaced' | 'one-half'} How the step went.
 * @typedef {Record<'known' | 'unknown' | 'whole', number | null>} Labels
 */
export function checkHalves(labels, numbers) {
  // We do not know AC yet: no number goes on it
  if (labels.whole !== null) return 'whole-misplaced';
  const isOnBoth =
    labels.known === numbers.known && labels.unknown === numbers.known;
  return isOnBoth ? 'right' : 'one-half';
}

/**
 * What to mark on each brace after checking. An empty brace gets no mark.
 * @param {Labels} labels - As in `checkHalves`.
 * @param {{ known: number }} numbers - The length given.
 * @returns {Record<string, 'right' | 'wrong' | null>} The mark of each place.
 */
export function halvesMarks(labels, numbers) {
  const marks = {};
  for (const [place, number] of Object.entries(labels)) {
    const isRight = place !== 'whole' && number === numbers.known;
    if (number === null) marks[place] = null;
    else marks[place] = isRight ? 'right' : 'wrong';
  }
  return marks;
}

/**
 * The lengths written in the relation: AC = □ + □, one box for each half.
 * @param {{ known: number, unknown: number }} values - What each box has.
 * @param {{ known: number }} numbers - The length given.
 * @returns {'right' | 'whole-as-part' | 'not-equal'} How the step went.
 */
export function checkSubstitution(values, numbers) {
  const { known } = numbers;
  if (values.known === known && values.unknown === known) return 'right';
  const hasWhole = Object.values(values).includes(2 * known);
  return hasWhole ? 'whole-as-part' : 'not-equal';
}

/**
 * The result: how long is AC?
 * @param {number} answer - The number in the box.
 * @param {{ known: number }} numbers - The length given.
 * @returns {'right' | 'half' | 'added-two' | 'wrong'} How the step went.
 */
export function checkTotal(answer, { known }) {
  if (answer === 2 * known) return 'right';
  if (answer === known) return 'half';
  // Adding the 2 of «two halves» instead of doubling
  return answer === known + 2 ? 'added-two' : 'wrong';
}

/**
 * The box of the result: what to mark after checking.
 * @param {number} answer - As in `checkTotal`.
 * @param {{ known: number }} numbers - The length given.
 * @returns {{ result: 'wrong' | null }} The mark of the box.
 */
export function totalMarks(answer, numbers) {
  const isRight = checkTotal(answer, numbers) === 'right';
  return { result: isRight ? null : 'wrong' };
}

/**
 * What to mark on each box after checking: only a wrong number (ADR 0130).
 * @param {{ known: number, unknown: number }} values - As in `checkSubstitution`.
 * @param {{ known: number }} numbers - The length given.
 * @returns {Record<string, 'wrong' | null>} The mark of each box.
 */
export function substitutionMarks(values, numbers) {
  const marks = {};
  for (const [box, number] of Object.entries(values)) {
    marks[box] = number === numbers.known ? null : 'wrong';
  }
  return marks;
}
