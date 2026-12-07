import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  canClose,
  familiesToUpdate,
  studentsToClose,
} from '../scripts/close-year-plan.js';

const lastDay = '2027-10-30';
const pedro = { id: 'pedro', groupId: '7-1', enrolledOn: '2026-11-23' };
const oldRecord = { id: 'old', groupId: '7-1', enrolledOn: null };
const onLastDay = { id: 'last', groupId: '7-2', enrolledOn: lastDay };
const luis = { id: 'luis', groupId: '8-1', enrolledOn: '2027-12-01' };
const closed = { id: 'closed', groupId: null, enrolledOn: '2026-11-23' };

describe('canClose', () => {
  test('is false up to the last day', () => {
    assert.equal(canClose('2026-12-07', lastDay), false);
    assert.equal(canClose(lastDay, lastDay), false);
  });

  test('is true after it', () => {
    assert.equal(canClose('2027-10-31', lastDay), true);
  });
});

describe('studentsToClose', () => {
  test('takes the students of the year that ends', () => {
    assert.deepEqual(studentsToClose([pedro, oldRecord, onLastDay], lastDay), [
      pedro,
      oldRecord,
      onLastDay,
    ]);
  });

  test('skips those enrolled for the new year', () => {
    assert.deepEqual(studentsToClose([luis], lastDay), []);
  });

  test('skips those already closed', () => {
    assert.deepEqual(studentsToClose([closed], lastDay), []);
  });
});

describe('familiesToUpdate', () => {
  test('takes out the group of a child who is not enrolled', () => {
    const family = {
      id: 'f',
      children: [{ id: 'pedro', groupId: '7-1' }],
      groupIds: ['7-1'],
    };
    assert.deepEqual(familiesToUpdate([family], [pedro], lastDay), [
      { id: 'f', groupIds: [] },
    ]);
  });

  test('keeps the group of a sibling enrolled for the new year', () => {
    const family = {
      id: 'f',
      children: [
        { id: 'pedro', groupId: '7-1' },
        { id: 'luis', groupId: '8-1' },
      ],
      groupIds: ['7-1', '8-1'],
    };
    assert.deepEqual(familiesToUpdate([family], [pedro, luis], lastDay), [
      { id: 'f', groupIds: ['8-1'] },
    ]);
  });

  test('keeps a group that an old and a new sibling share', () => {
    const family = {
      id: 'f',
      children: [
        { id: 'pedro', groupId: '7-1' },
        { id: 'sister', groupId: '7-1' },
      ],
      groupIds: ['7-1'],
    };
    const sister = { id: 'sister', groupId: '7-1', enrolledOn: '2027-12-01' };
    assert.deepEqual(familiesToUpdate([family], [pedro, sister], lastDay), []);
  });

  test('changes nothing the second time', () => {
    const family = {
      id: 'f',
      children: [{ id: 'closed', groupId: '7-1' }],
      groupIds: [],
    };
    assert.deepEqual(familiesToUpdate([family], [closed], lastDay), []);
  });
});
