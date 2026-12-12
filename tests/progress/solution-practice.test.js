import assert from 'node:assert/strict';
import { test } from 'node:test';
import { balanceDrawing } from '../../public/components/illustration/illustration.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';
import {
  balanceEquation,
  balanceTilt,
  isRightAnswer,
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

test('balance play: adding the same to both pans is the goal of the first case', () => {
  const play = CLASSES[1].exercises[0].practiceTemplate;
  const question = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 0);
  assert.equal(question.answer, '4,6');
  assert.deepEqual(question.balancePlay, {
    x: 2,
    plus: 3,
    right: 5,
    start: [3, 5],
    goal: 'both',
  });
});

test('balance play: the second case opens with the left pan heavier', () => {
  const play = CLASSES[1].exercises[0].practiceTemplate;
  const question = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 1);
  assert.deepEqual(question.balancePlay.start, [4, 5]);
  assert.equal(question.answer, '4,6');
});

test('balance play: taking plus from both pans leaves x alone', () => {
  const play = CLASSES[1].exercises[0].practiceTemplate;
  const question = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 2);
  assert.equal(question.answer, '0,2');
  assert.equal(question.notebook.at(-1), 'x = 2');
});

test('the balance equation keeps what was done to each side', () => {
  const clean = (text) => text.replaceAll('\u00a0', ' ');
  assert.equal(clean(balanceEquation([3, 4], 3, 4)), 'x + 3 = 4');
  assert.equal(clean(balanceEquation([3, 4], 4, 5)), 'x + 3 + 1 = 4 + 1');
  assert.equal(clean(balanceEquation([3, 4], 0, 1)), 'x + 3 − 3 = 4 − 3');
});

test('an uneven balance joins its sides with ≠', () => {
  const uneven = balanceEquation([3, 4], 4, 4, false);
  assert.equal(uneven.replaceAll('\u00a0', ' '), 'x + 3 + 1 ≠ 4');
});

test('the change is marked in the equation and on the pans', () => {
  const marked = balanceEquation([3, 4], 4, 5, true, true);
  assert.match(marked, /<span class="balance-play__change">\+\u00a01<\/span>/);
  const added = balanceDrawing({
    left: ['x', '1', '1'],
    right: ['1'],
    change: [1, 0],
  });
  assert.equal(added.match(/scale__piece--new/g).length, 1);
  const taken = balanceDrawing({ left: ['x'], right: ['1'], change: [-2, 0] });
  assert.equal(taken.match(/scale__ghost/g).length, 2);
});

test('the balance ends when it is level and the goal is met, with any amount', () => {
  const play = CLASSES[1].exercises[0].practiceTemplate;
  const both = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 0);
  assert.equal(isRightAnswer(both, '3,5'), false); // level, but nothing added
  assert.equal(isRightAnswer(both, '5,7'), true); // 2 to each, not the 1 asked
  assert.equal(isRightAnswer(both, '5,5'), false); // not level
  const fix = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 1);
  assert.equal(isRightAnswer(fix, '4,6'), true);
  assert.equal(isRightAnswer(fix, '3,5'), false); // took it back: nothing added
  const clear = fillTemplate(play, { value: 2, plus: 3, add: 1 }, 2);
  assert.equal(isRightAnswer(clear, '0,2'), true);
  assert.equal(isRightAnswer(clear, '1,3'), false);
});
