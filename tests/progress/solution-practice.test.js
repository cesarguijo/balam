import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';
import {
  balanceTilt,
  fillTemplate,
} from '../../public/progress/js/practice.js';

const template = CLASSES[0].exercises[0].practiceTemplate;
const numbers = { value: 4, times: 3, number: 2, gap: 5, yes: true };

test('the balance leans to the heavier side', () => {
  assert.equal(balanceTilt(7, 10), 1);
  assert.equal(balanceTilt(13, 10), -1);
  assert.equal(balanceTilt(10, 10), 0);
});

test('on the balance the answer is the value that levels it', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, '4');
  assert.deepEqual(question.balance, { times: 3, plus: 2, right: 14 });
});

test('computes the left side, with the digits mistake among the options', () => {
  const question = fillTemplate(template, numbers, 1);
  assert.equal(question.answer, '10');
  assert.ok(question.options.includes('32'));
});

test('x minus a bigger number is negative', () => {
  assert.equal(fillTemplate(template, numbers, 2).answer, 'Sí');
  const no = fillTemplate(template, { ...numbers, yes: false }, 2);
  assert.equal(no.answer, 'No');
  assert.match(no.solution, /−5/);
});

test('a number minus x', () => {
  assert.equal(fillTemplate(template, numbers, 3).answer, 'Sí');
  const no = fillTemplate(template, { ...numbers, yes: false }, 3);
  assert.equal(no.answer, 'No');
});

test('the equation never breaks in two lines', () => {
  const { prompt } = fillTemplate(template, numbers, 0);
  assert.match(prompt, /3x\u00a0\+\u00a02\u00a0=\u00a014/);
});
