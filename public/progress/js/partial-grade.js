/**
 * The two halves of a partial's grade (ADR 0032, ADR 0045).
 * @typedef {object} GradeParts
 * @property {number} homework - 0 to 50: classes reviewed with nothing wrong.
 * @property {number} mastery - 0 to 50: classes mastered in a weekly quiz.
 * @property {number} total - homework + mastery, 0 to 100.
 */

/**
 * Report-card grade of one partial, from cumulative progress. Each half is
 * finished ÷ expected × 50, never above 50, rounded; the total is their sum,
 * so the breakdown always adds up.
 * @param {{ homework: number, mastery: number, pathLength: number, partial: number }} input
 *   homework: clean reviewed classes since the start of the path.
 *   mastery: mastered classes since the start of the path.
 *   pathLength: classes left from earlier years plus the current year.
 *   partial: 1 to 4.
 * @returns {GradeParts}
 * @example partialGrade({ homework: 27, mastery: 18, pathLength: 120, partial: 1 }) // { homework: 45, mastery: 30, total: 75 }
 */
export function partialGrade({ homework, mastery, pathLength, partial }) {
  const expected = Math.round((pathLength * partial) / 4);
  /** @param {number} finished @returns {number} 0 to 50. */
  const half = (finished) =>
    Math.round(Math.min(Math.max(finished, 0) / expected, 1) * 50);
  const parts = { homework: half(homework), mastery: half(mastery) };
  return { ...parts, total: parts.homework + parts.mastery };
}
