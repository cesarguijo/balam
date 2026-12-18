import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  earliestOpenClass,
  familyGradesToLoad,
  gradeOfFrontier,
  groupGradesToLoad,
  reEnrollGradesToLoad,
  teacherGroupGradesToLoad,
} from '../public/js/lessons/grades-to-load.js';

describe('earliestOpenClass', () => {
  /** A progress with nothing done, plus the given fields. */
  const progressWith = (fields) => ({
    reviewedUpTo: null,
    wrongExercises: [],
    ...fields,
  });

  test('a new child, with nothing reviewed, has none', () => {
    assert.equal(earliestOpenClass(progressWith({})), null);
  });

  test('without a progress on the phone there is none', () => {
    assert.equal(earliestOpenClass(null), null);
  });

  test('gives the class of the last reviewed point', () => {
    const progress = progressWith({ reviewedUpTo: 'g8-c003-e2-b' });
    assert.equal(earliestOpenClass(progress), 'g8-c003');
  });

  test('a wrong point of an earlier grade comes first', () => {
    const progress = progressWith({
      reviewedUpTo: 'g8-c003',
      wrongExercises: ['g7-c110-e1'],
    });
    assert.equal(earliestOpenClass(progress), 'g7-c110');
  });

  test('a class not done counts too', () => {
    const progress = progressWith({
      reviewedUpTo: 'g8-c003',
      notDone: ['g8-c001'],
    });
    assert.equal(earliestOpenClass(progress), 'g8-c001');
  });
});

describe('familyGradesToLoad', () => {
  const cases = [
    {
      name: 'Luis, in 8-1 and on a class of 7th grade, loads only 7',
      children: [{ currentClassId: 'g7-c059', groupId: '8-1' }],
      expected: [7],
    },
    {
      name: 'Ana, in 9-1 and on a class of 9th grade, loads only 9',
      children: [{ currentClassId: 'g9-c001', groupId: '9-1' }],
      expected: [9],
    },
    {
      name: 'Sara, in 7-2, loads only 7',
      children: [{ currentClassId: 'g7-c001', groupId: '7-2' }],
      expected: [7],
    },
    {
      name: 'a child who finished 7th grade loads 8th, the path changes',
      children: [{ currentClassId: 'g7-c115', groupId: '8-1' }],
      expected: [8],
    },
    {
      name: 'a child with no current class loads the grade of the group',
      children: [{ currentClassId: null, groupId: '8-1' }],
      expected: [8],
    },
    {
      name: 'siblings in different grades load each their own',
      children: [
        { currentClassId: 'g7-c059', groupId: '8-1' },
        { currentClassId: 'g8-c003', groupId: '8-1' },
      ],
      expected: [7, 8],
    },
  ];

  for (const { name, children, expected } of cases) {
    test(name, () => {
      assert.deepEqual(familyGradesToLoad(children), expected);
    });
  }
});

describe('teacherGroupGradesToLoad', () => {
  /** A progress with nothing done, plus the given fields. */
  const progressWith = (fields) => ({
    reviewedUpTo: null,
    wrongExercises: [],
    ...fields,
  });

  test('loads only the grade of the group if nobody is behind', () => {
    const progresses = [progressWith({ reviewedUpTo: 'g8-c003' })];
    assert.deepEqual(teacherGroupGradesToLoad('8-1', progresses), [8]);
  });

  test('adds the grade a student is still working on (Luis)', () => {
    const progresses = [
      progressWith({ reviewedUpTo: 'g7-c059' }),
      progressWith({}),
    ];
    assert.deepEqual(teacherGroupGradesToLoad('8-1', progresses), [7, 8]);
  });

  test('adds the grade of a wrong item left behind', () => {
    const progress = progressWith({
      reviewedUpTo: 'g8-c003',
      wrongExercises: ['g7-c020-e1-a'],
    });
    assert.deepEqual(teacherGroupGradesToLoad('8-1', [progress]), [7, 8]);
  });

  test('leaves no gap between grades', () => {
    const progresses = [progressWith({ reviewedUpTo: 'g7-c059' })];
    assert.deepEqual(teacherGroupGradesToLoad('9-1', progresses), [7, 8, 9]);
  });

  test('a group with no students loads its grade', () => {
    assert.deepEqual(teacherGroupGradesToLoad('7-1', []), [7]);
  });
});

describe('gradeOfFrontier', () => {
  test('a class in the middle of its grade is that grade', () => {
    assert.equal(gradeOfFrontier('g7-c059-e1-a'), 7);
  });

  test('the last class of 7th grade is already 8th', () => {
    assert.equal(gradeOfFrontier('g7-c115'), 8);
    assert.equal(gradeOfFrontier('g7-c115-e2-b'), 8);
  });

  test('the last class of 9th grade stays 9th: there is no 10th', () => {
    assert.equal(gradeOfFrontier('g9-c125'), 9);
  });
});

describe('groupGradesToLoad', () => {
  test('a group where everyone is in its grade loads only that grade', () => {
    assert.deepEqual(groupGradesToLoad('8-1', ['g8-c003-e1-b', null]), [8]);
  });

  test('a student still on 7th grade (Luis) adds 7th grade', () => {
    assert.deepEqual(groupGradesToLoad('8-1', ['g8-c003', 'g7-c059']), [7, 8]);
  });

  test('a group with no students still loads its grade', () => {
    assert.deepEqual(groupGradesToLoad('9-1', []), [9]);
  });
});

describe('reEnrollGradesToLoad', () => {
  test('from 7-1 it adds 8th grade, the new year (Luis)', () => {
    const record = { groupId: '7-1', reviewedUpTo: 'g7-c059-e1-a' };
    assert.deepEqual(reEnrollGradesToLoad(record), [7, 8]);
  });

  test('a student of 8-1 still on 7th grade loads 7, 8 and 9', () => {
    const record = { groupId: '8-1', reviewedUpTo: 'g7-c100' };
    assert.deepEqual(reEnrollGradesToLoad(record), [7, 8, 9]);
  });

  test('9th grade is the last one: nothing after it', () => {
    const record = { groupId: '9-1', reviewedUpTo: 'g9-c010' };
    assert.deepEqual(reEnrollGradesToLoad(record), [9]);
  });

  test('with nothing reviewed it starts at the grade of the group', () => {
    const record = { groupId: '8-1', reviewedUpTo: null };
    assert.deepEqual(reEnrollGradesToLoad(record), [8, 9]);
  });
});
