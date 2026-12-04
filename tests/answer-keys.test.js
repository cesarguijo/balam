import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../public/js/lessons/grade-7/unit-1-lesson-1.js';

// The teacher checks the notebook against these keys (ADR 0028), so a key
// in the wrong place would mark a right item as wrong.
describe('answer keys of 7th grade, unit 1, lesson 1', () => {
  const exercises = CLASSES.flatMap((lessonClass) =>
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
