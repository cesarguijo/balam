import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadClasses,
  loadLessons,
  loadUnits,
} from '../public/js/lessons/load-lessons.js';
import { CLASSES_7, LESSONS_7 } from '../public/js/lessons/grade-7/index.js';
import { UNITS_8 } from '../public/js/catalog/grade-8.js';

describe('loadLessons', () => {
  test('gives the lessons of 7th grade, in order, with their grade', async () => {
    const lessons = await loadLessons([7]);
    assert.deepEqual(
      lessons.map(({ grade, unit, lesson, classes }) => ({
        grade,
        unit,
        lesson,
        classes,
      })),
      LESSONS_7.map(({ unit, lesson, classes }) => ({
        grade: 7,
        unit,
        lesson,
        classes,
      })),
    );
  });

  test('each lesson brings its titles from the catalog', async () => {
    const [first] = await loadLessons([7]);
    assert.equal(first.unitTitle, 'Números positivos y negativos');
    assert.equal(first.title, 'Números positivos y negativos');
  });

  test('the exercises of a unit (lesson 0) have no title of their own', async () => {
    const review = (await loadLessons([7])).find(({ lesson }) => lesson === 0);
    assert.equal(review?.title, '');
  });

  test('skips the grades that have no lesson files yet', async () => {
    const lessons = await loadLessons([9, 7]);
    assert.deepEqual(lessons, await loadLessons([7]));
  });

  test('loads the grades in teaching order', async () => {
    const grades = (await loadLessons([8, 7])).map(({ grade }) => grade);
    assert.equal(grades.at(0), 7);
    assert.equal(grades.at(-1), 8);
  });
});

describe('loadClasses', () => {
  test('gives the classes of the grades as one list, in order', async () => {
    assert.deepEqual(await loadClasses([7]), CLASSES_7);
  });
});

describe('loadUnits', () => {
  test('gives the catalog of a grade, even without lesson files', async () => {
    assert.deepEqual(await loadUnits(8), UNITS_8);
  });
});
