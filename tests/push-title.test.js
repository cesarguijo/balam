import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { groupLabel, pushTitle } from '../public/js/push-title.js';

/**
 * @typedef {object} GroupLabelInput
 * @property {string[]} groupIds - The groups the notice is for.
 * @property {boolean} toAll - `true` if it goes to every group.
 */

describe('groupLabel', () => {
  /** @type {TestCase<GroupLabelInput, string>[]} */
  const cases = [
    {
      testName: 'one group shows grade and section',
      input: { groupIds: ['7-1'], toAll: false },
      expectedOutput: 'Séptimo 1',
    },
    {
      testName: 'both sections of one grade show only the grade',
      input: { groupIds: ['8-1', '8-2'], toAll: false },
      expectedOutput: 'Octavo',
    },
    {
      testName: 'a notice for every group shows the whole cycle',
      input: { groupIds: ['7-1', '7-2', '8-1', '9-1'], toAll: true },
      expectedOutput: 'Tercer ciclo',
    },
    {
      testName: 'groups of different grades show no label',
      input: { groupIds: ['7-1', '9-2'], toAll: false },
      expectedOutput: '',
    },
    {
      testName: 'an unknown grade shows no label',
      input: { groupIds: ['4-1'], toAll: false },
      expectedOutput: '',
    },
    {
      testName: 'no groups shows no label',
      input: { groupIds: [], toAll: false },
      expectedOutput: '',
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(groupLabel(input.groupIds, input.toAll), expectedOutput);
    });
  });
});

describe('pushTitle', () => {
  test('puts the group before the notice title', () => {
    assert.equal(
      pushTitle('Horario de salida', ['9-1'], false),
      'Noveno 1 · Horario de salida',
    );
  });

  test('leaves the notice title alone when there is no label', () => {
    assert.equal(
      pushTitle('Horario de salida', ['7-1', '8-2'], false),
      'Horario de salida',
    );
  });
});
