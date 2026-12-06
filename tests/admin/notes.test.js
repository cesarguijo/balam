import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  dayText,
  formatNoteDay,
  newNote,
  newestFirst,
} from '../../public/admin/js/notes.js';

describe('newNote', () => {
  test('makes a note with an id that starts with the student and the day', () => {
    assert.deepEqual(
      newNote({
        studentId: 'child-1',
        day: '2027-03-02',
        text: 'Empujó a Luis en la fila',
        random: 'x7',
      }),
      {
        id: 'child-1:2027-03-02:x7',
        studentId: 'child-1',
        day: '2027-03-02',
        text: 'Empujó a Luis en la fila',
      },
    );
  });

  test('removes the spaces around the text', () => {
    const note = newNote({
      studentId: 'a',
      day: '2027-03-02',
      text: '  Ayudó a un compañero \n',
      random: 'x',
    });
    assert.equal(note?.text, 'Ayudó a un compañero');
  });

  test('gives null when the text is empty', () => {
    const input = { studentId: 'a', day: '2027-03-02', random: 'x' };
    assert.equal(newNote({ ...input, text: '   ' }), null);
  });

  test('gives null when the day is not a day', () => {
    const input = { studentId: 'a', text: 'Algo', random: 'x' };
    assert.equal(newNote({ ...input, day: 'ayer' }), null);
  });
});

describe('newestFirst', () => {
  const notes = [
    { id: '1', studentId: 'a', day: '2027-03-01', text: 'uno' },
    { id: '2', studentId: 'a', day: '2027-03-09', text: 'dos' },
  ];

  test('puts the newest day first', () => {
    assert.deepEqual(
      newestFirst(notes).map((note) => note.id),
      ['2', '1'],
    );
  });

  test('does not change the original list', () => {
    newestFirst(notes);
    assert.equal(notes[0].id, '1');
  });
});

describe('dayText', () => {
  test('writes the local day with two digits for month and day', () => {
    assert.equal(dayText(new Date(2027, 2, 2, 23, 30)), '2027-03-02');
  });
});

describe('formatNoteDay', () => {
  test('writes the day, the short month and the year', () => {
    assert.equal(formatNoteDay('2026-12-04'), '4 dic 2026');
  });

  test('does not add a zero to one-digit days', () => {
    assert.equal(formatNoteDay('2026-11-01'), '1 nov 2026');
  });
});

describe('newNote with a day that does not exist', () => {
  test('returns null for 31 February', () => {
    assert.equal(
      newNote({ studentId: 'a', day: '2026-02-31', text: 'x', random: 'r1' }),
      null,
    );
  });
});
