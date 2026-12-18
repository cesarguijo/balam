// The state of each class task and which task the family sees (ADR 0019,
// ADR 0028). Shared by the families' and the teacher's app.

import { classesUpTo, pathPositionOf } from './year-end.js';
import { classOfPoint, classPoints, reviewedCount } from './review-state.js';

/** Item letters in book order: position 0 is a), 1 is b)… */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * State of a class task (ADR 0028). `mastered` comes from the weekly quiz
 * (ADR 0020), which is not built yet.
 * @typedef {'pending' | 'inProgress' | 'notReviewed' | 'reviewed' | 'needsFixing' | 'notDone' | 'mastered'} TaskState
 */

/**
 * One class of a student and the state of its task.
 * @typedef {object} ClassTask
 * @property {string} classId - e.g. "g7-c001".
 * @property {TaskState} state - e.g. "pending".
 * @property {true} [unfinished] - A class to fix that still has work to do:
 *   the teacher has not reviewed all of it and the family has not marked it.
 */

/**
 * What Firebase saves per student (ADR 0028).
 * @typedef {object} TaskProgress
 * @property {number} markedUpTo - The family marked classes 1 to this one, e.g. 4. Only helps the family find the next task.
 * @property {string | null} reviewedUpTo - The teacher reviewed every point up to this one, e.g. "g7-c005-e3-b"; `null` if none.
 * @property {string[]} wrongExercises - Wrong points, written only by the teacher (ADR 0027), e.g. ["g7-c002-e1-b"].
 * @property {string[]} [notDone] - Classes the teacher saw not done (ADR 0078), e.g. ["g7-c002"]. Missing in a copy saved before it existed.
 * @property {string[]} [masteredClasses] - Classes remembered in a weekly quiz (ADR 0032), e.g. ["g7-c001"]. Missing in a copy saved before the grade existed.
 * @property {number} [yearStartMastered] - Classes mastered at enrollment (ADR 0032). Missing in a copy saved before the grade existed.
 * @property {number} [yearStartReviewed] - Classes reviewed with nothing wrong at enrollment (ADR 0045). Missing in older documents.
 * @property {string[]} [absences] - Days the child missed class, as `YYYY-MM-DD` (ADR 0031). Only the families read it here; the teachers' app uses `Student.absences`. Missing in a copy saved before the families saw absences.
 * @property {string | null} [enrolledOn] - First day in the group, `YYYY-MM-DD` (ADR 0048). `null` or missing counts from the start of the year.
 */

/**
 * @typedef {import('./review-state.js').ReviewClass} ReviewClass
 */

/**
 * Gives the state of one class (ADR 0028), in this order:
 * 0. `notDone`: the teacher saw it not done, whatever the other marks say (ADR 0078).
 * 1. `needsFixing`: some of its points are wrong.
 * 2. `reviewed`: all its points are up to the teacher's marker.
 * 3. `notReviewed`: the family marked it; the teacher did not finish it.
 * 4. `inProgress`: the teacher reviewed part of it; the family did not mark it.
 * 5. `pending`: nothing yet.
 * @param {object} input
 * @param {string} input.classId - e.g. "g7-c003".
 * @param {number} input.classNumber - Its position in the whole path, from 1.
 * @param {string[]} input.points - Its points, from `classPoints`.
 * @param {Set<string>} input.reviewed - Every reviewed point of the student.
 * @param {TaskProgress} input.progress - The student's marks.
 * @returns {TaskState}
 */
function stateOfClass({ classId, classNumber, points, reviewed, progress }) {
  if (progress.notDone?.includes(classId)) return 'notDone';
  const isWrong = progress.wrongExercises.some(
    (id) => classOfPoint(id) === classId,
  );
  if (isWrong) return 'needsFixing';
  const done = points.filter((id) => reviewed.has(id)).length;
  if (done === points.length) return 'reviewed';
  if (classNumber <= progress.markedUpTo) return 'notReviewed';
  if (done > 0) return 'inProgress';
  return 'pending';
}

/**
 * Builds the student's tasks from the saved progress and the calendar: one
 * per class up to the class due today, the last class the family marked or
 * the last class reviewed, whichever is further. Future classes are left out.
 * @param {object} input - The classes, the progress and the calendar.
 * @param {ReviewClass[]} input.classes - The grade's classes, in class order.
 * @param {TaskProgress} input.progress - The student's saved progress.
 * @param {number} input.expected - Position in the path the group should have finished by today, from `expectedLesson`.
 * @returns {ClassTask[]} The tasks, in class order, e.g. [{ classId: "g7-c001", state: "pending" }].
 */
export function classTasks({ classes, progress, expected }) {
  const pointsByClass = classes.map(classPoints);
  const allPoints = pointsByClass.flat();
  const reviewed = new Set(
    allPoints.slice(0, reviewedCount(allPoints, progress.reviewedUpTo)),
  );
  const lastReviewed = pointsByClass.findLastIndex((points) =>
    points.some((id) => reviewed.has(id)),
  );
  const lastShown = Math.max(
    expected,
    progress.markedUpTo,
    lastReviewed === -1 ? 0 : pathPositionOf(classes[lastReviewed].id),
  );

  return classesUpTo(classes, lastShown).map((lessonClass, index) => {
    const points = pointsByClass[index];
    const position = pathPositionOf(lessonClass.id);
    const state = stateOfClass({
      classId: lessonClass.id,
      classNumber: position,
      points,
      reviewed,
      progress,
    });
    const unfinished =
      state === 'needsFixing' &&
      position > progress.markedUpTo &&
      points.some((id) => !reviewed.has(id));
    return {
      classId: lessonClass.id,
      state,
      ...(unfinished && { unfinished }),
    };
  });
}

/**
 * Says whether the family still has something to do in a class.
 * @param {ClassTask} task
 * @returns {boolean}
 */
function hasWorkLeft({ state, unfinished }) {
  return state === 'pending' || state === 'inProgress' || unfinished === true;
}

/**
 * Gives the task the family should do now: the first class that is pending,
 * half reviewed or to fix with work left. A finished class to fix is not one:
 * the family sees what to fix, and the teacher checks it in class (ADR 0028).
 * @param {ClassTask[]} tasks - The student's tasks, in class order.
 * @returns {ClassTask | null} The oldest pending task, or null when the child is up to date.
 */
export function oldestPendingTask(tasks) {
  return tasks.find(hasWorkLeft) ?? null;
}

/**
 * Adds the next class as pending when the student has nothing left to do,
 * even if the calendar has not reached it (ADR 0069). Only for the families.
 * @param {{ id: string }[]} classes - The grade's classes, in class order.
 * @param {ClassTask[]} tasks - The student's tasks, from `classTasks`.
 * @returns {ClassTask[]} A new list, or the same one if nothing opens.
 */
export function openNext(classes, tasks) {
  const next = classes[tasks.length];
  if (!next || oldestPendingTask(tasks)) return tasks;
  return [...tasks, { classId: next.id, state: 'pending' }];
}

/**
 * Says whether a class is the one the family can mark as done: only the
 * oldest pending one. The others open just to review them (ADR 0050).
 * @param {ClassTask[]} tasks - The student's tasks, in class order.
 * @param {string} classId - The class to check, e.g. 'g7-c003'.
 * @returns {boolean}
 */
export function canMarkDone(tasks, classId) {
  return oldestPendingTask(tasks)?.classId === classId;
}

/**
 * Gives the classes the teacher asked to fix, in class order.
 * @param {ClassTask[]} tasks - The student's tasks.
 * @returns {ClassTask[]}
 */
export function tasksToFix(tasks) {
  return tasks.filter((task) => task.state === 'needsFixing');
}

/**
 * Gives the classes the teacher saw not done, in class order.
 * @param {ClassTask[]} tasks - The student's tasks.
 * @returns {ClassTask[]}
 */
export function tasksNotDone(tasks) {
  return tasks.filter((task) => task.state === 'notDone');
}

/**
 * Counts the classes whose task the student already did, even if the teacher
 * has not reviewed it or there is something to fix.
 * @param {ClassTask[]} tasks - The student's tasks, from `classTasks`.
 * @returns {number} e.g. 0 for a student who is just starting.
 */
export function countDoneClasses(tasks) {
  return tasks.filter((task) => !hasWorkLeft(task) && task.state !== 'notDone')
    .length;
}

/**
 * Gives the progress after the family marks a class as done: `markedUpTo`
 * moves to that class. It may jump, when the teacher already reviewed the
 * classes in between. A class at or before the mark leaves it the same.
 * It does not change the progress it gets: it returns a new one.
 * @param {TaskProgress} progress - The student's saved progress.
 * @param {number} classNumber - The class the family marked, from 1.
 * @returns {TaskProgress} The new progress, ready to save.
 */
export function markDone(progress, classNumber) {
  if (classNumber <= progress.markedUpTo) return progress;
  return { ...progress, markedUpTo: classNumber };
}

/**
 * An exercise of a lesson class, with what `findToFix` needs.
 * @typedef {object} ClassExercise
 * @property {number} number - Number in the class, e.g. 2.
 */

/**
 * Gives the exercises of a class to fix, and which items. Only wrong ones
 * are written, so an exercise or item without an entry is right. An entry is
 * the class id, "-e" and the exercise number, e.g. "g7-c003-e2" for a whole
 * exercise (one with no items), plus "-" and the letter for one item, e.g.
 * "g7-c003-e1-b".
 * @template {{ number: number, items?: string[] }} T
 * @param {{ id: string, exercises: T[] }} lessonClass - The class from the lesson file.
 * @param {string[]} wrongItems - Every wrong entry of the student, e.g. ["g7-c003-e1-b"].
 * @returns {{ exercise: T, items: number[] }[]} Each exercise to fix with the
 * positions of its wrong items, from 0; `items` is empty when the whole
 * exercise is wrong. Empty if nothing went wrong.
 */
export function findToFix(lessonClass, wrongItems) {
  const toFix = [];
  for (const exercise of lessonClass.exercises) {
    const id = `${lessonClass.id}-e${exercise.number}`;

    // An exercise with no items is marked whole
    if (wrongItems.includes(id)) {
      toFix.push({ exercise, items: [] });
      continue;
    }

    const items = (exercise.items ?? [])
      .map((_text, index) => index)
      .filter((index) => wrongItems.includes(`${id}-${LETTERS[index]}`));
    if (items.length > 0) toFix.push({ exercise, items });
  }
  return toFix;
}
