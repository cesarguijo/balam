import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { studentGrade } from '../../public/progress/js/student-grade.js';

/** @param {number} count @returns {string[]} */
const classIds = (count) =>
  Array.from(
    { length: count },
    (_, i) => `g7-c${String(i + 1).padStart(3, '0')}`,
  );

/** No lesson loaded: every class is one point, its id. */
const options = { yearEndPosition: 115, partial: 1, classes: [] };

describe('studentGrade', () => {
  test('is 0 for a student with nothing reviewed or mastered', () => {
    assert.equal(studentGrade({}, options).total, 0);
  });

  test('gives each half from 29 classes expected by partial 1 in 7.º', () => {
    const student = {
      reviewedUpTo: 'g7-c029',
      wrongExercises: [],
      masteredClasses: classIds(29),
      yearStartMastered: 0,
    };
    assert.deepEqual(studentGrade(student, options), {
      homework: 50,
      mastery: 50,
      total: 100,
    });
  });

  test('a class with a wrong item does not count as homework', () => {
    const student = {
      reviewedUpTo: 'g7-c029',
      wrongExercises: ['g7-c003-e1-b'],
      masteredClasses: [],
    };
    // 28 ÷ 29 × 50 = 48.3 → 48
    assert.equal(studentGrade(student, options).homework, 48);
  });

  test('leaves out the classes mastered before the year started', () => {
    // Luis (ADR 0032): 57 left from 7.º plus 118 of 8.º = path of 175, 44 expected
    const student = {
      reviewedUpTo: 'g7-c102',
      wrongExercises: [],
      masteredClasses: classIds(58 + 35),
      yearStartMastered: 58,
    };
    assert.deepEqual(
      studentGrade(student, { ...options, yearEndPosition: 233 }),
      { homework: 50, mastery: 40, total: 90 },
    );
  });
});
