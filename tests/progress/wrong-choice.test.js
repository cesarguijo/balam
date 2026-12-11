import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wrongChoice } from '../../public/progress/js/practice.js';

const question = { prompt: '', answer: '+6', options: ['+6', '−6', '−7'] };

test('wrong choice: the option picked by mistake', () => {
  assert.equal(wrongChoice(question, '−6'), '−6');
});

test('wrong choice: nothing when the answer is right', () => {
  assert.equal(wrongChoice(question, '+6'), '');
});

test('wrong choice: nothing for answers that are not options', () => {
  assert.equal(wrongChoice({ prompt: '', answer: -1.5 }, 2), '');
  assert.equal(wrongChoice(question, '3'), '');
});
