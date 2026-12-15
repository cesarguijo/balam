import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { BUYERS } from '../../public/progress/js/money.js';
import { THINGS, PEOPLE } from '../../public/progress/js/sharing.js';

// Pairs go over first, then short; the statement order swaps them
const template = {
  type: 'sharing',
  cases: [
    'count-over',
    'count-short',
    'discover',
    'unknown',
    'case-over',
    'case-short',
    'equation',
    'solve',
    'answer',
    'check',
  ].map((step) => ({
    step: step.split('-')[0],
    which: step.includes('-') ? step.split('-')[1] : undefined,
    mustBeRight: true,
    prompt:
      '{name} reparte {things} entre {people}. {checkShort} y {checkOver}',
    ask: step.endsWith('-over')
      ? 'over'
      : step.endsWith('-short')
        ? 'short'
        : 'ask',
    hint: 'hint',
    ifWrong: 'wrong {equation}',
    ifRight: 'right {equation}',
    solution: '{equation}',
  })),
};
const at = (step) => template.cases.findIndex((c) => c.step === step);
const plain = (text) =>
  text.replaceAll(' ', ' ').replace(/<\/?mark[^>]*>/g, '');

// The task of the guide: 8 each, 3 short; 7 each, 4 over; 7 children, 53 in all
const task = {
  x: 7,
  a: 8,
  b: 7,
  s: 4,
  f: 3,
  bag: 53,
  shortFirst: true,
  thing: THINGS.indexOf('confites'),
  people: PEOPLE.indexOf('niños'),
  giver: BUYERS.indexOf('Ana'),
};
const overFirst = { ...task, shortFirst: false };

test('solve takes the equation in either order: 8x − 3 = 7x + 4 and 7x + 4 = 8x − 3', () => {
  for (const numbers of [task, overFirst]) {
    const question = fillTemplate(template, numbers, at('solve'));
    assert.equal(question.answer, '7');
    assert.ok(question.options.includes('7'));
    assert.equal(new Set(question.options).size, 3);
  }
  // The notebook solution starts from the equation of the statement
  assert.equal(
    plain(fillTemplate(template, task, at('solve')).notebook[0]),
    '8x − 3 = 7x + 4',
  );
  assert.equal(
    plain(fillTemplate(template, overFirst, at('solve')).notebook[0]),
    '7x + 4 = 8x − 3',
  );
});

const sorted = (list) => [...list].sort();

test('unknown: x is the number of children, not the candies or the leftovers', () => {
  const question = fillTemplate(template, task, at('unknown'));
  assert.equal(question.answer, 'La cantidad de niños');
  assert.deepEqual(sorted(question.options), [
    'La cantidad de confites',
    'La cantidad de niños',
    'Los confites que recibe cada uno',
    'Los confites que sobran',
  ]);
  assert.match(plain(question.prompt), /^Ana reparte confites entre niños\./);
  assert.equal(question.sharingBar.focus, 'label');
});

test('case: left over adds, short subtracts, and the row of the case has the outline', () => {
  const over = fillTemplate(template, overFirst, 4);
  assert.equal(plain(over.answer), '7x + 4');
  assert.deepEqual(sorted(over.options.map(plain)), [
    '4x + 7',
    '7x + 4',
    '7x − 4',
  ]);
  assert.equal(over.sharingBar.focus, 'over');
  const short = fillTemplate(template, overFirst, 5);
  assert.equal(plain(short.answer), '8x − 3');
  assert.deepEqual(sorted(short.options.map(plain)), [
    '3x − 8',
    '8x + 3',
    '8x − 3',
  ]);
  assert.equal(short.sharingBar.focus, 'short');
});

test('equation: both rows are the same bag, in the order of the statement', () => {
  const question = fillTemplate(template, task, at('equation'));
  assert.equal(plain(question.answer), '8x − 3 = 7x + 4');
  assert.equal(question.options.length, 4);
  assert.equal(new Set(question.options).size, 4);
  assert.equal(question.sharingBar.focus, 'both');
  assert.equal(
    plain(fillTemplate(template, overFirst, at('equation')).answer),
    '7x + 4 = 8x − 3',
  );
});

test('answer: the children, not the bag and not "7 candies"', () => {
  const question = fillTemplate(template, task, at('answer'));
  assert.equal(plain(question.answer), '7 niños');
  assert.deepEqual(sorted(question.options.map(plain)), [
    '53 confites',
    '7 confites',
    '7 niños',
  ]);
});

test('check: two bags that are the same, and the mistakes differ from it', () => {
  const question = fillTemplate(template, task, at('check'));
  assert.equal(question.answer, '53');
  assert.equal(new Set(question.options).size, 3);
});

test('check shows both lines, one for each way of sharing', () => {
  const { prompt } = fillTemplate(template, task, at('check'));
  assert.match(plain(prompt), /8 × 7 − 3 y 7 × 7 \+ 4$/);
});

test('unknown: the options never name other people than those of the story', () => {
  const friends = { ...task, people: PEOPLE.indexOf('amigos') };
  const { options } = fillTemplate(template, friends, at('unknown'));
  assert.ok(
    options.every((option) => !/niño/.test(option)),
    options.join(),
  );
});

// Stage 1 and 2 (dots): the small problem, 3 children, a bag of 10
const dots = {
  x: 3,
  a: 4,
  b: 3,
  s: 1,
  f: 2,
  bag: 10,
  shortFirst: false,
  thing: THINGS.indexOf('confites'),
  people: PEOPLE.indexOf('niños'),
  giver: BUYERS.indexOf('Ana'),
};

test('count: how many are left over, or how many are short, with the dots', () => {
  const over = fillTemplate(template, dots, 0);
  assert.equal(over.answer, '1');
  assert.deepEqual(sorted(over.options), ['1', '2', '3']);
  assert.equal(over.sharingBar.focus, 'over');
  assert.equal(over.sharingBar.dots, true);
  const short = fillTemplate(template, dots, 1);
  assert.equal(short.answer, '2');
  assert.deepEqual(sorted(short.options), ['1', '2', '4']);
  assert.equal(short.sharingBar.focus, 'short');
});

test('count and case follow the order of the statement', () => {
  const shortFirst = { ...dots, shortFirst: true };
  // Over first in the statement: over, then short
  assert.equal(fillTemplate(template, dots, 0).ask, 'over');
  assert.equal(fillTemplate(template, dots, 1).ask, 'short');
  assert.equal(fillTemplate(template, dots, 4).ask, 'over');
  // Short first in the statement: short, then over
  assert.equal(fillTemplate(template, shortFirst, 0).ask, 'short');
  assert.equal(fillTemplate(template, shortFirst, 1).ask, 'over');
  assert.equal(fillTemplate(template, shortFirst, 0).answer, '2');
  assert.equal(fillTemplate(template, shortFirst, 4).ask, 'short');
  assert.equal(plain(fillTemplate(template, shortFirst, 4).answer), '4x − 2');
});

test('discover: one more each needs the leftovers plus the missing ones', () => {
  const question = fillTemplate(template, dots, at('discover'));
  assert.equal(question.answer, '3');
  assert.deepEqual(sorted(question.options), ['1', '2', '3']);
  assert.equal(question.sharingBar.focus, 'both');
  assert.equal(question.sharingBar.dots, true);
});

test('from the unknown on, the drawing has boxes with numbers, not dots', () => {
  for (const step of ['unknown', 'equation']) {
    assert.equal(fillTemplate(template, dots, at(step)).sharingBar.dots, false);
  }
});

test('a coefficient of 1 is written x in the options of a case', () => {
  // a = 4, f = 1: the swapped short option is "x − 4", not "1x − 4"
  const one = { ...dots, s: 2, f: 1, bag: 11 };
  const options = fillTemplate(template, one, 5).options.map(plain);
  assert.ok(options.includes('x − 4'), options.join());
});

test('every screen after the dots draws the same boxes with dots', () => {
  for (const step of ['unknown', 'case', 'equation', 'solve', 'check']) {
    const bar = fillTemplate(template, dots, at(step)).sharingBar;
    assert.equal(bar.dots, false, step);
    assert.equal(bar.boxDots, true, step);
  }
  // Stages 1 and 2 are the dots with the bag, not the boxes
  assert.equal(
    fillTemplate(template, dots, at('discover')).sharingBar.boxDots,
    false,
  );
});
