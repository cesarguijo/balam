import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

const [, exercise] = CLASSES[0].exercises;

test('2.2 of class 71 shows a solved example with other numbers and letters', () => {
  const { lines, segment } = exercise.notebookExample;
  assert.equal(lines.at(-1), 'JK\u00a0=\u00a08');
  assert.equal(segment.whole - segment.known, 8);
  // The homework is FG in FH, with 9 and 2
  assert.doesNotMatch(lines.join(' '), /[FGH]|\b[927]\b/);
  assert.ok(exercise.keyIdea && exercise.workedExample.text);
});
