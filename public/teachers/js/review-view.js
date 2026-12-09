/**
 * @file What the student review screen shows and what a tap does (ADR 0028).
 * The screen keeps two reviews: the saved one, which decides which
 * exercises are on screen (so rows do not jump while the teacher taps), and
 * the draft the taps change until "Guardar". Pure, tested in Node.
 */

import {
  classOfPoint,
  classPoints,
  markFixed,
  markWrong,
  reviewedCount,
  reviewUpTo,
} from '../../progress/js/review-state.js';

/** Item letters in book order: position 0 is a), 1 is b)… */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * @typedef {import('../../progress/js/review-state.js').Review} Review
 * @typedef {import('../../progress/js/review-state.js').ReviewClass} ReviewClass
 */

/**
 * What a point names: its class, and its exercise and item if it has them.
 * @typedef {object} PointParts
 * @property {string} classId - E.g. `'g7-c003'`.
 * @property {number | null} exercise - Exercise number, e.g. `5`; `null` for a whole class.
 * @property {number | null} item - Item position from 0 (a is 0); `null` for a whole exercise.
 */

/**
 * Splits a point id into its parts.
 * @param {string} pointId - E.g. `'g7-c003-e5-b'`, `'g7-c003-e6'` or `'g7-c003'`.
 * @returns {PointParts}
 */
export function parsePoint(pointId) {
  const [, , exercisePart, itemPart] = pointId.split('-');
  return {
    classId: classOfPoint(pointId),
    exercise: exercisePart ? Number(exercisePart.slice(1)) : null,
    item: itemPart ? LETTERS.indexOf(itemPart) : null,
  };
}

/**
 * State of one point in a review.
 * @typedef {'unreviewed' | 'right' | 'wrong'} PointState
 */

/**
 * Gives the state of one point: wrong if it is in the list, right if it is
 * up to the marker, unreviewed after it.
 * @param {Review} review
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId
 * @returns {PointState}
 */
export function pointState(review, points, pointId) {
  if (review.wrongExercises.includes(pointId)) return 'wrong';
  const reviewed = reviewedCount(points, review.reviewedUpTo);
  return reviewedCount(points, pointId) <= reviewed ? 'right' : 'unreviewed';
}

/**
 * Takes a point and everything after it back to "not reviewed": the marker
 * goes to the point before it, and the wrong points from it on are dropped.
 * @param {Review} review - The draft now.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId
 * @returns {Review}
 */
function unreviewFrom(review, points, pointId) {
  const index = points.indexOf(pointId);
  const kept = new Set(points.slice(0, index));
  return {
    ...review,
    reviewedUpTo: index > 0 ? points[index - 1] : null,
    wrongExercises: review.wrongExercises.filter((id) => kept.has(id)),
  };
}

/**
 * What a tap on a "next" point does, in a cycle of three:
 * - unreviewed: "the student did up to here" (everything before is right);
 * - right: it becomes wrong;
 * - wrong: back to not reviewed, with everything after it (to undo a tap).
 * @param {Review} review - The draft now.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId - The tapped point.
 * @returns {Review} The new draft.
 */
export function tapPoint(review, points, pointId) {
  const state = pointState(review, points, pointId);
  if (state === 'unreviewed') return reviewUpTo(review, points, pointId);
  if (state === 'right') return markWrong(review, points, pointId);
  return unreviewFrom(review, points, pointId);
}

/**
 * What a tap on a point to fix does: "Marcar corregido" takes it out of the
 * wrong ones; a second tap puts it back. It was reviewed before, so it never
 * goes back to not reviewed.
 * @param {Review} review - The draft now.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId - The tapped point.
 * @returns {Review} The new draft.
 */
export function toggleFix(review, points, pointId) {
  return pointState(review, points, pointId) === 'wrong'
    ? markFixed(review, pointId)
    : markWrong(review, points, pointId);
}

/**
 * Counts the points whose state changed from the saved review to the draft,
 * for "Guardar (5)". A class marked as not done, or no longer so, is one
 * change; the points of a class not done do not count (ADR 0078).
 * @param {Review} saved
 * @param {Review} draft
 * @param {string[]} points - Every point of the grade, in book order.
 * @returns {number}
 */
export function countChanges(saved, draft, points) {
  const before = saved.notDone ?? [];
  const after = draft.notDone ?? [];
  const changedPoints = points.filter(
    (id) =>
      !after.includes(classOfPoint(id)) &&
      pointState(saved, points, id) !== pointState(draft, points, id),
  );
  const changedClasses = [
    ...before.filter((id) => !after.includes(id)),
    ...after.filter((id) => !before.includes(id)),
  ];
  return changedPoints.length + changedClasses.length;
}

/**
 * The points of one class to show, grouped later by exercise.
 * @typedef {object} ClassPart
 * @property {ReviewClass} lessonClass
 * @property {string[]} points - Its points to show, in book order.
 */

/**
 * Gives what "Siguiente" shows: the rest of the class the student is on,
 * from the first point not reviewed, and the whole class after it. Classes
 * not done are skipped: they have their own section (ADR 0078).
 * @param {ReviewClass[]} classes - The grade's classes, in order.
 * @param {Review} saved - The saved review (not the draft, so rows do not jump).
 * @returns {ClassPart[]} Empty when every class the app has is reviewed.
 */
export function nextClasses(classes, saved) {
  const allPoints = classes.flatMap(classPoints);
  const reviewed = new Set(
    allPoints.slice(0, reviewedCount(allPoints, saved.reviewedUpTo)),
  );
  return classes
    .filter(({ id }) => !saved.notDone?.includes(id))
    .map((lessonClass) => ({
      lessonClass,
      points: classPoints(lessonClass).filter((id) => !reviewed.has(id)),
    }))
    .filter((part) => part.points.length > 0)
    .slice(0, 2);
}

/**
 * Gives the classes not done and their points up to the saved marker, for
 * "No hecha". When the student brings one, those points can be marked wrong;
 * the ones after the marker come back to "Siguiente".
 * @param {ReviewClass[]} classes - The grade's classes, in order.
 * @param {Review} saved - The saved review.
 * @returns {ClassPart[]}
 */
export function classesNotDone(classes, saved) {
  const allPoints = classes.flatMap(classPoints);
  return classes
    .filter(({ id }) => saved.notDone?.includes(id))
    .map((lessonClass) => ({
      lessonClass,
      points: classPoints(lessonClass).filter(
        (id) => pointState(saved, allPoints, id) !== 'unreviewed',
      ),
    }));
}

/**
 * Gives the classes with something to fix and their wrong points, in book
 * order, for "Requiere corrección".
 * @param {ReviewClass[]} classes - The grade's classes, in order.
 * @param {string[]} wrongIds - The saved `wrongExercises`.
 * @returns {ClassPart[]}
 */
export function classesToFix(classes, wrongIds) {
  return classes
    .map((lessonClass) => ({
      lessonClass,
      points: classPoints(lessonClass).filter((id) => wrongIds.includes(id)),
    }))
    .filter((part) => part.points.length > 0);
}

/**
 * Groups the points of one class by exercise, keeping the book order.
 * @param {string[]} points - Points of one class.
 * @returns {{ exercise: number | null, points: string[] }[]} `exercise` is `null` for a class with no exercises.
 */
export function byExercise(points) {
  /** @type {{ exercise: number | null, points: string[] }[]} */
  const groups = [];
  for (const id of points) {
    const { exercise } = parsePoint(id);
    const last = groups.at(-1);
    if (last && last.exercise === exercise) last.points.push(id);
    else groups.push({ exercise, points: [id] });
  }
  return groups;
}
