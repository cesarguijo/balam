import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SUBJECTS,
  countByRanges,
  finalAverage,
  parseGrade,
  parseRanges,
  rangeShare,
  rangeTone,
  subjectAverage,
} from '../../public/admin/js/grades.js';

describe('parseGrade', () => {
  test('accepts a whole number from 0 to 100', () => {
    assert.equal(parseGrade('85'), 85);
    assert.equal(parseGrade(' 0 '), 0);
    assert.equal(parseGrade('100'), 100);
  });

  test('rejects anything else', () => {
    assert.equal(parseGrade(''), null);
    assert.equal(parseGrade('101'), null);
    assert.equal(parseGrade('-5'), null);
    assert.equal(parseGrade('8.5'), null);
    assert.equal(parseGrade('abc'), null);
  });
});

describe('subjectAverage', () => {
  test("rounds Ana's four partials: 76.75 becomes 77", () => {
    assert.equal(subjectAverage({ p1: 70, p2: 75, p3: 80, p4: 82 }), 77);
  });

  test('is null while a partial is missing', () => {
    assert.equal(subjectAverage({ p1: 70, p2: 75, p3: 80 }), null);
    assert.equal(subjectAverage(undefined), null);
  });
});

describe('finalAverage', () => {
  /**
   * Grades where every partial of every subject is the same number.
   * @param {number} grade
   * @returns {Record<string, Record<string, number>>}
   */
  function allSubjects(grade) {
    return Object.fromEntries(
      SUBJECTS.map((subject) => [
        subject,
        { p1: grade, p2: grade, p3: grade, p4: grade },
      ]),
    );
  }

  test('averages the nine subjects', () => {
    assert.equal(finalAverage(allSubjects(80)), 80);
  });

  test('uses the subject averages already rounded', () => {
    // Spanish averages 76.75 → 77; the other eight are 70. (77 + 560) ÷ 9 = 70.78 → 71
    const grades = allSubjects(70);
    grades.spanish = { p1: 70, p2: 75, p3: 80, p4: 82 };
    assert.equal(finalAverage(grades), 71);
  });

  test('is null while one subject is incomplete', () => {
    const grades = allSubjects(80);
    delete grades.civics;
    assert.equal(finalAverage(grades), null);
    assert.equal(finalAverage(undefined), null);
  });
});

describe('parseRanges', () => {
  test('reads one range per line and sorts them', () => {
    assert.deepEqual(parseRanges('70-100 Alto\n0-69 Bajo'), [
      { from: 0, to: 69, name: 'Bajo' },
      { from: 70, to: 100, name: 'Alto' },
    ]);
  });

  test('keeps names with spaces', () => {
    assert.deepEqual(parseRanges('0-100 Muy bueno'), [
      { from: 0, to: 100, name: 'Muy bueno' },
    ]);
  });

  test('rejects empty text, a line without a name and numbers out of order', () => {
    assert.equal(parseRanges(''), null);
    assert.equal(parseRanges('0-69'), null);
    assert.equal(parseRanges('69-0 Bajo'), null);
    assert.equal(parseRanges('0-101 Bajo'), null);
  });

  test('rejects ranges that overlap', () => {
    assert.equal(parseRanges('0-70 Bajo\n70-100 Alto'), null);
  });
});

describe('countByRanges', () => {
  const ranges = [
    { from: 0, to: 69, name: 'Bajo' },
    { from: 70, to: 79, name: 'Medio' },
  ];

  test('counts each average in its range, edges included', () => {
    const result = countByRanges([69, 70, 79, 10], ranges);
    assert.deepEqual(result.counts, [2, 2]);
  });

  test('counts averages in no range and students with missing grades apart', () => {
    const result = countByRanges([95, null, 50], ranges);
    assert.deepEqual(result, { counts: [1, 0], noRange: 1, missing: 1 });
  });
});

describe('rangeShare', () => {
  test('gives the percentage of the group', () => {
    assert.equal(rangeShare(8, 32), 25);
  });

  test('is 0 when the group has no students', () => {
    assert.equal(rangeShare(0, 0), 0);
  });
});

describe('rangeTone', () => {
  test('marks the lowest, the middle and the highest range', () => {
    assert.deepEqual(
      [0, 1, 2].map((index) => rangeTone(index, 3)),
      ['low', 'middle', 'high'],
    );
  });

  test('a single range is high', () => {
    assert.equal(rangeTone(0, 1), 'high');
  });
});
