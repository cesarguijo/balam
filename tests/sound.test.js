import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { fillPitches, notesOf } from '../public/js/sound.js';

describe('notesOf', () => {
  test('gives each note its vibrations per second and when it starts', () => {
    const [first, second] = notesOf('right');
    assert.equal(first.start, 0);
    assert.ok(second.start > 0);
    // Do and sol: three halves
    assert.equal(second.frequency / first.frequency, 3 / 2);
  });

  test('the last note rings longer, so the sound feels finished', () => {
    const [first, last] = notesOf('right');
    assert.ok(last.fade > first.fade);
  });

  test('a full task ends in the high do', () => {
    const notes = notesOf('task');
    assert.equal(notes.length, 4);
    assert.equal(notes[3].frequency / notes[0].frequency, 2);
  });

  test('a full ring ends in one high do', () => {
    const [ding, ...rest] = notesOf('full');
    assert.equal(rest.length, 0);
    assert.equal(ding.frequency / notesOf('right')[0].frequency, 2);
  });

  test('a wrong answer is a single note', () => {
    assert.equal(notesOf('notYet').length, 1);
  });
});

describe('fillPitches', () => {
  test('goes from do to the high do as a ring fills from empty to full', () => {
    const { start, end } = fillPitches(0, 100);
    assert.equal(end / start, 2);
  });

  test('each part starts where the one before ended', () => {
    assert.equal(fillPitches(0, 50).end, fillPitches(50, 100).start);
  });
});
