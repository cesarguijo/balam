import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

// Exercise 1.12: the perimeter of a regular pentagon with side "y"
const exercise = CLASSES[5].exercises.find(({ number }) => number === 12);
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);

test('perimeter: first the child counts the equal sides', () => {
  const { answer, options, mustBeRight, illustration } = ask(0);
  assert.ok(hasPractice(exercise));
  assert.equal(answer, '5');
  assert.deepEqual([...options].sort(), ['4', '5', '6']);
  assert.equal(mustBeRight, true);
  assert.deepEqual(illustration, {
    name: 'regular-polygon',
    sides: 5,
    letter: 'n',
  });
});

test('perimeter: the sides are added, not multiplied together', () => {
  const { answer, options, ifWrong } = ask(1);
  assert.equal(answer, '5n');
  for (const mistake of ['n<sup>5</sup>', '5 + n', 'n5']) {
    assert.ok(options.includes(mistake));
  }
  assert.ok(ifWrong?.includes('n × n × n × n × n'));
});

test('perimeter: the last one has no drawing and no hint', () => {
  const { answer, hint, illustration } = ask(2);
  assert.equal(answer, '6p');
  assert.equal(hint, undefined);
  assert.equal(illustration, undefined);
});
