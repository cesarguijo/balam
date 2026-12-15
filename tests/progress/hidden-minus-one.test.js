import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// Exercise 1.15 (ADR 0137), item c: 9x + 20 = 10x + 17 ends in −x = −3
const itemC = { a: 9, b: 20, c: 10, d: 17 };
const template = {
  type: 'transposition-full',
  cases: ['x', 'solve'].map((step) => ({
    step,
    prompt: '{equation}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: 'wrong',
    ifRight: '{finish}',
    solution: 'solution',
  })),
};

// Hard spaces are shown as plain ones, so the lines can be read here
const plain = (text) =>
  String(text)
    .replaceAll('\u00a0', ' ')
    .replace(/<span class="notebook__label">.*?<\/span>/g, '');

test('−x = −3 shows the hidden −1 before dividing', () => {
  const question = fillTemplate(template, itemC, 1);
  assert.equal(plain(question.ifRight), '−1x = −3 → x = −3 ÷ (−1) = 3');
  assert.deepEqual(question.notebook?.map(plain).slice(2), [
    '−x = −3',
    '−1x = −3',
    'x = −3 ÷ (−1)',
    'x = 3',
  ]);
});

test('when the child chooses x, the −1x line is already in the notebook', () => {
  const question = fillTemplate(template, itemC, 0);
  assert.deepEqual(question.notebook?.map(plain).slice(2), [
    '−x = −3',
    '−1x = −3',
    'x = −3 ÷ (−1)',
    'x = 3',
  ]);
});
