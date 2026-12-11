/**
 * @file Pure logic of a class, exercise by exercise (ADR 0054): practice on
 * the phone, then do it in the notebook. It decides what the family does in
 * the class, which exercises it has and which one is next. It does not know
 * Firebase or the screen.
 */

import { classPoints, reviewedCount } from '../../progress/js/review-state.js';
import { practiceParts } from '../../progress/js/practice.js';
import { findToFix } from '../../progress/js/task-state.js';

/**
 * @typedef {import('../../progress/js/task-state.js').TaskState} TaskState
 * @typedef {'learn' | 'review' | 'fix'} LearnKind
 */

/**
 * Says what the family does in a class: fix it, learn it (only the task to
 * do now) or review it (any other).
 * @param {TaskState | undefined} state - The state of the class task.
 * @param {boolean} canMark - True on the task to do now (`canMarkDone`).
 * @returns {LearnKind}
 */
export function learnKind(state, canMark) {
  // A class to fix can be marked only when it still has work left
  if (canMark) return 'learn';
  return state === 'needsFixing' ? 'fix' : 'review';
}

/**
 * One exercise to walk through.
 * @template {{ number: number, items?: string[] }} T
 * @typedef {object} Step
 * @property {T} exercise
 * @property {number[]} items - Positions of the items to show; empty for all.
 * @property {string} id - What is saved on the phone when it is done.
 * @property {boolean} fix - True when it is a correction.
 */

/**
 * Gives the exercises of a class, in book order. To fix, only the wrong
 * ones. Learning a class that the teacher half reviewed and found mistakes
 * in: the corrections first, then what is not reviewed yet.
 * @template {{ number: number, items?: string[] }} T
 * @param {{ id: string, exercises?: T[] }} lessonClass - The class from the lesson file.
 * @param {LearnKind} kind
 * @param {string[]} wrongExercises - From the progress, e.g. ["g7-c001-e1-b"].
 * @param {string[]} [reviewed] - From `reviewedExercises`.
 * @returns {Step<T>[]}
 */
export function learnSteps(lessonClass, kind, wrongExercises, reviewed = []) {
  const exercises = lessonClass.exercises ?? [];
  const idOf = (exercise) => exerciseId(lessonClass.id, exercise.number);
  const whole = (exercise) => ({
    exercise,
    items: [],
    id: idOf(exercise),
    fix: false,
  });
  if (kind === 'review') return exercises.map(whole);

  const toFix = findToFix(
    { id: lessonClass.id, exercises },
    wrongExercises,
  ).map(({ exercise, items }) => ({
    exercise,
    items,
    id: `${idOf(exercise)}-fix`,
    fix: true,
  }));
  if (toFix.length === 0) return exercises.map(whole);
  if (kind === 'fix') return toFix;

  const wrong = new Set(toFix.map((step) => step.exercise));
  const rest = exercises.filter(
    (exercise) => !wrong.has(exercise) && !reviewed.includes(idOf(exercise)),
  );
  return [...toFix, ...rest.map(whole)];
}

/**
 * Names an exercise, to save it on the phone.
 * @param {string} classId - e.g. 'g7-c005'.
 * @param {number} number - The exercise number, e.g. 9.
 * @returns {string} e.g. 'g7-c005-e9'.
 */
export function exerciseId(classId, number) {
  return `${classId}-e${number}`;
}

/**
 * Names one practice of an exercise that has several, to save it on the
 * phone.
 * @param {string} classId - e.g. 'g7-c022'.
 * @param {number} number - The exercise number, e.g. 8.
 * @param {number} part - The practice, from 1.
 * @returns {string} e.g. 'g7-c022-e8-p2'.
 */
export function partId(classId, number, part) {
  return `${exerciseId(classId, number)}-p${part}`;
}

/**
 * Names what is saved when a practice is over. With several practices, each
 * one has its own name, the last too: the name of the exercise alone belongs
 * to an exercise with one practice (a record from before it had parts must
 * not count for them).
 * @param {string} classId - e.g. 'g7-c022'.
 * @param {number} number - The exercise number, e.g. 8.
 * @param {number} part - The practice, from 1.
 * @param {number} parts - How many practices the exercise has.
 * @returns {string} e.g. 'g7-c022-e8-p2', or 'g7-c005-e9' with one practice.
 */
export function practiceId(classId, number, part, parts) {
  return parts === 1
    ? exerciseId(classId, number)
    : partId(classId, number, part);
}

/**
 * Says whether the child finished every practice of an exercise.
 * @param {string} classId - e.g. 'g7-c022'.
 * @param {number} number - The exercise number, e.g. 8.
 * @param {number} parts - How many practices it has, e.g. 3.
 * @param {string[]} practiced - What the child already practiced.
 * @returns {boolean}
 */
export function isPracticed(classId, number, parts, practiced) {
  for (let part = 1; part <= parts; part++) {
    if (!practiced.includes(practiceId(classId, number, part, parts))) {
      return false;
    }
  }
  return true;
}

/**
 * Says which practice of an exercise comes now: the first one not saved. When
 * all are saved, the first one, to practice again.
 * @param {string} classId - e.g. 'g7-c022'.
 * @param {number} number - The exercise number, e.g. 8.
 * @param {number} parts - How many practices it has, e.g. 3.
 * @param {string[]} practiced - What the child already practiced.
 * @returns {number} From 1.
 */
export function nextPart(classId, number, parts, practiced) {
  for (let part = 1; part <= parts; part++) {
    if (!practiced.includes(practiceId(classId, number, part, parts))) {
      return part;
    }
  }
  return 1;
}

/**
 * Gives the exercises of a class that the teacher already reviewed, every
 * item of them. The family does not have to do them again.
 * @param {import('../../progress/js/review-state.js').ReviewClass[]} classes - The grade's classes, in order.
 * @param {import('../../progress/js/review-state.js').ReviewClass} lessonClass - One of them.
 * @param {string | null} reviewedUpTo - The teacher's marker, e.g. 'g7-c002-e2-b'.
 * @returns {string[]} Ids, e.g. ['g7-c002-e2'].
 */
export function reviewedExercises(classes, lessonClass, reviewedUpTo) {
  const points = classes.flatMap(classPoints);
  const reviewed = new Set(
    points.slice(0, reviewedCount(points, reviewedUpTo)),
  );
  return (lessonClass.exercises ?? [])
    .filter((exercise) =>
      classPoints({ id: lessonClass.id, exercises: [exercise] }).every((id) =>
        reviewed.has(id),
      ),
    )
    .map((exercise) => exerciseId(lessonClass.id, exercise.number));
}

/**
 * Counts the exercises of a class done in the notebook: what the ring shows.
 * @param {{ id: string }[]} steps - From `learnSteps`.
 * @param {string[]} done - Ids of the exercises done, e.g. ['g7-c005-e9'].
 * @returns {number}
 */
export function countDone(steps, done) {
  return steps.filter((step) => done.includes(step.id)).length;
}

/**
 * Gives the position of the exercise to show: the one the route asks for;
 * when learning, the first one not done (or the last one, when all are, so
 * the task can be marked again); otherwise, the first one.
 * @param {object} input
 * @param {LearnKind} input.kind
 * @param {{ id: string, exercise: { number: number } }[]} input.steps - From `learnSteps`.
 * @param {string[]} input.done - Ids of the exercises done.
 * @param {number} [input.wanted] - Exercise number in the route, e.g. 9.
 * @returns {number} From 0.
 */
export function currentStep({ kind, steps, done, wanted }) {
  const asked = steps.findIndex(({ exercise }) => exercise.number === wanted);
  if (asked !== -1) return asked;
  if (kind !== 'learn') return 0;
  const next = steps.findIndex((step) => !done.includes(step.id));
  return next === -1 ? steps.length - 1 : next;
}

/**
 * Counts the pieces of a class's ring on the path: one per practice of each
 * exercise (an exercise with a single practice has one piece).
 * @param {{ practiceTemplate?: any }[]} exercises - From the lesson file.
 * @returns {number}
 */
export function ringPieces(exercises) {
  return exercises.reduce((sum, exercise) => sum + practiceParts(exercise), 0);
}

/**
 * Counts the pieces of the exercises the teacher asked to fix.
 * @param {{ practiceTemplate?: any }[]} exercises - The ones to fix.
 * @returns {number}
 */
export function wrongPieces(exercises) {
  return ringPieces(exercises);
}

/**
 * Counts the pieces with color in the ring of the class to do now. Each
 * practice finished colors its piece. The last practice of an exercise has
 * the notebook after it, so its piece is colored when the exercise is done.
 * @param {object} input
 * @param {string} input.classId - e.g. 'g7-c022'.
 * @param {{ number: number, practiceTemplate?: any }[]} input.exercises
 * @param {string[]} input.doneIds - Exercises done or reviewed, e.g. ['g7-c022-e8'].
 * @param {string[]} input.practiced - What the child practiced (`partId`, `exerciseId`).
 * @returns {number}
 */
export function learnedPieces({ classId, exercises, doneIds, practiced }) {
  return exercises.reduce((sum, exercise) => {
    const parts = practiceParts(exercise);
    if (doneIds.includes(exerciseId(classId, exercise.number))) {
      return sum + parts;
    }
    let finished = 0;
    for (let part = 1; part < parts; part++) {
      if (practiced.includes(partId(classId, exercise.number, part))) {
        finished += 1;
      }
    }
    return sum + finished;
  }, 0);
}

/**
 * Counts the exercises with color in a class's ring on the path.
 * @param {object} input
 * @param {import('../../progress/js/row-state.js').RowState} input.state
 * @param {number} input.total - Exercises of the class, e.g. 3.
 * @param {number} input.learned - Exercises done in the notebook.
 * @param {number} input.wrong - Exercises the teacher asked to fix.
 * @returns {number} From 0 to `total`.
 */
export function ringCount({ state, total, learned, wrong }) {
  if (state === 'current') return learned;
  if (state === 'needs-fixing') return total - wrong;
  return ['pending', 'future', 'not-done'].includes(state) ? 0 : total;
}

/** @typedef {'practice' | 'task' | 'fix' | 'review' | 'locked' | 'not-done'} BubbleKind */

/**
 * Says what the bubble of a class on the path offers.
 * @param {object} input
 * @param {import('../../progress/js/row-state.js').RowState} input.state
 * @param {number} input.wrong - Exercises the teacher asked to fix.
 * @param {boolean} input.allPracticed - True when no question is left.
 * @returns {BubbleKind}
 */
export function bubbleKind({ state, wrong, allPracticed }) {
  if (state === 'future') return 'locked';
  if (state === 'not-done') return 'not-done';
  if (wrong > 0) return 'fix';
  if (state === 'current') return allPracticed ? 'task' : 'practice';
  return 'review';
}

/**
 * Gives the state a class shows on the path. A pending class comes after the
 * one to do now, so it stays locked until that one is done (ADR 0058).
 * @param {import('../../progress/js/row-state.js').RowState} state
 * @returns {import('../../progress/js/row-state.js').RowState}
 */
export function pathState(state) {
  return state === 'pending' || state === 'to-do' ? 'future' : state;
}

/**
 * Counts the mistakes of an exercise (ADR 0063): a first try that is wrong
 * adds one; a whole practice without mistakes takes one away.
 * @param {number} count - Mistakes so far.
 * @param {boolean} isRight - False for a mistake.
 * @returns {number} Never below zero.
 */
export function updateMistakes(count, isRight) {
  return isRight ? Math.max(count - 1, 0) : count + 1;
}

/**
 * Orders a review: the most missed exercise first, ties in book order.
 * @param {{ id: string, exercise: { number: number } }[]} steps - From `learnSteps`.
 * @param {Record<string, number>} mistakes - Count of each exercise id.
 * @returns {number[]} Exercise numbers, e.g. [8, 9, 5].
 */
export function reviewOrder(steps, mistakes) {
  return [...steps]
    .sort((a, b) => (mistakes[b.id] ?? 0) - (mistakes[a.id] ?? 0))
    .map(({ exercise }) => exercise.number);
}

/**
 * Puts the steps in the order the route carries, so it does not change in the
 * middle of a review. Steps the order does not name go at the end.
 * @template {{ exercise: { number: number } }} T
 * @param {T[]} steps
 * @param {number[]} order - From `reviewOrder`.
 * @returns {T[]}
 */
export function inReviewOrder(steps, order) {
  const place = ({ exercise }) => {
    const index = order.indexOf(exercise.number);
    return index === -1 ? order.length : index;
  };
  return [...steps].sort((a, b) => place(a) - place(b));
}
