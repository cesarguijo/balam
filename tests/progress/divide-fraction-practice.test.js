import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  asProduct,
  invertMistake,
  writeDivisor,
} from '../../public/progress/js/invert.js';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[5].exercises[1];
const numbers = {
  one: { k: 4, a: 2 },
  breads: 4,
  turn: { top: 2, bottom: 3, j: 4 },
  turnNegative: { top: 2, bottom: 5, j: 3 },
  negative: { top: 5, bottom: 3, j: 2 },
  review: { d: 3, r: 5 },
};
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const half = { operation: '÷', sign: '-', top: 2, bottom: 5 };

test('invert: the operation changes, the fraction turns and the sign stays', () => {
  assert.equal(writeDivisor(half), '÷ - 2/5');
  assert.equal(writeDivisor(asProduct(half)), '× - 5/2');
});

test('invert: each mistake is told apart', () => {
  assert.equal(invertMistake(half, '× + 5/2'), 'sign');
  assert.equal(invertMistake(half, '÷ - 5/2'), 'operation');
  assert.equal(invertMistake(half, '× - 2/5'), 'fraction');
  assert.equal(invertMistake(half, '÷ - 2/5'), 'both');
});

test('divide fraction practice: exercise 2.10 has seven questions', () => {
  assert.equal(exercise.number, 10);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('divide fraction practice: the answers', () => {
  const plain = (text) =>
    String(text)
      .replace(/<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g, '$1/$2')
      .replace(/<[^>]+>/g, '');

  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['1/4', '8', '× + 3/2', '12y', '× - 5/2', '−6a', '−5x'],
  );
});

test('divide fraction practice: options never repeat and no blank is left', () => {
  for (const index of all) {
    const question = ask(index);
    if (question.options) {
      assert.equal(new Set(question.options).size, 3);
      assert.ok(question.options.includes(String(question.answer)));
    } else {
      assert.equal(question.input, 'invert');
    }
    assert.doesNotMatch(JSON.stringify(question), /\{[a-zA-Z]+\}/);
  }
});

test('divide fraction practice: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('divide fraction practice: shows how to write it, with other numbers', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
