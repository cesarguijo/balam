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
import { CLASSES } from '../../js/lessons/grade-7/unit-1-lesson-1.js';
import { UNITS_7 } from '../../js/catalog/grade-7.js';
import { expectedLesson } from '../../js/lessons.js';
import { SCHOOL_CALENDAR } from '../../js/school-calendar.js';
import { today } from '../../js/today.js';
import { classTasks, oldestPendingTask } from '../../progress/js/task-state.js';
import { familySession } from './family-session.js';

/**
 * @typedef {import('../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('./family-session.js').Child} Child
 */

/** Classes in 7th grade (ADR 0018). */
export const TOTAL_CLASSES = 115;

/**
 * Number of the lesson in `CLASSES` (ADR 0021): the classes do not carry it,
 * the catalog does. Today it is Unit 1, Lesson 1; stage 8 adds the rest.
 */
export const LESSON_NUMBER = UNITS_7[0].lessons[0].lesson;

/**
 * Builds the child's tasks from the progress and today's date.
 * @param {TaskProgress} progress - The child's saved progress.
 * @returns {ClassTask[]} The tasks, in class order.
 */
export function buildTasks(progress) {
  return classTasks({
    classes: CLASSES,
    progress,
    expected: expectedLesson({
      ...SCHOOL_CALENDAR,
      today: today(),
      totalLessons: TOTAL_CLASSES,
      enrolledOn: progress.enrolledOn,
    }),
  });
}

/**
 * Finds one class task in the copy saved on the phone, with no read. For
 * the screens opened after the task screen, which just saved the copy.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class id, e.g. `'g7-c003'`.
 * @returns {ClassTask | undefined} The task, or `undefined` if there is no copy.
 */
export function findSavedTask(childId, classId) {
  const progress = getSavedProgress(childId);
  if (!progress) return undefined;
  return buildTasks(progress).find((task) => task.classId === classId);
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
