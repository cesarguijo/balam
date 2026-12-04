/**
 * @file What one row of the teacher's group list shows (ADR 0028): how many
 * classes the student is behind or ahead, how many items to fix, and
 * whether the teacher already saw them today. Pure, tested in Node.
 */

import { classTasks } from '../../progress/js/task-state.js';
import {
  classesAhead,
  classesBehind,
} from '../../progress/js/review-state.js';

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
 * @param {ReviewClass[]} context.classes - The classes the app has for the grade, in order.
 * @param {number} context.expected - Classes due by today, from `expectedLesson`.
 * @param {string[]} context.seenIds - Ids of the students seen today.
 * @returns {StudentSummary}
 */
export function summarize(student, { classes, expected, seenIds }) {
  // The app only has some classes of the grade yet: count against those,
  // or every student would look a whole year behind
  const due = Math.min(expected, classes.length);
  const tasks = classTasks({
    classes,
    progress: student.progress,
    expected: due,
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
