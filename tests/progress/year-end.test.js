import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classesUpTo,
  classIdsBefore,
  classIdsBeforeClass,
  pathPositionOf,
  yearEndOfGrade,
} from '../../public/progress/js/year-end.js';

describe('yearEndOfGrade', () => {
  const cases = [
    { grade: 7, expected: 115 },
    { grade: 8, expected: 233 },
    { grade: 9, expected: 358 },
  ];

  for (const { grade, expected } of cases) {
    test(`grade ${grade} ends at class ${expected}`, () => {
      assert.equal(yearEndOfGrade(grade), expected);
    });
  }
});

describe('pathPositionOf', () => {
  const cases = [
    { id: 'g7-c001', expected: 1 },
    { id: 'g7-c115', expected: 115 },
    { id: 'g8-c005', expected: 120 },
    { id: 'g9-c001-e2-b', expected: 234 },
  ];

  for (const { id, expected } of cases) {
    test(`${id} is class ${expected} of the path`, () => {
      assert.equal(pathPositionOf(id), expected);
    });
  }
});

describe('classesUpTo', () => {
  // 7th grade is not complete: g7-c003 to g7-c115 have no lesson yet
  const classes = [{ id: 'g7-c001' }, { id: 'g7-c002' }, { id: 'g8-c001' }];

  test('takes the position from the id, not from the place in the list', () => {
    // g8-c001 is at position 116, not 3
    assert.equal(classesUpTo(classes, 115).length, 2);
    assert.equal(classesUpTo(classes, 116).length, 3);
  });
});

describe('classIdsBeforeClass', () => {
  test('counts the earlier grades and the earlier classes of its grade', () => {
    const ids = classIdsBeforeClass('g8-c003');
    assert.equal(ids.length, 117);
    assert.deepEqual(ids.slice(-3), ['g7-c115', 'g8-c001', 'g8-c002']);
  });
});

describe('classIdsBefore', () => {
  test('is empty for 7th grade: nothing comes before it', () => {
    assert.deepEqual(classIdsBefore(7), []);
  });

  test('is empty for a grade without a Balam path, e.g. 5th or 10th', () => {
    assert.deepEqual(classIdsBefore(5), []);
    assert.deepEqual(classIdsBefore(10), []);
  });

  test('gives every class of 7th grade for 8th grade', () => {
    const ids = classIdsBefore(8);
    assert.equal(ids.length, 115);
    assert.equal(ids[0], 'g7-c001');
    assert.equal(ids.at(-1), 'g7-c115');
  });

  test('gives the classes of 7th and 8th grade for 9th grade, in order', () => {
    const ids = classIdsBefore(9);
    assert.equal(ids.length, 233);
    assert.equal(ids[115], 'g8-c001');
    assert.equal(ids.at(-1), 'g8-c118');
  });
});
