import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// Exercise 1.13 (ADR 0134): equations with parentheses
const STEPS = ['first', 'second', 'expand', 'move', 'reduce', 'x', 'check'];
const template = {
  type: 'parentheses',
  cases: STEPS.map((step) => ({
    step,
    mustBeRight: true,
    // Step x shows the joined equation, with the number glued to x marked
    prompt:
      {
        first: '{focusFirst}',
        second: '{focusSecond}',
        x: '{focusGlued}',
      }[step] ?? '{equation}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: '{secondWhy}',
    ifRight: '{finish}',
    solution: '{expandedEq}',
  })),
};
const at = (step) => STEPS.indexOf(step);

// Item a: 3(5x − 4) = 10x + 8  →  15x − 12 = 10x + 8  →  x = 4
const itemA = { k: 3, p: 5, q: -4, m: 10, n: 8, parensRight: false };
// Item c: 4x − 2 = 3(x + 1)  →  4x − 2 = 3x + 3  →  x = 5
const itemC = { k: 3, p: 1, q: 1, m: 4, n: -2, parensRight: true };

const plain = (text) =>
  text
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replaceAll(' ', ' ')
    .replace(/<\/?(mark|span)[^>]*>/g, '')
    .replaceAll('−', '-');
const fill = (numbers, step) => fillTemplate(template, numbers, at(step));

test('the equation is written with its parentheses, on either side', () => {
  assert.equal(plain(fill(itemA, 'expand').prompt), '3(5x - 4) = 10x + 8');
  assert.equal(plain(fill(itemC, 'expand').prompt), '4x - 2 = 3(x + 1)');
});

test('first product: the options are adding instead of multiplying, and not multiplying', () => {
  const question = fill(itemA, 'first');
  assert.equal(plain(question.answer), '15x');
  const list = question.options.map(plain);
  assert.equal(list.length, 3);
  assert.ok(list.includes('8x'));
  assert.ok(list.includes('5x'));
});

test('second product: the options are the lost sign and the number not multiplied', () => {
  const question = fill(itemA, 'second');
  assert.equal(plain(question.answer), '-12');
  const list = question.options.map(plain);
  assert.ok(list.includes('12'));
  assert.ok(list.includes('-4'));
  // A negative inside says why the product is negative
  assert.match(question.ifWrong, /Signos distintos/);
  assert.equal(fill(itemC, 'second').ifWrong, '');
});

test('the whole bracket at once: the options are the real mistakes', () => {
  const question = fill(itemA, 'expand');
  assert.equal(plain(question.answer), '15x - 12 = 10x + 8');
  const list = question.options.map(plain);
  // Only the first term multiplied, and the sign of the second one lost
  assert.ok(list.includes('15x - 4 = 10x + 8'));
  assert.ok(list.includes('15x + 12 = 10x + 8'));
  assert.equal(plain(fill(itemC, 'expand').answer), '4x - 2 = 3x + 3');
});

test('after the parentheses, the steps of 1.12 work on the equation without them', () => {
  assert.equal(plain(fill(itemA, 'move').answer), '15x - 10x = 8 + 12');
  assert.equal(plain(fill(itemA, 'reduce').answer), '5x = 20');
  assert.equal(plain(fill(itemA, 'x').answer), '4');
  // The notebook starts with the equation with parentheses
  const notebook = fill(itemA, 'x').notebook.map(plain);
  assert.equal(notebook[0], '3(5x - 4) = 10x + 8');
  assert.equal(notebook[1], '15x - 12 = 10x + 8');
});

test('x alone after joining: nothing is divided', () => {
  assert.equal(plain(fill(itemC, 'reduce').answer), 'x = 5');
  const question = fill(itemC, 'x');
  assert.equal(plain(question.answer), '5');
  assert.equal(plain(question.ifRight), 'x = 5');
  assert.doesNotMatch(plain(question.prompt), /1x/);
});

test('no expression can break: there are no plain spaces outside the tags', () => {
  for (const numbers of [itemA, itemC]) {
    for (const step of STEPS) {
      const question = fill(numbers, step);
      for (const text of [
        question.prompt,
        question.answer,
        ...(question.options ?? []),
      ]) {
        const bare = text.replace(/<[^>]*>/g, '');
        assert.ok(!bare.includes(' '), `${step}: "${bare}"`);
      }
    }
  }
});

test('a curved arrow goes from the number outside to the term it multiplies now', () => {
  const arc = (text) =>
    plain(text.match(/<span class="practice__arc">(.*?)<\/span>/)[1]);
  // First product: from the 3 to the term with x
  assert.equal(arc(fill(itemA, 'first').prompt), '3(5x');
  // Second product: from the 3 to the loose number, with its sign
  assert.equal(arc(fill(itemA, 'second').prompt), '3(5x - 4');
  // Without the help (second practice), no arrow
  assert.doesNotMatch(fill(itemA, 'expand').prompt, /practice__arc/);
});

test('the equation with an arrow never breaks: it is wrapped as a whole', () => {
  for (const step of ['first', 'second']) {
    for (const numbers of [itemA, itemC]) {
      const { prompt } = fill(numbers, step);
      assert.match(prompt, /^<span class="practice__math">.*<\/span>$/);
    }
  }
});

test('the notebook does not write a line twice when x is already alone', () => {
  const lines = fill(itemC, 'check').notebook.map(plain);
  assert.deepEqual(lines, [...new Set(lines)]);
  assert.equal(lines.at(-1), 'x = 5');
});
