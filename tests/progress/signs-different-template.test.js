import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

// Exercise 2 of class 2: different signs, with one same-sign product mixed in
const { practiceTemplate, items } = CLASSES[1].exercises[1];
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 0, i),
);
// Non-breaking spaces as normal ones, to read the test
const plain = (text) => String(text).replaceAll(' ', ' ');

test('signs (different): the line, the law, then the numbers', () => {
  assert.deepEqual(
    steps.map(({ answer }) => plain(answer)),
    [
      'En el Oeste (-)', // East and before
      'En el Oeste (-)', // West and after
      '(+) × (-) = (-)',
      '(-)',
      '-12',
      '-10',
      '+14', // same signs, mixed in on purpose
    ],
  );
});

test('signs (different): the line questions must be right to go on', () => {
  assert.ok(practiceTemplate.cases[0].mustBeRight);
  assert.ok(practiceTemplate.cases[2].mustBeRight);
});

test('signs (different): the options differ and include the answer', () => {
  for (const { options, answer } of steps) {
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
});

test('signs (different): each law option keeps its words when they turn', () => {
  for (const turn of [0, 1, 2]) {
    const law = fillTemplate(practiceTemplate, turn, 2);
    const right = law.options.indexOf(law.answer);
    assert.deepEqual(law.optionWords[right], ['Este', 'antes', 'Oeste']);
  }
});

test('signs (different): the numbers are not the ones of the task', () => {
  const written = items.map((item) => item.replace(/[^\d()+\-×]/g, ''));
  for (const { numbers } of practiceTemplate.cases.filter((c) => c.numbers)) {
    const [a, b] = numbers;
    const sign = (n) => (n < 0 ? '-' : '+');
    const text = `(${sign(a)}${Math.abs(a)})×(${sign(b)}${Math.abs(b)})`;
    assert.ok(!written.includes(text), `${text} is in the task`);
  }
});
