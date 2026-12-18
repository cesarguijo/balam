import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  familyGradesToLoad,
  teacherGradesToLoad,
} from '../public/js/lessons/grades-to-load.js';

describe('familyGradesToLoad', () => {
  const cases = [
    {
      name: 'Luis, in 8-1 and on a class of 7th grade, loads 7 and 8',
      children: [{ currentClassId: 'g7-c059', groupId: '8-1' }],
      expected: [7, 8],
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
      name: 'siblings share grades without repeating them',
      children: [
        { currentClassId: 'g7-c059', groupId: '8-1' },
        { currentClassId: 'g7-c001', groupId: '7-2' },
      ],
      expected: [7, 8],
    },
    {
      name: 'a child 2 grades behind also loads the grade in between',
      children: [{ currentClassId: 'g7-c100', groupId: '9-1' }],
      expected: [7, 8, 9],
    },
    {
      name: 'a child with no current class loads the grade of the group',
      children: [{ currentClassId: null, groupId: '8-1' }],
      expected: [8],
    },
  ];

  for (const { name, children, expected } of cases) {
    test(name, () => {
      assert.deepEqual(familyGradesToLoad(children), expected);
    });
  }
});

describe('teacherGradesToLoad', () => {
  test('loads the grades of the groups, sorted and without repeats', () => {
    assert.deepEqual(teacherGradesToLoad(['9-1', '7-2', '7-1']), [7, 9]);
  });

  test('with no groups there is nothing to load', () => {
    assert.deepEqual(teacherGradesToLoad([]), []);
  });
});
