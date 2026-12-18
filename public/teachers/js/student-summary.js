/**
 * @file What one row of the teacher's group list shows (ADR 0028): how many
 * classes the student is behind or ahead, how many items to fix, and
 * whether the teacher already saw them today. Pure, tested in Node.
 */

import { gradeOfGroup } from '../../js/lessons/grades-to-load.js';
import { classTasks } from '../../progress/js/task-state.js';
import { classesAhead, classesBehind } from '../../progress/js/review-state.js';
import {
  classesUpTo,
  pathPositionOf,
  yearEndOfGrade,
} from '../../progress/js/year-end.js';

/**
 * @typedef {import('./to-student.js').Student} Student
 * @typedef {import('../../progress/js/review-state.js').ReviewClass} ReviewClass
 */

/**
 * One row of the group list.
 * @typedef {object} StudentSummary
 * @property {string} id - E.g. `'child-1'`.
 * @property {string} name - E.g. `'Ana'`.
 * @property {number} behind - Classes behind the date, e.g. 3.
 * @property {number} ahead - Classes ahead of the date, e.g. 1.
 * @property {number} toFix - Items to fix, e.g. 2.
 * @property {boolean} seen - The teacher saved a review of them today.
 */

/**
 * Sums up one student for the group list.
 * @param {Student} student - From `getGroup`.
 * @param {object} context
 * @param {ReviewClass[]} context.classes - From `loadGroupLessons`, in order.
 * @param {number} context.expected - Classes of this year due by today, from
 *   `expectedLesson`.
 * @param {string[]} context.seenIds - Ids of the students seen today.
 * @returns {StudentSummary}
 */
export function summarize(student, { classes, expected, seenIds }) {
  // Position in the whole path to be at today: the years before plus this
  // one's classes. The app may not have them all yet: count against those it
  // has, or every student would look a whole year behind
  const yearStart = yearEndOfGrade(gradeOfGroup(student.groupId) - 1);
  const target = Math.min(
    yearStart + expected,
    pathPositionOf(classes.at(-1).id),
  );
  // Loaded classes due by today
  const due = classesUpTo(classes, target).length;
  const tasks = classTasks({
    classes,
    progress: student.progress,
    expected: target,
  });
  return {
    id: student.id,
    name: student.name,
    behind: classesBehind(tasks, due),
    ahead: classesAhead(tasks, due),
    toFix: student.progress.wrongExercises.length,
    seen: seenIds.includes(student.id),
  };
}

/**
 * Gives the initials for a student's avatar: the first letter of the first
 * two words of the name.
 * @param {string} name - E.g. `'Ana María López'`.
 * @returns {string} E.g. `'AM'`; one letter for a one-word name.
 */
export function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.at(0)?.toUpperCase() ?? '')
    .join('');
}
