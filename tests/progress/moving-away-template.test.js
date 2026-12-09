import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate, items } = CLASSES[6].exercises[2];
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 5, i),
);
/** The operation of a case, as the book writes it. */
const written = ([first, second]) =>
  `${first} ${second < 0 ? '-' : '+'} ${Math.abs(second)}`;

test('2.14: a drawn example, one arrow, why, calculate, and compare with +', () => {
  assert.deepEqual(
    steps.map(({ answer }) => answer),
    [
      '-5',
      '-4,-2',
      'Negativo: empiezas en un negativo y retrocedes todavía más.',
      '-13',
      '-3',
      '-12',
    ],
  );
});

test('2.14: a subtraction is written with its minus', () => {
  assert.match(steps[0].prompt, /-2\s-\s3/);
  assert.doesNotMatch(steps[0].prompt, /\+\s-3/);
});

test('2.14: it uses other numbers than the homework', () => {
  for (const { numbers } of practiceTemplate.cases) {
    assert.ok(!items.includes(written(numbers)));
  }
});

test('2.14: no blank is left', () => {
  assert.doesNotMatch(JSON.stringify(steps), /\{\w+\}/);
});
