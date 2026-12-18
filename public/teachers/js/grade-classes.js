/**
 * @file The classes the app has for each grade, for the teacher's screens.
 * Only lesson 1 of 7th grade so far; each new lesson file is added here
 * with its lesson number from the catalog (ADR 0021).
 */

import { bookNumber } from '../../js/lessons.js';

import { loadLessons } from '../../js/lessons/load-lessons.js';

/** @typedef {import('../../js/lessons/grade-7/index.js').LessonClass} LessonClass */

/**
 * The lesson files of each grade, in teaching order, each with its lesson
 * number (the classes do not carry it).
 * @type {Record<string, { lesson: number, classes: LessonClass[] }[]>}
 */
const LESSONS_BY_GRADE = {
  7: await loadLessons([7]),
};

/**
 * Gives the classes the app has for a group's grade, in order.
 * @param {string} groupId - E.g. `'7-1'`.
 * @returns {LessonClass[] | null} `null` if the app has no classes of that grade yet.
 */
export function classesForGroup(groupId) {
  const lessons = LESSONS_BY_GRADE[groupId.split('-')[0]];
  return lessons ? lessons.flatMap((item) => item.classes) : null;
}

/**
 * Gives an exercise's number as the book prints it, e.g. `'1.2'`.
 * @param {string} groupId - E.g. `'7-1'`.
 * @param {string} classId - E.g. `'g7-c002'`.
 * @param {number} exercise - The exercise number, e.g. `2`.
 * @returns {string}
 */
export function exerciseNumber(groupId, classId, exercise) {
  const lessons = LESSONS_BY_GRADE[groupId.split('-')[0]] ?? [];
  const found = lessons.find((item) =>
    item.classes.some((lessonClass) => lessonClass.id === classId),
  );
  return bookNumber(found?.lesson ?? 0, exercise);
}
