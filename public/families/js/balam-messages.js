/**
 * @file Catalog of what Balam, the jaguar, says after an answer and at
 * the end of a task. The texts
 * are in `es.js`. To add one: write it there and add its key here.
 *
 * Balam talks to the student with "vos". It talks about looking again, never
 * about being smart or fast, and never claims what the app cannot know
 * (such as "you did not guess").
 */

/** @typedef {import('../../js/i18n/es.js').MessageKey} MessageKey */

/**
 * - `right`: right the first time.
 * - `wrong`: wrong the first time; the solution is on screen and the question
 *   comes back at the end, so it must not say "pick another".
 * - `reviewWrong`: wrong when it came back; another option can be picked.
 * - `reviewRight`: right after having been wrong.
 * - `exerciseDone`: the end of an exercise, when the task has more.
 * - `practiceDone`: the end of a practice that has no task after it (the
 *   exercise has another practice still to do).
 * - `taskDone`: the end of a task.
 * @typedef {'right' | 'wrong' | 'reviewWrong' | 'reviewRight' | 'exerciseDone' | 'practiceDone' | 'taskDone'} Moment
 */

/** @type {Record<Moment, MessageKey[]>} */
export const BALAM_MESSAGES = {
  right: [
    'balam.right-1',
    'balam.right-2',
    'balam.right-3',
    'balam.right-4',
    'balam.right-5',
    'balam.right-6',
    'balam.right-7',
    'balam.right-8',
    'balam.right-9',
    'balam.right-10',
    'balam.right-11',
    'balam.right-12',
    'balam.right-13',
    'balam.right-14',
    'balam.right-15',
  ],
  wrong: [
    'balam.wrong-1',
    'balam.wrong-2',
    'balam.wrong-3',
    'balam.wrong-4',
    'balam.wrong-5',
    'balam.wrong-6',
    'balam.wrong-7',
    'balam.wrong-8',
  ],
  reviewWrong: [
    'balam.review-wrong-1',
    'balam.review-wrong-2',
    'balam.review-wrong-3',
    'balam.review-wrong-4',
    'balam.review-wrong-5',
    'balam.review-wrong-6',
  ],
  reviewRight: [
    'balam.review-right-1',
    'balam.review-right-2',
    'balam.review-right-3',
    'balam.review-right-4',
    'balam.review-right-5',
    'balam.review-right-6',
    'balam.review-right-7',
    'balam.review-right-8',
  ],
  exerciseDone: [
    'balam.exercise-done-1',
    'balam.exercise-done-2',
    'balam.exercise-done-3',
    'balam.exercise-done-4',
    'balam.exercise-done-5',
    'balam.exercise-done-6',
    'balam.exercise-done-7',
  ],
  practiceDone: [
    'balam.practice-done-1',
    'balam.practice-done-2',
    'balam.practice-done-3',
    'balam.practice-done-4',
    'balam.practice-done-5',
  ],
  taskDone: [
    'balam.task-done-1',
    'balam.task-done-2',
    'balam.task-done-3',
    'balam.task-done-4',
    'balam.task-done-5',
    'balam.task-done-6',
    'balam.task-done-7',
    'balam.task-done-8',
  ],
};

/**
 * Says which group of messages an answer gets.
 * @param {boolean} isRight
 * @param {boolean} isReview - True on a question that came back.
 * @returns {Moment}
 */
export function momentOf(isRight, isReview) {
  if (isReview) return isRight ? 'reviewRight' : 'reviewWrong';
  return isRight ? 'right' : 'wrong';
}

/**
 * Gives the message of a turn. After the last one, it starts over.
 * @param {Moment} moment
 * @param {number} turn - From 0.
 * @returns {MessageKey} e.g. 'balam.right-1'.
 */
export function messageAt(moment, turn) {
  const keys = BALAM_MESSAGES[moment];
  return keys[turn % keys.length];
}
