/**
 * @file Teacher review (ADR 0028): the teacher's progress is a marker, the
 * last point reviewed, plus the list of wrong points. Students work in book
 * order, so everything up to the marker is reviewed. These pure functions
 * give the review points, move the marker and sort whom to call. The state
 * of each class is calculated in `task-state.js`, shared with the families.
 */

import { pathPositionOf } from './year-end.js';

/** Item letters in book order: position 0 is a), 1 is b)… */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * A class as the review needs it: its id and, if the lesson file has them,
 * its exercises.
 * @typedef {object} ReviewClass
 * @property {string} id - e.g. "g7-c003".
 * @property {{ number: number, items?: string[] }[]} [exercises] - In book order.
 */

/**
 * What the teacher saves per student (ADR 0028).
 * @typedef {object} Review
 * @property {string | null} reviewedUpTo - Last point reviewed, e.g. "g7-c005-e3-b"; `null` if none.
 * @property {string[]} wrongExercises - Wrong points, e.g. ["g7-c003-e1-b"].
 * @property {string[]} [notDone] - Classes not done (ADR 0078), e.g. ["g7-c002"]; missing if none.
 */

/**
 * @typedef {import('./task-state.js').ClassTask} ClassTask
 */

/**
 * Gives the review points of one class, in book order: one per item
 * ("g7-c003-e1-b"), one per exercise without items ("g7-c003-e2"), or the
 * class itself ("g7-c003") when its exercises are not loaded yet.
 * @param {ReviewClass} lessonClass - The class.
 * @returns {string[]} Its points.
 */
export function classPoints(lessonClass) {
  const exercises = lessonClass.exercises ?? [];
  if (exercises.length === 0) return [lessonClass.id];
  return exercises.flatMap((exercise) => {
    const id = `${lessonClass.id}-e${exercise.number}`;
    const items = exercise.items ?? [];
    if (items.length === 0) return [id];
    return items.map((_text, index) => `${id}-${LETTERS[index]}`);
  });
}

/**
 * Gives the class a point belongs to: its first two parts.
 * @param {string} pointId - e.g. "g7-c003-e1-b".
 * @returns {string} e.g. "g7-c003".
 */
export function classOfPoint(pointId) {
  return pointId.split('-').slice(0, 2).join('-');
}

/**
 * Gives how many points are reviewed: the marker's position plus one.
 * - A marker on a class id means the whole class, even if its exercises
 *   were loaded later.
 * - A marker in a class after the given ones (the app does not have that
 *   lesson yet) means every given point is reviewed.
 * - A marker in a grade before the given classes means none is reviewed.
 * @param {string[]} points - The points of the classes, in book order.
 * @param {string | null} marker - The `reviewedUpTo` of the student.
 * @returns {number} How many points from the start are reviewed; 0 if none.
 * @throws {TypeError} If the marker points inside the given classes to a
 *   point that does not exist (an id changed, which ADR 0028 forbids).
 */
export function reviewedCount(points, marker) {
  if (marker === null) return 0;
  const index = points.indexOf(marker);
  if (index !== -1) return index + 1;
  const last = points.findLastIndex((id) => classOfPoint(id) === marker);
  if (last !== -1) return last + 1;
  // A class with no points here: before the list, after it, or in a gap of a
  // grade that is not complete (ADR 0173). Count the points of earlier classes.
  // Class ids compare as text, grade first: 'g7-c110' < 'g8-c012'
  const markerClass = classOfPoint(marker);
  if (!points.some((id) => classOfPoint(id) === markerClass)) {
    return points.filter((id) => classOfPoint(id) < markerClass).length;
  }
  throw new TypeError(`The marker ${marker} is not a point of the grade`);
}

/**
 * Counts the classes reviewed with nothing wrong, the homework half of the
 * grade (ADR 0045). A class is reviewed when the marker passed all its
 * points; it is wrong while one of its points is in `wrongExercises`.
 * Classes are counted by their position in the whole path (ADR 0173), so
 * 8.º starts after the 115 classes of 7.º, and classes not loaded yet count too.
 * @param {object} input
 * @param {ReviewClass[]} input.classes - The loaded classes, to know a class's last point.
 * @param {string | null} input.reviewedUpTo - The teacher's marker, e.g. "g7-c005-e3-b".
 * @param {string[]} input.wrongExercises - Wrong points, e.g. ["g7-c002-e1-b"].
 * @param {string[]} [input.notDone] - Classes not done: they do not count either (ADR 0078).
 * @returns {number} e.g. 4 when classes 1 to 5 are reviewed and class 2 has a wrong item.
 * @example cleanReviewedClasses({ classes: [], reviewedUpTo: 'g7-c010', wrongExercises: [] }) // 10
 */
export function cleanReviewedClasses({
  classes,
  reviewedUpTo,
  wrongExercises,
  notDone = [],
}) {
  if (reviewedUpTo === null) return 0;
  const classId = classOfPoint(reviewedUpTo);
  const loaded = classes.find((lessonClass) => lessonClass.id === classId);
  // The marker's own class counts only when the marker is on its last point
  const isWhole =
    reviewedUpTo === classId ||
    loaded === undefined ||
    classPoints(loaded).at(-1) === reviewedUpTo;
  const reviewed = pathPositionOf(reviewedUpTo) - (isWhole ? 0 : 1);
  const wrongClasses = new Set(
    [...wrongExercises.map(classOfPoint), ...notDone].filter(
      (id) => pathPositionOf(id) <= reviewed,
    ),
  );
  return reviewed - wrongClasses.size;
}

/**
 * Gives how many classes the student is behind: the classes due by today
 * minus the classes fully reviewed. A class to fix counts as reviewed here:
 * corrections are counted apart (`wrongExercises.length`).
 * @param {ClassTask[]} tasks - From `classTasks`.
 * @param {number} expected - Classes due by today.
 * @returns {number} 0 when up to date or ahead.
 */
export function classesBehind(tasks, expected) {
  return Math.max(0, expected - reviewedClasses(tasks));
}

/**
 * Gives how many classes the student is ahead: the classes fully reviewed
 * minus the classes due by today.
 * @param {ClassTask[]} tasks - From `classTasks`.
 * @param {number} expected - Classes due by today.
 * @returns {number} 0 when up to date or behind.
 */
export function classesAhead(tasks, expected) {
  return Math.max(0, reviewedClasses(tasks) - expected);
}

/**
 * Counts the classes the teacher fully reviewed, right or to fix.
 * @param {ClassTask[]} tasks - From `classTasks`.
 * @returns {number}
 */
function reviewedClasses(tasks) {
  return tasks.filter(
    (task) => task.state === 'reviewed' || task.state === 'needsFixing',
  ).length;
}

/**
 * Gives the next points to review after the marker, for the "next" part of
 * the student screen.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string | null} marker - The student's `reviewedUpTo`.
 * @param {number} limit - How many to give at most.
 * @returns {string[]}
 */
export function nextPoints(points, marker, limit) {
  const start = reviewedCount(points, marker);
  return points.slice(start, start + limit);
}

/**
 * Moves the marker to a point: "the student did up to here". Everything up
 * to it is reviewed. Moving it back (to undo) drops the wrong points after it.
 * It does not change the review it gets: it returns a new one.
 * @param {Review} review - The marks now.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId - The last point the student did.
 * @returns {Review}
 */
export function reviewUpTo(review, points, pointId) {
  const kept = new Set(points.slice(0, reviewedCount(points, pointId)));
  return {
    ...review,
    reviewedUpTo: pointId,
    wrongExercises: review.wrongExercises.filter((id) => kept.has(id)),
  };
}

/**
 * Marks a point as wrong. A point after the marker moves the marker to it
 * first: if the teacher saw it wrong, the student did it.
 * @param {Review} review - The marks now.
 * @param {string[]} points - Every point of the grade, in book order.
 * @param {string} pointId - The wrong point.
 * @returns {Review}
 */
export function markWrong(review, points, pointId) {
  const isAfter =
    reviewedCount(points, pointId) > reviewedCount(points, review.reviewedUpTo);
  const moved = isAfter ? reviewUpTo(review, points, pointId) : review;
  if (moved.wrongExercises.includes(pointId)) return moved;
  return { ...moved, wrongExercises: [...moved.wrongExercises, pointId] };
}

/**
 * Marks a wrong point as fixed: it leaves the list.
 * @param {Review} review - The marks now.
 * @param {string} pointId - The fixed point.
 * @returns {Review}
 */
export function markFixed(review, pointId) {
  return {
    ...review,
    wrongExercises: review.wrongExercises.filter((id) => id !== pointId),
  };
}

/**
 * Marks a class as not done, or takes the mark away (ADR 0078).
 * @param {Review} review - The marks now.
 * @param {string} classId - e.g. "g7-c002".
 * @returns {Review}
 */
export function toggleNotDone(review, classId) {
  const notDone = review.notDone ?? [];
  return {
    ...review,
    notDone: notDone.includes(classId)
      ? notDone.filter((id) => id !== classId)
      : [...notDone, classId],
  };
}

/**
 * A student in the list of whom to call.
 * @typedef {object} StudentToCall
 * @property {string} id - e.g. "child-1".
 * @property {string} name - e.g. "Ana".
 * @property {number} behind - From `classesBehind`.
 * @property {number} toFix - Wrong points, `wrongExercises.length`.
 */

/**
 * Sorts whom to call (ADR 0028): only the present ones; the most classes
 * behind first, then the most items to fix, then by name.
 * @template {StudentToCall} T
 * @param {T[]} students - The group.
 * @param {string[]} absentIds - Ids of the students absent today.
 * @returns {T[]} A new list.
 */
export function callOrder(students, absentIds) {
  return students
    .filter((student) => !absentIds.includes(student.id))
    .toSorted(
      (a, b) =>
        b.behind - a.behind ||
        b.toFix - a.toFix ||
        a.name.localeCompare(b.name, 'es'),
    );
}
