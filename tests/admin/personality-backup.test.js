import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBackup,
  onlyMissing,
  readBackup,
} from '../../public/admin/js/personality-backup.js';

const TAG = {
  id: 'child-1:g7-c001',
  studentId: 'child-1',
  partial: 1,
  classId: 'g7-c001',
  tag: 'MB',
};
const NOTE = {
  id: 'child-1:2027-03-02:x7',
  studentId: 'child-1',
  day: '2027-03-02',
  text: 'Empujó a Luis en la fila',
};

describe('backup file', () => {
  test('gives back what was saved', () => {
    const text = buildBackup({ tags: [TAG], notes: [NOTE] });
    assert.deepEqual(readBackup(text), { tags: [TAG], notes: [NOTE] });
  });

  test('refuses text that is not JSON', () => {
    assert.throws(() => readBackup('hola'), /not a Balam personality backup/);
  });

  test('refuses a file of another kind, such as the photo backup', () => {
    const photos = JSON.stringify({ kind: 'balam-photos', photos: {} });
    assert.throws(() => readBackup(photos), /not a Balam personality backup/);
  });

  test('skips a tag that is not B, MB or S', () => {
    const text = buildBackup({ tags: [{ ...TAG, tag: 'X' }, TAG], notes: [] });
    assert.deepEqual(readBackup(text).tags, [TAG]);
  });

  test('skips a tag of a partial that does not exist', () => {
    const text = buildBackup({ tags: [{ ...TAG, partial: 5 }], notes: [] });
    assert.deepEqual(readBackup(text).tags, []);
  });

  test('skips a note with no text or a wrong day', () => {
    const text = buildBackup({
      tags: [],
      notes: [{ ...NOTE, text: '' }, { ...NOTE, day: 'ayer' }, NOTE],
    });
    assert.deepEqual(readBackup(text).notes, [NOTE]);
  });
});

describe('onlyMissing', () => {
  test('keeps only the items with an id the phone does not have', () => {
    const other = { ...NOTE, id: 'child-2:2027-03-03:y1' };
    assert.deepEqual(onlyMissing([NOTE], [NOTE, other]), [other]);
  });

  test('gives nothing when the phone has everything', () => {
    assert.deepEqual(onlyMissing([NOTE], [NOTE]), []);
  });
});
