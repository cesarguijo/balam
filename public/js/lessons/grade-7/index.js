// Every lesson file of 7th grade, in teaching order. The classes do not carry
// their unit or lesson (ADR 0021), so each file gets them here, once.
import { CLASSES as UNIT_1_LESSON_1 } from './unit-1-lesson-1.js';
import { CLASSES as UNIT_1_LESSON_2 } from './unit-1-lesson-2.js';
import { CLASSES as UNIT_1_LESSON_3 } from './unit-1-lesson-3.js';
import { CLASSES as UNIT_2_LESSON_1 } from './unit-2-lesson-1.js';
import { CLASSES as UNIT_2_LESSON_2 } from './unit-2-lesson-2.js';

/** @typedef {(typeof UNIT_1_LESSON_1)[number]} LessonClass */

/** @type {{ unit: number, lesson: number, classes: LessonClass[] }[]} */
export const LESSONS_7 = [
  { unit: 1, lesson: 1, classes: UNIT_1_LESSON_1 },
  { unit: 1, lesson: 2, classes: UNIT_1_LESSON_2 },
  { unit: 1, lesson: 3, classes: UNIT_1_LESSON_3 },
  { unit: 2, lesson: 1, classes: UNIT_2_LESSON_1 },
  { unit: 2, lesson: 2, classes: UNIT_2_LESSON_2 },
];

/** Every class of 7th grade the app has, in teaching order. */
export const CLASSES_7 = LESSONS_7.flatMap(({ classes }) => classes);
