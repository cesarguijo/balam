import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadClasses, loadLessons } from '../public/js/lessons/load-lessons.js';
import { CLASSES_7, LESSONS_7 } from '../public/js/lessons/grade-7/index.js';

describe('loadLessons', () => {
  test('gives the lessons of 7th grade, in order, with their grade', async () => {
    const lessons = await loadLessons([7]);
    assert.deepEqual(
      lessons,
      LESSONS_7.map((lesson) => ({ grade: 7, ...lesson })),
    );
  });

  test('skips the grades that have no lesson files yet', async () => {
    const lessons = await loadLessons([8, 7]);
    assert.deepEqual(lessons, await loadLessons([7]));
  });
});

describe('loadClasses', () => {
  test('gives the classes of the grades as one list, in order', async () => {
    assert.deepEqual(await loadClasses([7]), CLASSES_7);
  });
});
