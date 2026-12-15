import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// Exercise 1.14 (ADR 0136): parentheses on both sides, a negative outside
const STEPS = ['which', 'first', 'second', 'other', 'join', 'expand', 'solve'];
const template = {
  type: 'both-parentheses',
  cases: STEPS.map((step) => ({
    step,
    mustBeRight: true,
    prompt:
      {
        which: '{focusWhich}',
        first: '{focusFirst}',
        second: '{focusSecond}',
        other: '{otherSide}',
      }[step] ?? '{equation}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: '{secondWhy}',
    ifRight: 'right',
    solution: 'solution',
  })),
};

// 2(x + 3) − 12 = 7 − 3(2x − 1)  →  2x + 6 − 12 = 7 − 6x + 3
//   →  2x − 6 = 10 − 6x  →  x = 2
const item = { j: 2, r: 1, s: 3, R: -12, L: 7, m: 3, p: 2, q: -1 };

const plain = (text) =>
  text
    .replaceAll(' ', ' ')
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(/<\/?(mark|span)[^>]*>/g, '')
    .replaceAll('−', '-');
const fill = (step) => fillTemplate(template, item, STEPS.indexOf(step));
const options = (step) => fill(step).options.map(plain).sort();

test('the equation is written with both parentheses', () => {
  assert.equal(plain(fill('expand').prompt), '2(x + 3) - 12 = 7 - 3(2x - 1)');
});

test('which: the minus goes with its number; the options are its real mistakes', () => {
  assert.equal(plain(fill('which').answer), '-3');
  // 3: the minus separated; 4: 7 − 3 subtracted first
  assert.deepEqual(options('which'), ['-3', '3', '4']);
});

test('which: the minus and its number are marked in the equation', () => {
  assert.match(fill('which').prompt, /<mark[^>]*>−3<\/mark>/);
});

test('first: the sign lost, and adding instead of multiplying', () => {
  assert.equal(plain(fill('first').answer), '-6x');
  assert.deepEqual(options('first'), ['-6x', '-x', '6x']);
});

test('second: equal signs give a positive result, with its + in sight', () => {
  assert.equal(plain(fill('second').answer), '+3');
  assert.deepEqual(options('second'), ['+3', '-3', '-4']);
  assert.equal(fill('second').ifWrong, 'Signos iguales dan resultado positivo.');
});

test('other: only the first term multiplied, or the loose number too', () => {
  assert.equal(plain(fill('other').answer), '2x + 6 - 12');
  assert.deepEqual(options('other'), [
    '2x + 3 - 12',
    '2x + 6 - 12',
    '2x + 6 - 24',
  ]);
});

test('join: each side joins its loose numbers, each with its sign', () => {
  assert.equal(plain(fill('join').answer), '2x - 6 = 10 - 6x');
  assert.deepEqual(options('join'), [
    '2x + 18 = 10 - 6x',
    '2x - 6 = -4 - 6x',
    '2x - 6 = 10 - 6x',
  ]);
});

test('expand: the sign of the second term lost, and 7 − 3 subtracted first', () => {
  assert.deepEqual(options('expand'), [
    '2x + 6 - 12 = 7 - 6x + 3',
    '2x + 6 - 12 = 7 - 6x - 3',
    '2x + 6 - 12 = 8x - 4',
  ]);
});

test('solve: the value of x, and the whole notebook without repeated lines', () => {
  const question = fill('solve');
  assert.equal(question.answer, '2');
  const lines = question.notebook.map(plain);
  assert.deepEqual(lines.slice(0, 3), [
    '2(x + 3) - 12 = 7 - 3(2x - 1)',
    '2x + 6 - 12 = 7 - 6x + 3',
    '2x - 6 = 10 - 6x',
  ]);
  assert.equal(lines.at(-1), 'x = 2');
  assert.deepEqual(lines, [...new Set(lines)]);
});

test('no expression can break: there are no plain spaces outside the tags', () => {
  for (const step of STEPS) {
    const { prompt, options: choices = [] } = fill(step);
    for (const text of [prompt, ...choices]) {
      const outside = text.replace(/<[^>]*>/g, '');
      assert.ok(!outside.includes(' '), `${step}: ${outside}`);
    }
  }
});
