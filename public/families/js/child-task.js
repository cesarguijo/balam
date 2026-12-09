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
import { CLASSES as LESSON_1 } from '../../js/lessons/grade-7/unit-1-lesson-1.js';
import { CLASSES as LESSON_2 } from '../../js/lessons/grade-7/unit-1-lesson-2.js';
import { CLASSES as LESSON_3 } from '../../js/lessons/grade-7/unit-1-lesson-3.js';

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

/**
 * @typedef {import('../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('./family-session.js').Child} Child
 */

/** Classes in 7th grade (ADR 0018). */
export const TOTAL_CLASSES = 115;

const CLASSES = [...LESSON_1, ...LESSON_2, ...LESSON_3];

/**
 * Gives the lesson number of a class: the classes do not carry it (ADR 0021).
 * @param {string} classId - E.g. `'g7-c009'`.
 * @returns {number} E.g. `2`.
 */
export function lessonOf(classId) {
  return lessonOfClass([LESSON_1, LESSON_2, LESSON_3], classId);
}

/**
 * Builds the child's tasks from the progress and today's date.
 * @param {TaskProgress} progress - The child's saved progress.
 * @returns {ClassTask[]} The tasks, in class order.
 */
export function buildTasks(progress) {
  const tasks = classTasks({
    classes: CLASSES,
    progress,
    expected: expectedLesson({
      ...SCHOOL_CALENDAR,
      today: today(),
      totalLessons: TOTAL_CLASSES,
      enrolledOn: progress.enrolledOn,
    }),
  });
  return openNext(CLASSES, tasks);
}

/**
 * Finds the exercises of a class and how far the family is (ADR 0054), from
 * what is saved on the phone, with no read.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class id, e.g. `'g7-c003'`.
 * @returns The class, what the family does in it (`kind`), its exercises
 * (`steps`), the ids of the ones done (`doneIds`: marked by the family or
 * reviewed by the teacher) and how many of the steps that is; `null` if there
 * are none.
 */
export function findLearn(childId, classId) {
  const lessonClass = CLASSES.find(({ id }) => id === classId);
  const progress = getSavedProgress(childId);
  if (!lessonClass || !progress) return null;

  const tasks = buildTasks(progress);
  const state = tasks.find((task) => task.classId === classId)?.state;
  const kind = learnKind(state, canMarkDone(tasks, classId));
  const reviewed = reviewedExercises(
    CLASSES,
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
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class the screen shows, e.g. `'g7-c003'`.
 * @returns {Promise<void>} Fulfills when it is saved.
 * @throws {ProgressError} If there is no internet or the server refuses it.
 */
export async function markClassDone(childId, classId) {
  const { progress, offline } = await getChildProgress(childId);
  if (offline) throw new ProgressError('offline');
  const tasks = buildTasks(progress);
  const task = oldestPendingTask(tasks);
  if (!task || task.classId !== classId) return;
  // Tasks start at class 1, so the position plus one is the class number
  await markTaskDone(childId, progress, tasks.indexOf(task) + 1);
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
 * @param {string} classId - e.g. "g7-c016".
 * @returns {{ bookPage: number, introPractice?: any } | undefined} Undefined if it has exercises.
 */
export function findClassWithoutExercises(classId) {
  return CLASSES.find(
    ({ id, exercises }) => id === classId && exercises.length === 0,
  );
}
