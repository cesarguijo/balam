/**
 * @file The lessons the app has for a group, for the teacher's screens. Each
 * screen loads its group's grade, plus the earlier ones a student is still
 * working on (ADR 0173); a grade already downloaded comes from the browser.
 */

import { bookNumber } from '../../js/lessons.js';
import { loadLessons } from '../../js/lessons/load-lessons.js';
import { teacherGroupGradesToLoad } from '../../js/lessons/grades-to-load.js';

/**
 * @typedef {import('../../js/lessons/grade-7/index.js').LessonClass} LessonClass
 * @typedef {import('../../js/lessons/load-lessons.js').LoadedLesson} LoadedLesson
 */

/**
 * What the app has for a group's grade.
 * @typedef {object} GroupLessons
 * @property {LoadedLesson[]} lessons - In teaching order, each with its lesson number.
 * @property {LessonClass[]} classes - Their classes, in order.
 */

/**
 * Loads the lessons a group needs.
 * @param {string} groupId - E.g. `'7-1'`.
 * @param {{ progress: import('../../progress/js/task-state.js').TaskProgress }[]} [students]
 *   From `getGroup`.
 * @returns {Promise<GroupLessons | null>} `null` if the app has no classes of
 *   that grade yet.
 */
export async function loadGroupLessons(groupId, students = []) {
  const progresses = students.map(({ progress }) => progress);
  const grades = teacherGroupGradesToLoad(groupId, progresses);
  const lessons = await loadLessons(grades);
  if (lessons.length === 0) return null;
  return {
    lessons,
    classes: lessons.flatMap(({ classes }) => classes),
  };
}

/**
 * Gives an exercise's number as the book prints it, e.g. `'1.2'`.
 * @param {LoadedLesson[]} lessons - From `loadGroupLessons`.
 * @param {string} classId - E.g. `'g7-c002'`.
 * @param {number} exercise - The exercise number, e.g. `2`.
 * @returns {string}
 */
export function exerciseNumber(lessons, classId, exercise) {
  const found = lessons.find((item) =>
    item.classes.some((lessonClass) => lessonClass.id === classId),
  );
  return bookNumber(found?.lesson ?? 0, exercise);
}
