// The state of each class task and which task the family sees (ADR 0019, ADR 0020).

/**
 * State of a class task (ADR 0019 and ADR 0020).
 * @typedef {'pending' | 'notReviewed' | 'reviewed' | 'needsFixing' | 'mastered'} TaskState
 */

/**
 * Something that happens to a task. Each event is an arrow in the diagram of ADR 0020:
 * - familyMarkedDone: the family taps "<Child> did this task".
 * - teacherApproved: the teacher reviewed it and it is right.
 * - teacherAskedFix: the teacher reviewed it and it is wrong.
 * - quizPassed: the student got it right in the weekly quiz.
 * @typedef {'familyMarkedDone' | 'teacherApproved' | 'teacherAskedFix' | 'quizPassed'} TaskEvent
 */

/**
 * Gives the state of a task after something happens to it.
 * @param {TaskState} state - The state now, e.g. "pending".
 * @param {TaskEvent} event - What happened, e.g. "familyMarkedDone".
 * @returns {TaskState} The new state, e.g. "notReviewed".
 */
export function nextState(state, event) {
  if (
    (state === 'pending' || state === 'needsFixing') &&
    event === 'familyMarkedDone'
  )
    return 'notReviewed';
  if (state === 'notReviewed' && event === 'teacherApproved') return 'reviewed';
  if (state === 'notReviewed' && event === 'teacherAskedFix')
    return 'needsFixing';
  if (state === 'reviewed' && event === 'quizPassed') return 'mastered';
  return state;
}


/**
 * One class of a student and the state of its task.
 * @typedef {object} ClassTask
 * @property {string} classId - e.g. "g7-c001".
 * @property {TaskState} state - e.g. "pending".
 */

/**
 * Gives the task the family should do now: the first class that is pending
 * or needs fixing. Both need the family to act.
 * @param {ClassTask[]} classes - The student's classes, in class order.
 * @returns {ClassTask | null} The oldest pending task, or null when the child is up to date.
 */
export function oldestPendingTask(classes) {
  return (
    classes.find(
      (value) => value.state === 'pending' || value.state === 'needsFixing',
    ) ?? null
  );
}
