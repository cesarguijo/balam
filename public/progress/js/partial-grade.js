/**
 * Report-card grade of one partial, from cumulative progress (ADR 0032).
 * @param {{ finished: number, pathLength: number, partial: number }} input
 *   finished: classes finished since the start of the path.
 *   pathLength: classes left from earlier years plus the current year.
 *   partial: 1 to 4.
 * @returns {number} Whole number from 0 to 100.
 */
export function partialGrade({ finished, pathLength, partial }) {
  const expected = Math.round((pathLength * partial) / 4);
  const grade = Math.round((finished / expected) * 100);
  return Math.min(grade, 100);
}
