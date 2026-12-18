// Every lesson file of 7th grade, in teaching order. The classes do not carry
// their unit or lesson (ADR 0021), so each file gets them here, once.
import { CLASSES as UNIT_1_LESSON_1 } from './unit-1-lesson-1.js';
import { CLASSES as UNIT_1_LESSON_2 } from './unit-1-lesson-2.js';
import { CLASSES as UNIT_1_LESSON_3 } from './unit-1-lesson-3.js';
import { CLASSES as UNIT_1_EXERCISES } from './unit-1-exercises.js';
import { CLASSES as UNIT_2_LESSON_1 } from './unit-2-lesson-1.js';
import { CLASSES as UNIT_2_LESSON_2 } from './unit-2-lesson-2.js';
import { CLASSES as UNIT_2_EXERCISES } from './unit-2-exercises.js';
import { CLASSES as UNIT_3_LESSON_1 } from './unit-3-lesson-1.js';
import { CLASSES as UNIT_3_LESSON_2 } from './unit-3-lesson-2.js';
import { CLASSES as UNIT_3_EXERCISES } from './unit-3-exercises.js';
import { CLASSES as UNIT_4_LESSON_1 } from './unit-4-lesson-1.js';
import { CLASSES as UNIT_4_LESSON_2 } from './unit-4-lesson-2.js';
import { CLASSES as UNIT_4_EXERCISES } from './unit-4-exercises.js';
import { CLASSES as UNIT_5_LESSON_1 } from './unit-5-lesson-1.js';
import { CLASSES as UNIT_5_LESSON_2 } from './unit-5-lesson-2.js';
import { CLASSES as UNIT_5_LESSON_3 } from './unit-5-lesson-3.js';
import { CLASSES as UNIT_5_EXERCISES } from './unit-5-exercises.js';

/** @typedef {(typeof UNIT_1_LESSON_1)[number]} LessonClass */
/** @typedef {{ unit: number, lesson: number, classes: LessonClass[] }} GradeLesson */

// Lesson 0 is the exercise classes at the end of a unit (ADR 0128)
/** @type {GradeLesson[]} */
export const LESSONS_7 = [
  { unit: 1, lesson: 1, classes: UNIT_1_LESSON_1 },
  { unit: 1, lesson: 2, classes: UNIT_1_LESSON_2 },
  { unit: 1, lesson: 3, classes: UNIT_1_LESSON_3 },
  { unit: 1, lesson: 0, classes: UNIT_1_EXERCISES },
  { unit: 2, lesson: 1, classes: UNIT_2_LESSON_1 },
  { unit: 2, lesson: 2, classes: UNIT_2_LESSON_2 },
  { unit: 2, lesson: 0, classes: UNIT_2_EXERCISES },
  { unit: 3, lesson: 1, classes: UNIT_3_LESSON_1 },
  { unit: 3, lesson: 2, classes: UNIT_3_LESSON_2 },
  { unit: 3, lesson: 0, classes: UNIT_3_EXERCISES },
  { unit: 4, lesson: 1, classes: UNIT_4_LESSON_1 },
  { unit: 4, lesson: 2, classes: UNIT_4_LESSON_2 },
  { unit: 4, lesson: 0, classes: UNIT_4_EXERCISES },
  { unit: 5, lesson: 1, classes: UNIT_5_LESSON_1 },
  { unit: 5, lesson: 2, classes: UNIT_5_LESSON_2 },
  { unit: 5, lesson: 3, classes: UNIT_5_LESSON_3 },
  { unit: 5, lesson: 0, classes: UNIT_5_EXERCISES },
];

/** Every class of 7th grade the app has, in teaching order. */
export const CLASSES_7 = LESSONS_7.flatMap(({ classes }) => classes);
