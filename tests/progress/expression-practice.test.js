import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { priceTable } from '../../public/components/illustration/illustration.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[1].exercises.find(({ number }) => number === 2);
const template = exercise.practiceTemplate;
// Four different prices and four different letters
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('expression practice: exercise 1.2 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('expression practice: the worked step draws the table ending in the letter', () => {
  const { answer, illustration } = ask(0);
  assert.equal(answer, '20 × <var>n</var>'); // first price, first letter
  assert.deepEqual(illustration, {
    name: 'price-table',
    headers: ['Cuadernos', 'Precio en lempiras'],
    price: 20,
    letter: 'n',
  });
  const html = priceTable(illustration);
  assert.ok(html.includes('20 × 1'));
  assert.ok(html.includes('20 × 3'));
  assert.ok(html.includes('20 × <var>n</var>'));
});

test('expression practice: 2 and 3 camisetas, mistakes are adding and forgetting', () => {
  for (const [index, amount] of [
    [1, 2],
    [2, 3],
  ]) {
    const { answer, options } = ask(index);
    assert.equal(answer, `90 × ${amount}`);
    assert.deepEqual(
      [...options].sort(),
      [`90`, `90 + ${amount}`, `90 × ${amount}`].sort(),
    );
  }
});

test('expression practice: the total is never an option', () => {
  for (let index = 0; index < 6; index++) {
    const { options } = ask(index);
    assert.ok(!options.includes('180') && !options.includes('270'));
  }
});

test('expression practice: the letter camisetas is price × letter, said once as a variable', () => {
  const { answer, options, ifRight, ask: question } = ask(3);
  assert.equal(answer, '90 × <var>p</var>');
  assert.ok(options.includes('90 + <var>p</var>'));
  assert.ok(options.includes('90'));
  assert.ok(question.includes('<var>p</var> camisetas'));
  assert.ok(ifRight.includes('Se llama variable'));
});

test('expression practice: other numbers give other questions, none is fixed', () => {
  const other = { prices: [15, 45, 70, 110], letters: ['c', 't', 'm', 'n'] };
  const first = fillTemplate(template, other, 0);
  assert.equal(first.answer, '15 × <var>c</var>');
  assert.equal(fillTemplate(template, other, 1).answer, '45 × 2');
  assert.equal(fillTemplate(template, other, 3).answer, '45 × <var>t</var>');
});

test('expression practice: the last two use the price and letter the app gives', () => {
  assert.equal(ask(4).answer, '35 × <var>b</var>');
  assert.equal(ask(5).answer, '60 × <var>m</var>');
  assert.ok(ask(4).ask.includes('<var>b</var>'));
});

test('expression practice: options never carry quotes (they go in value="")', () => {
  for (let index = 0; index < 6; index++) {
    assert.ok(ask(index).options.every((option) => !option.includes('"')));
  }
});
