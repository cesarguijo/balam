import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS } from '../../public/admin/js/grades.js';
import {
  cumulativeAverage,
  failingList,
  honorRoll,
  subjectCumulativeAverage,
} from '../../public/admin/js/partial-reports.js';

/**
 * Builds the grades of a student: the same list of grades for every subject.
 * @param {number[]} byPartial - Grade of each partial, e.g. `[90, 92]`.
 * @returns {Record<string, Record<string, number>>}
 */
function sameEverySubject(byPartial) {
  return Object.fromEntries(
    SUBJECTS.map((subject) => [
      subject,
      Object.fromEntries(byPartial.map((grade, i) => [`p${i + 1}`, grade])),
    ]),
  );
}

describe('cumulativeAverage', () => {
  test('partial 1 averages the nine grades of that partial', () => {
    assert.equal(cumulativeAverage(sameEverySubject([88]), 1), 88);
  });

  test('partial 2 averages the 18 grades up to it', () => {
    assert.equal(cumulativeAverage(sameEverySubject([80, 90]), 2), 85);
  });

  test('ignores the partials after the chosen one', () => {
    assert.equal(cumulativeAverage(sameEverySubject([80, 90, 10, 10]), 2), 85);
  });

  test('rounds once, and half goes up', () => {
    // 17 grades of 91 and one of 90 → 90.94 → 91
    const grades = sameEverySubject([91, 91]);
    grades.math.p2 = 90;
    assert.equal(cumulativeAverage(grades, 2), 91);
    // 9 grades of 90 and 9 of 91 → 90.5 → 91
    assert.equal(cumulativeAverage(sameEverySubject([90, 91]), 2), 91);
  });

  test('is null if any grade up to that partial is missing', () => {
    const grades = sameEverySubject([90, 90]);
    delete grades.science.p2;
    assert.equal(cumulativeAverage(grades, 2), null);
    assert.equal(cumulativeAverage(grades, 1), 90);
  });

  test('is null if the student has no grades', () => {
    assert.equal(cumulativeAverage(undefined, 1), null);
  });
});

describe('honorRoll', () => {
  const students = [
    { id: 'a', name: 'Ana' },
    { id: 'b', name: 'Beto' },
    { id: 'c', name: 'Carla' },
    { id: 'd', name: 'Dani' },
  ];

  test('keeps students with 91 or more, best first, then by name', () => {
    const grades = {
      a: sameEverySubject([91]),
      b: sameEverySubject([95]),
      c: sameEverySubject([90]),
      d: sameEverySubject([91]),
    };
    const { honored } = honorRoll(students, grades, 1);
    assert.deepEqual(honored, [
      { id: 'b', name: 'Beto', average: 95 },
      { id: 'a', name: 'Ana', average: 91 },
      { id: 'd', name: 'Dani', average: 91 },
    ]);
  });

  test('counts students with a missing grade apart', () => {
    const grades = { a: sameEverySubject([95]) };
    const result = honorRoll(students, grades, 1);
    assert.equal(result.honored.length, 1);
    assert.equal(result.missing, 3);
  });
});

describe('subjectCumulativeAverage', () => {
  const grades = { science: { p1: 65, p2: 75, p3: 10 } };

  test('averages one subject up to the chosen partial', () => {
    assert.equal(subjectCumulativeAverage(grades, 'science', 2), 70);
  });

  test('half goes up', () => {
    assert.equal(
      subjectCumulativeAverage({ math: { p1: 69, p2: 70 } }, 'math', 2),
      70,
    );
  });

  test('is null if a partial is missing', () => {
    assert.equal(subjectCumulativeAverage(grades, 'science', 4), null);
    assert.equal(subjectCumulativeAverage(grades, 'math', 1), null);
  });
});

describe('failingList', () => {
  const students = [
    { id: 'a', name: 'Ana' },
    { id: 'b', name: 'Beto' },
    { id: 'c', name: 'Carla' },
    { id: 'd', name: 'Dani' },
  ];
  /** Passing grades in every subject, then some subjects replaced. */
  const withFailing = (/** @type {Record<string, number>} */ failing) => {
    const grades = sameEverySubject([80]);
    for (const [subject, grade] of Object.entries(failing)) {
      grades[subject] = { p1: grade };
    }
    return grades;
  };

  test('lists the failing subjects, most failing first, then by name', () => {
    const grades = {
      a: withFailing({ math: 69 }),
      b: withFailing({ math: 50, science: 60 }),
      c: withFailing({}),
      d: withFailing({ arts: 40 }),
    };
    const { failing } = failingList(students, grades, 1);
    assert.deepEqual(failing, [
      { id: 'b', name: 'Beto', subjects: ['math', 'science'] },
      { id: 'a', name: 'Ana', subjects: ['math'] },
      { id: 'd', name: 'Dani', subjects: ['arts'] },
    ]);
  });

  test('70 passes', () => {
    const grades = { a: withFailing({ math: 70 }) };
    assert.deepEqual(failingList(students, grades, 1).failing, []);
  });

  test('counts students with a missing grade apart', () => {
    const grades = { a: withFailing({ math: 50 }) };
    const result = failingList(students, grades, 1);
    assert.equal(result.failing.length, 1);
    assert.equal(result.missing, 3);
  });
});
