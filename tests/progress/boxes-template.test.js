import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  notebookLines,
  startPractice,
} from '../../public/progress/js/practice.js';

const sizes = { sizes: [4, 7, 5, 3] };

/** A template with one case. */
function templateOf(step, signs = ['-', '+', '+', '-']) {
  const texts = {
    prompt: '{operation}',
    ifRight: '{last} = {result}',
    solution: '{positives} = {positive}; {negatives} = {negative}',
  };
  return { type: 'boxes', cases: [{ step, signs, ...texts }] };
}

const fill = (step, numbers = sizes) =>
  fillTemplate(templateOf(step), numbers, 0);

test('count: only choose how many have that sign, without boxes', () => {
  const question = fill('count-negative');

  assert.equal(question.prompt, '(-4) + (+7) + (+5) + (-3)');
  assert.equal(question.answer, '2');
  assert.deepEqual(question.options, ['1', '2', '3']);
  assert.equal(question.input, undefined);
});

test('move-positive: only that box, and nothing else to answer', () => {
  const { boxes, answer } = fill('move-positive');

  assert.deepEqual(boxes.shown, ['positive']);
  assert.equal(boxes.move, 'positive');
  assert.deepEqual(boxes.steps, []);
  assert.equal(answer, 'done');
});

test('add: the boxes are filled, add each one', () => {
  const { boxes, answer } = fill('add');

  assert.equal(boxes.move, '');
  assert.equal(answer, '+12,-7');
});

test('total: the boxes are added, only the last sum is asked', () => {
  const { boxes, answer } = fill('total');

  assert.equal(boxes.hasTotals, true);
  assert.equal(answer, '+5');
  assert.deepEqual([...boxes.steps[0].options].sort(), ['+19', '+5', '-5']);
});

test('all: move every number and answer the three sums', () => {
  const question = fill('all');

  assert.equal(question.boxes.move, 'all');
  assert.equal(question.answer, '+12,-7,+5');
  assert.equal(question.ifRight, '(+12) + (-7) = +5');
  assert.equal(question.solution, '(+7) + (+5) = +12; (-4) + (-3) = -7');
});

test('a box that adds 1 has no 0 among the options', () => {
  const question = fillTemplate(
    templateOf('add', ['-', '+', '+']),
    { sizes: [1, 7, 5] },
    0,
  );

  assert.deepEqual([...question.boxes.steps[1].options].sort(), [
    '+1',
    '-1',
    '-2',
  ]);
});

test('boxes with the same size are changed, so the sum is never 0', () => {
  const { boxes } = fill('add', { sizes: [4, 5, 2, 3] });

  assert.deepEqual(boxes.numbers, [-4, 5, 2, -4]);
});

test('sameNumbers: every step works on the same operation', () => {
  const template = { ...templateOf('count-positive'), sameNumbers: true };
  template.cases.push(templateOf('count-negative').cases[0]);
  let calls = 0;
  const practice = startPractice([{ practiceTemplate: template }], () => {
    calls += 1;
    return sizes;
  });

  assert.equal(practice.length, 2);
  assert.equal(calls, 1);
});

test('notebook: each pair of brackets is one box', () => {
  assert.deepEqual(notebookLines([-4, 7, 5, -3]), [
    '(-4) + (+7) + (+5) + (-3)',
    '= [(+7) + (+5)] + [(-4) + (-3)]',
    '= (+12) + (-7)',
    '= +5',
  ]);
});

test('notebook: shown once the last sum is asked, not before', () => {
  assert.equal(fill('add').notebook, undefined);
  assert.equal(fill('total').notebook.at(-1), '= +5');
});
