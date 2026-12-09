import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES as LESSON_1 } from '../public/js/lessons/grade-7/unit-1-lesson-1.js';
import { CLASSES as LESSON_2 } from '../public/js/lessons/grade-7/unit-1-lesson-2.js';
import { CLASSES as LESSON_3 } from '../public/js/lessons/grade-7/unit-1-lesson-3.js';

const LESSONS = [
  { lesson: 1, classes: LESSON_1 },
  { lesson: 2, classes: LESSON_2 },
  { lesson: 3, classes: LESSON_3 },
];

// The teacher checks the notebook against these keys (ADR 0028), so a key
// in the wrong place would mark a right item as wrong.
for (const { lesson, classes } of LESSONS) {
  describe(`answer keys of 7th grade, unit 1, lesson ${lesson}`, () => {
    const exercises = /** @type {any[]} */ (classes).flatMap((lessonClass) =>
      (lessonClass.exercises ?? []).map((exercise) => ({
        ...exercise,
        classId: lessonClass.id,
      })),
    );

    test('every exercise has a key', () => {
      for (const exercise of exercises) {
        const hasKey =
          exercise.answers !== undefined || exercise.answer !== undefined;
        assert.ok(hasKey, `${exercise.classId} e${exercise.number} has no key`);
      }
    });

    test('an exercise with items has one key per item', () => {
      for (const exercise of exercises.filter((item) => item.items.length > 0)) {
        assert.equal(
          exercise.answers?.length,
          exercise.items.length,
          `${exercise.classId} e${exercise.number}: keys and items differ`,
        );
      }
    });

    test('an exercise without items has one key for the whole exercise', () => {
      for (const exercise of exercises.filter(
        (item) => item.items.length === 0,
      )) {
        assert.equal(typeof exercise.answer, 'string', `e${exercise.number}`);
        assert.equal(exercise.answers, undefined, `e${exercise.number}`);
      }
    });

    test('no key is empty', () => {
      for (const exercise of exercises) {
        for (const key of exercise.answers ?? [exercise.answer]) {
          assert.ok(key?.trim(), `e${exercise.number} has an empty key`);
        }
      }
    });

    test('an exercise with solutions has one solution per item', () => {
      for (const exercise of exercises.filter((item) => item.solutions)) {
        assert.equal(
          exercise.solutions.length,
          exercise.items.length,
          `${exercise.classId} e${exercise.number}: solutions and items differ`,
        );
      }
    });
  });
}

/**
 * The terms of a sum or subtraction, e.g. [2, 3] for "(+2) - (-3)".
 * @param {string} operation
 * @returns {number[]}
 */
function termsOf(operation) {
  return [...operation.matchAll(/(^|[+-])\s*\(?([+-]?\d+)\)?/g)].map(
    ([, sign, number]) => (sign === '-' ? -Number(number) : Number(number)),
  );
}

describe('keys of lesson 2 are calculated again', () => {
  const exercises = LESSON_2.flatMap((lessonClass) => lessonClass.exercises);

  test('termsOf reads an operation', () => {
    assert.deepEqual(termsOf('(+2) - (-3)'), [2, 3]);
    assert.deepEqual(termsOf('-3 - 4'), [-3, -4]);
    assert.deepEqual(termsOf('(+7) - (-8) - (+4) + (+3)'), [7, 8, -4, 3]);
  });

  for (const exercise of exercises) {
    test(`exercise ${exercise.number}`, () => {
      const { prompt, items, number } = exercise;
      const keys = exercise.answers ?? [exercise.answer];
      // Without items, the operation is in the prompt
      const operations =
        items.length > 0 ? items : [prompt.replace(/^Calcule | usando.*$/g, '')];
      operations.forEach((operation, i) => {
        const terms = termsOf(operation);
        assert.ok(terms.length > 1, operation);
        // Exercise 10 asks for the terms; the rest, for the result
        const expected =
          number === 10 ? terms : [terms.reduce((sum, term) => sum + term, 0)];
        assert.deepEqual(keys[i].split(', ').map(Number), expected, operation);
      });
    });
  }
});
