import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { notesOf } from '../public/js/sound.js';

describe('notesOf', () => {
  test('gives each note its vibrations per second and when it starts', () => {
    const [first, second] = notesOf('right');
    assert.equal(first.start, 0);
    assert.ok(second.start > 0);
    // Do and sol: three halves
    assert.equal(second.frequency / first.frequency, 3 / 2);
  });

  test('a full task ends in the high do', () => {
    const notes = notesOf('task');
    assert.equal(notes.length, 4);
    assert.equal(notes[3].frequency / notes[0].frequency, 2);
  });

  test('a wrong answer is a single note', () => {
    assert.equal(notesOf('notYet').length, 1);
  });
});
