import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { studentGrade } from '../../public/progress/js/student-grade.js';

/** @param {number} count @returns {string[]} */
const classes = (count) =>
  Array.from(
    { length: count },
    (_, i) => `g7-c${String(i + 1).padStart(3, '0')}`,
  );

describe('studentGrade', () => {
  test('is 0 for a student without weekly quizzes', () => {
    assert.equal(studentGrade({}, { yearEndPosition: 115, partial: 1 }), 0);
  });
  test('counts mastered classes against the classes expected', () => {
    // 7.º: 115 classes, 29 expected by partial 1
    const student = { masteredClasses: classes(29), yearStartMastered: 0 };
    assert.equal(
      studentGrade(student, { yearEndPosition: 115, partial: 1 }),
      100,
    );
  });
  test('leaves out the classes mastered before the year started', () => {
    // Luis (ADR 0032): 57 left from 7.º plus 118 of 8.º = path of 175
    const student = {
      masteredClasses: classes(58 + 35),
      yearStartMastered: 58,
    };
    assert.equal(
      studentGrade(student, { yearEndPosition: 233, partial: 1 }),
      80,
    );
  });
});
