import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

// Exercise 1.13: the volume of a box that measures a number × b × b
const exercise = CLASSES[5].exercises.find(({ number }) => number === 13);
const letters = ['p', 'n', 'b', 't'];
const numbers = { letters, length: 20, height: 3 };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);

test('volume: the three measures of the drawn box are multiplied', () => {
  const { answer, options, mustBeRight, illustration } = ask(0);
  assert.ok(hasPractice(exercise));
  assert.equal(answer, '20p<sup>2</sup>');
  assert.equal(mustBeRight, true);
  assert.deepEqual(illustration, {
    name: 'rectangular-box',
    length: 20,
    letter: 'p',
  });
  // Only two measures, p × p taken as 2p, and the number at the end
  for (const mistake of ['20p', '40p', 'p<sup>2</sup>20']) {
    assert.ok(options.includes(mistake));
  }
});

test('volume: the unit of three measures in cm is cm cubed', () => {
  const { answer, options, mustBeRight } = ask(1);
  assert.equal(answer, 'cm<sup>3</sup>');
  assert.equal(mustBeRight, true);
  assert.deepEqual([...options].sort(), [
    'cm',
    'cm<sup>2</sup>',
    'cm<sup>3</sup>',
  ]);
});

test('volume: the last one has no drawing and orders the letters', () => {
  const { answer, options, hint, illustration, prompt } = ask(2);
  assert.equal(answer, '3np');
  assert.ok(prompt.includes('p metros de largo'));
  assert.ok(options.includes('p + n + 3'));
  assert.ok(options.includes('np3'));
  assert.equal(hint, undefined);
  assert.equal(illustration, undefined);
});

test('volume: the length and the height change from one try to another', () => {
  const other = { letters, length: 30, height: 5 };
  const box = fillTemplate(exercise.practiceTemplate, other, 0);
  assert.equal(box.answer, '30p<sup>2</sup>');
  assert.deepEqual(box.illustration, {
    name: 'rectangular-box',
    length: 30,
    letter: 'p',
  });
  const pile = fillTemplate(exercise.practiceTemplate, other, 2);
  assert.equal(pile.answer, '5np');
});
