// The state of a lesson block on the path (ADR 0020, rule 5).

/** @typedef {import('./task-state.js').TaskState} TaskState */

/**
 * Gives the state of a lesson from the states of its classes.
 * @param {TaskState[]} classStates - The state of each class in the lesson.
 * @returns {'open' | 'done' | 'coming-soon'}
 */
export function lessonState(classStates) {
  if (classStates.every((state) => state === 'mastered')) return 'done';
  if (classStates.every((state) => state === 'pending')) return 'coming-soon';

  return 'open';
}
