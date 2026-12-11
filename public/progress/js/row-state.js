// Which state each row of the path shows, from the state of its class task.

/**
 * @typedef {import('./task-state.js').ClassTask} ClassTask
 * @typedef {import('./task-state.js').TaskState} TaskState
 */

/**
 * State of a row on the path, as the `path-row` component expects it.
 * @typedef {'mastered' | 'reviewed' | 'needs-fixing' | 'not-done' | 'not-reviewed' | 'pending' | 'current' | 'future' | 'to-do' | 'done'} RowState
 */

/**
 * Gives the state a path row shows for one class.
 * @param {object} row - The class to draw.
 * @param {ClassTask | null} row.task - The class task, or null when the class has no task yet.
 * @param {string | null} row.currentId - Class id of the oldest pending task, e.g. "g7-c002", or null when the child is up to date.
 * @param {boolean} [row.isPracticeOnly] - True for a class with only a practice
 *   on the phone: the teacher does not review it.
 * @returns {RowState} The row state, e.g. "future".
 */
export function rowState({ task, currentId, isPracticeOnly = false }) {
  /** @type {Record<TaskState,RowState>} */
  const rowStates = {
    notReviewed: 'not-reviewed',
    pending: 'pending',
    // Half reviewed in class: always the current task (it sits right after
    // the reviewed classes), so this is only a fallback
    inProgress: 'pending',
    reviewed: 'reviewed',
    needsFixing: 'needs-fixing',
    notDone: 'not-done',
    mastered: 'mastered',
  };
  if (!task) return 'future';
  if (task.classId === currentId) return 'current';
  if (isPracticeOnly) {
    return task.state === 'pending' || task.state === 'inProgress'
      ? 'to-do'
      : 'done';
  }
  return rowStates[task.state];
}
