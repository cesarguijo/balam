import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate, items } = CLASSES[6].exercises[1];
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 5, i),
);

test('crossing: a drawn example, two arrows, why, then calculate', () => {
  assert.deepEqual(
    steps.map(({ answer }) => answer),
    [
      '-3',
      '-4,1',
      '-4,6',
      'Negativo: 3 pasos no alcanzan para pasar el 0.',
      '-4',
      '+5',
    ],
  );
});

test('crossing: the questions the next one depends on must be right', () => {
  assert.deepEqual(
    steps.map(({ mustBeRight }) => Boolean(mustBeRight)),
    [true, true, false, true, false, false],
  );
});

test('crossing: the options are different and hold the answer', () => {
  for (const { options, answer } of steps) {
    if (!options) continue;
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(String(answer)));
  }
});

test('crossing: it uses other numbers than the homework', () => {
  for (const { numbers } of practiceTemplate.cases) {
    const [first, second] = numbers;
    assert.ok(!items.includes(`${first} + ${second}`));
  }
});

test('crossing: no blank is left', () => {
  assert.doesNotMatch(JSON.stringify(steps), /\{\w+\}/);
});
