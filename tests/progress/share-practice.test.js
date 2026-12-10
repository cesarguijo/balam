import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 15,
);
const template = exercise.practiceTemplate;
const numbers = { prices: [20, 90, 35, 60], letters: ['b', 'p', 'c', 't'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);
const over = (top, bottom) =>
  `<math><mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac></math>`;
const n = '<mi>n</mi>';
const twenty = '<mn>20</mn>';

test('share practice: exercise 1.15 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('share practice: with numbers, the mistakes are the order and subtracting', () => {
  const { answer, options } = ask(0);
  assert.equal(answer, '100 ÷ 20');
  assert.deepEqual(
    [...options].sort(),
    ['100 − 20', '100 ÷ 20', '20 ÷ 100'].sort(),
  );
});

test('share practice: n takes the place of the money and stays until right', () => {
  const question = ask(1);
  assert.equal(question.answer, 'n ÷ 20');
  assert.ok(question.options.includes('20 ÷ n'));
  assert.ok(question.mustBeRight);
  // The mistake is checked with a number, without giving the answer
  assert.ok(question.ifWrong.includes('100 lempiras'));
  assert.ok(!question.ifWrong.includes('n ÷ 20'));
});

test('share practice: as a fraction, what is shared goes on top', () => {
  const { answer, options } = ask(2);
  assert.equal(answer, over(n, twenty));
  assert.deepEqual(
    [...options].sort(),
    [
      over(n, twenty),
      over(twenty, n),
      '<math><mn>20</mn><mi>n</mi></math>',
    ].sort(),
  );
});

test('share practice: then other letters and parts, with less help', () => {
  assert.equal(ask(3).answer, over('<mi>b</mi>', '<mn>5</mn>'));
  assert.equal(ask(4).answer, over('<mi>p</mi>', '<mn>8</mn>'));
  assert.equal(ask(4).hint, undefined);
});

test('share practice: options have no quotes and no boxed letters', () => {
  for (let index = 0; index < 5; index++) {
    const question = ask(index);
    assert.ok(question.options.every((option) => !option.includes('"')));
    assert.equal(new Set(question.options).size, 3);
    assert.ok(!JSON.stringify(question).includes('<var>'));
  }
});
