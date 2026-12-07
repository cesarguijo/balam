import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { ageOn, ageReport, groupByGrade } from '../../public/admin/js/age-report.js';

describe('ageOn', () => {
  test('counts the year once the birthday has passed', () => {
    assert.equal(ageOn('2013-05-20', '2026-12-06'), 13);
  });

  test('does not count it the day before the birthday', () => {
    assert.equal(ageOn('2013-05-20', '2026-05-19'), 12);
  });

  test('counts it on the birthday itself', () => {
    assert.equal(ageOn('2013-05-20', '2026-05-20'), 13);
  });
});

describe('ageReport', () => {
  const today = '2026-12-06';

  test('counts girls and boys of the same grade and age in one row', () => {
    const report = ageReport(
      [
        { groupId: '7-1', sex: 'F', birthDate: '2014-01-10' },
        { groupId: '7-2', sex: 'M', birthDate: '2014-03-10' },
        { groupId: '7-1', sex: 'F', birthDate: '2014-02-10' },
      ],
      today,
    );
    assert.deepEqual(report.rows, [{ grade: 7, age: 12, girls: 2, boys: 1 }]);
    assert.equal(report.girls, 2);
    assert.equal(report.boys, 1);
  });

  test('sorts by grade, then by age', () => {
    const report = ageReport(
      [
        { groupId: '8-1', sex: 'M', birthDate: '2013-01-10' },
        { groupId: '7-1', sex: 'M', birthDate: '2013-01-10' },
        { groupId: '7-1', sex: 'F', birthDate: '2014-01-10' },
      ],
      today,
    );
    assert.deepEqual(
      report.rows.map((row) => [row.grade, row.age]),
      [
        [7, 12],
        [7, 13],
        [8, 13],
      ],
    );
  });

  test('leaves out students without sex or birth date and counts them', () => {
    const report = ageReport(
      [
        { groupId: '7-1', sex: null, birthDate: '2014-01-10' },
        { groupId: '7-1', sex: 'F', birthDate: null },
        { groupId: '7-1', sex: 'M', birthDate: '2014-01-10' },
      ],
      today,
    );
    assert.equal(report.rows.length, 1);
    assert.equal(report.incomplete, 2);
  });

  test('gives an empty table when there are no students', () => {
    assert.deepEqual(ageReport([], today), {
      rows: [],
      girls: 0,
      boys: 0,
      incomplete: 0,
    });
  });
});

describe('groupByGrade', () => {
  test('puts the rows of each grade together, keeping their order', () => {
    const first = { grade: 7, age: 12, girls: 1, boys: 0 };
    const second = { grade: 7, age: 13, girls: 0, boys: 1 };
    const third = { grade: 8, age: 13, girls: 1, boys: 1 };
    assert.deepEqual(groupByGrade([first, second, third]), [
      { grade: 7, rows: [first, second] },
      { grade: 8, rows: [third] },
    ]);
  });

  test('gives no grades when there are no rows', () => {
    assert.deepEqual(groupByGrade([]), []);
  });
});
