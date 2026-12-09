import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const exercises = CLASSES.flatMap((lessonClass) => lessonClass.exercises);
/** A line as it is read, without the highlights. */
const read = (line) => line.replace(/<[^>]*>/g, '');

test('2.3, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13 and 2.14 show how to write it, with other numbers', () => {
  for (const number of [3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
    const { notebookExample, items } = exercises.find(
      (e) => e.number === number,
    );

    assert.ok(notebookExample, `exercise ${number} has no example`);
    const given = notebookExample
      .flat()
      .some((line) => items.includes(read(line)));
    assert.ok(!given, `exercise ${number} gives an answer`);
  }
});
