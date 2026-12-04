// The state of a lesson block on the path (ADR 0020, rule 5).

/** @typedef {import('./task-state.js').TaskState} TaskState */

/**
 * Gives the state of a lesson from the states of its classes.
 * @param {TaskState[]} classStates - The state of each class task in the
 *   lesson. Classes with no task yet are left out (ADR 0024), so a lesson
 *   that has not started gives an empty list.
 * @returns {'open' | 'done' | 'coming-soon'}
 */
export function lessonState(classStates) {
  if (classStates.length === 0) return 'coming-soon';
  if (classStates.every((state) => state === 'mastered')) return 'done';

  return 'open';
}
