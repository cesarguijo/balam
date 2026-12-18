/**
 * @file The child's tasks for the family screens (ADR 0019, ADR 0028): builds
 * them from the saved progress and today's date, and marks the current one
 * as done. The path, task and practice screens use it.
 */

import {
  getChildProgress,
  getSavedProgress,
  markTaskDone,
} from '../../js/progress.js';
import { ProgressError } from '../../js/progress.js';

import { expectedLesson, lessonOfClass } from '../../js/lessons.js';
import { SCHOOL_CALENDAR } from '../../js/school-calendar.js';
import { today } from '../../js/today.js';
import {
  canMarkDone,
  classTasks,
  oldestPendingTask,
  openNext,
} from '../../progress/js/task-state.js';
import { familySession } from './family-session.js';
import {
  countDone,
  learnKind,
  learnSteps,
  reviewedExercises,
} from './learn.js';
import { getSteps } from './saved-steps.js';
import { loadLessons } from '../../js/lessons/load-lessons.js';
import {
  earliestOpenClass,
  familyGradesToLoad,
} from '../../js/lessons/grades-to-load.js';
import {
  CLASSES_PER_GRADE,
  pathPositionOf,
  yearEndOfGrade,
} from '../../progress/js/year-end.js';

/**
 * @typedef {import('../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('./family-session.js').Child} Child
 * @typedef {import('../../js/lessons/load-lessons.js').LoadedLesson} LoadedLesson
 */

/**
 * The part of the path a child's phone loads (ADR 0173): from the grade of
 * the earliest class with work left to the grade of the group.
 * @typedef {object} ChildPath
 * @property {number} grade - Grade of the child's group, e.g. `8`.
 * @property {LoadedLesson[]} lessons - The loaded lessons, in order.
 * @property {import('../../js/lessons/grade-7/index.js').LessonClass[]} classes - Their classes, in order.
 * @property {number} total - Classes from the first loaded one to the end of
 *   the group's year, e.g. `115` in 7th grade.
 */

/**
 * Loads the lessons a child needs. Every screen of the child calls it first;
 * a grade already downloaded comes from the browser, with no wait.
 * @param {Child} child - The child on screen.
 * @param {TaskProgress | null} progress - Their progress, to know where they
 *   are; `null` if the phone has none (then the grade of the group).
 * @returns {Promise<ChildPath>}
 */
export async function loadChildPath(child, progress) {
  const grades = familyGradesToLoad([
    { currentClassId: earliestOpenClass(progress), groupId: child.groupId },
  ]);
  const lessons = await loadLessons(grades);
  // One grade: the path of the child's current class (ADR 0173)
  const grade = grades[0];
  return {
    grade,
    lessons,
    classes: lessons.flatMap(({ classes }) => classes),
    total: CLASSES_PER_GRADE[grade],
  };
}

/**
 * Gives the lesson number of a class: the classes do not carry it (ADR 0021).
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} classId - E.g. `'g7-c009'`.
 * @returns {number} E.g. `2`.
 */
export function lessonOf(path, classId) {
  return lessonOfClass(path.lessons, classId);
}

/**
 * Builds the child's tasks from the progress and today's date. The calendar
 * counts the classes of the group's year; the ones of the years before come
 * first in the path.
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {TaskProgress} progress - The child's saved progress.
 * @returns {ClassTask[]} The tasks, in class order.
 */
export function buildTasks(path, progress) {
  const dueThisYear = expectedLesson({
    ...SCHOOL_CALENDAR,
    today: today(),
    totalLessons: CLASSES_PER_GRADE[path.grade],
    enrolledOn: progress.enrolledOn,
  });
  const tasks = classTasks({
    classes: path.classes,
    progress,
    expected: yearEndOfGrade(path.grade - 1) + dueThisYear,
  });
  return openNext(path.classes, tasks);
}

/**
 * Finds the exercises of a class and how far the family is (ADR 0054), from
 * what is saved on the phone, with no read.
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class id, e.g. `'g7-c003'`.
 * @returns The class, what the family does in it (`kind`), its exercises
 * (`steps`), the ids of the ones done (`doneIds`: marked by the family or
 * reviewed by the teacher) and how many of the steps that is; `null` if there
 * are none.
 */
export function findLearn(path, childId, classId) {
  const lessonClass = path.classes.find(({ id }) => id === classId);
  const progress = getSavedProgress(childId);
  if (!lessonClass || !progress) return null;

  const tasks = buildTasks(path, progress);
  const state = tasks.find((task) => task.classId === classId)?.state;
  const kind = learnKind(state, canMarkDone(tasks, classId));
  const reviewed = reviewedExercises(
    path.classes,
    lessonClass,
    progress.reviewedUpTo,
  );
  const steps = learnSteps(
    lessonClass,
    kind,
    progress.wrongExercises,
    reviewed,
  );
  if (steps.length === 0) return null;
  const doneIds = [...getSteps('done', childId), ...reviewed];
  const done = countDone(steps, doneIds);
  return { lessonClass, kind, steps, doneIds, done };
}

/**
 * Marks a class as done, if it is still the child's current task. It reads
 * the progress again first (one read, then one write): the teacher may have
 * reviewed something since the screen was drawn. If the class is no longer
 * the current task (it was marked on another phone, or the teacher reviewed
 * it in class), there is nothing to save.
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class the screen shows, e.g. `'g7-c003'`.
 * @returns {Promise<void>} Fulfills when it is saved.
 * @throws {ProgressError} If there is no internet or the server refuses it.
 */
export async function markClassDone(path, childId, classId) {
  const { progress, offline } = await getChildProgress(childId);
  if (offline) throw new ProgressError('offline');
  const tasks = buildTasks(path, progress);
  const task = oldestPendingTask(tasks);
  if (!task || task.classId !== classId) return;
  await markTaskDone(childId, progress, pathPositionOf(classId));
}

/**
 * Finds the child named in the route, e.g. `#/task?child=ana-123`, among the
 * family's children.
 * @param {URLSearchParams} params - The route's parameters.
 * @returns {Promise<Child | null>} The child, or null if there is no session or the id is not one of the family's children.
 */
export async function findChild(params) {
  const family = await familySession.getSession();
  const childId = params.get('child');
  return family?.children.find((child) => child.id === childId) ?? null;
}

/**
 * Gives a class that has no exercises in the book, only worked examples
 * (ADR 0079). It may have a practice of its own (ADR 0080).
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} classId - e.g. "g7-c016".
 * @returns {{ bookPage: number, introPractice?: any } | undefined} Undefined if it has exercises.
 */
export function findClassWithoutExercises(path, classId) {
  return path.classes.find(
    ({ id, exercises }) => id === classId && exercises.length === 0,
  );
}
