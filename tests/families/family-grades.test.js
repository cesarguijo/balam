import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  accumulatedPoints,
  gradesSoFar,
  partialsSoFar,
} from '../../public/families/js/family-grades.js';
import { SCHOOL_YEAR } from '../../public/js/school-year.js';
import { CLASSES_7 } from '../../public/js/lessons/grade-7/index.js';

/**
 * A day some days after another one.
 * @param {string} text - e.g. '2027-04-05'.
 * @param {number} days
 * @returns {Date}
 */
function daysAfter(text, days) {
  const day = new Date(`${text}T00:00`);
  day.setDate(day.getDate() + days);
  return day;
}

const exams = SCHOOL_YEAR.offWeeks.filter((week) => week.kind === 'exam');
const progress = { markedUpTo: 0, reviewedUpTo: null, wrongExercises: [] };

describe('partialsSoFar', () => {
  test('has the open partial from the start', () => {
    assert.deepEqual(partialsSoFar(daysAfter(exams[0].monday, 0)), [1]);
    assert.deepEqual(partialsSoFar(daysAfter(exams[0].monday, 7)), [1, 2]);
  });

  test('has the four partials once when the school year is over', () => {
    const day = daysAfter(SCHOOL_YEAR.lastDay, 1);
    assert.deepEqual(partialsSoFar(day), [1, 2, 3, 4]);
  });
});

describe('gradesSoFar', () => {
  test('divides by every class of the open partial', () => {
    // 2 clean classes of the 29 of partial 1: 2 ÷ 29 × 50
    const reviewed = { ...progress, reviewedUpTo: 'g7-c002' };
    const grades = gradesSoFar(reviewed, daysAfter(exams[0].monday, 0), {
      classes: CLASSES_7,
      grade: 7,
    });
    assert.deepEqual(grades, [
      { partial: 1, open: true, homework: 3, mastery: 0, total: 3 },
    ]);
  });

  test('says which partial is still open', () => {
    const grades = gradesSoFar(progress, daysAfter(exams[0].monday, 7), {
      classes: CLASSES_7,
      grade: 7,
    });
    assert.deepEqual(
      grades.map(({ partial, open }) => [partial, open]),
      [
        [1, false],
        [2, true],
      ],
    );
  });
});

describe('accumulatedPoints', () => {
  test('adds up the grades', () => {
    assert.equal(accumulatedPoints([{ total: 62 }, { total: 80 }]), 142);
    assert.equal(accumulatedPoints([]), 0);
  });
});
