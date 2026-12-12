import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

const STEPS = ['move', 'reduce', 'x', 'check'];
const make = (byTap) => ({
  type: 'transposition-two',
  cases: STEPS.map((step) => ({
    step,
    byTap: step === 'move' && byTap,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: 'wrong',
    ifRight: '{finish}',
    solution: '{solved}',
  })),
});
const tap = make(true);
const options = make(false);
const at = (step) => STEPS.indexOf(step);

// 5x − 4 = 3x + 6  →  5x − 3x = 6 + 4  →  2x = 10  →  x = 5
const book = { a: 5, b: -4, c: 3, d: 6 };
// −2x − 1 = 3x + 14  →  −2x − 3x = 14 + 1  →  −5x = 15  →  x = −3
const negative = { a: -2, b: -1, c: 3, d: 14 };

const plain = (text) =>
  text
    .replaceAll('\u00a0', ' ')
    .replace(/<\/?mark[^>]*>/g, '')
    .replaceAll('−', '-');

test('with byTap the child moves the terms: no options, the answer is the equation', () => {
  const question = fillTemplate(tap, book, at('move'));
  assert.equal(question.input, 'transpose');
  assert.equal(question.options, undefined);
  assert.equal(plain(question.answer), '5x - 3x = 6 + 4');
  assert.deepEqual(question.transpose, book);
  assert.equal(
    plain(fillTemplate(tap, negative, at('move')).answer),
    '-2x - 3x = 14 + 1',
  );
});

test('without byTap the options are the equation and two real mistakes', () => {
  const question = fillTemplate(options, book, at('move'));
  assert.equal(question.input, undefined);
  const list = question.options.map(plain);
  assert.equal(plain(question.answer), '5x - 3x = 6 + 4');
  assert.equal(list.length, 3);
  // Only the term with x moved
  assert.ok(list.includes('5x - 4 - 3x = 6'));
  // The loose number kept its sign
  assert.ok(list.includes('5x - 3x = 6 - 4'));
});

test('step 2: both sides are joined, and the typical mistakes are options', () => {
  const question = fillTemplate(options, book, at('reduce'));
  assert.equal(plain(question.answer), '2x = 10');
  const list = question.options.map(plain);
  // Joining with + instead of −, and the loose number without its new sign
  assert.ok(list.includes('8x = 10'));
  assert.ok(list.includes('2x = 2'));
  assert.equal(
    plain(fillTemplate(options, negative, at('reduce')).answer),
    '-5x = 15',
  );
});

test('step 3: the number glued to x passes dividing, with its sign', () => {
  assert.equal(plain(fillTemplate(options, book, at('x')).answer), '5');
  const question = fillTemplate(options, negative, at('x'));
  assert.equal(plain(question.answer), '-3');
  // The sign lost is a mistake
  assert.ok(question.options.map(plain).includes('3'));
  assert.match(plain(question.ifRight), /x = 15 ÷ \(-5\) = -3/);
});

test('step 4: the check gives the same value on both sides', () => {
  const question = fillTemplate(
    {
      ...options,
      cases: options.cases.map((c) => ({
        ...c,
        prompt: '{rightSide} = {right}',
        ask: '{leftSide}',
        ifRight: '{left}',
      })),
    },
    negative,
    at('check'),
  );
  // −2 × (−3) − 1 = 5 and 3 × (−3) + 14 = 5
  assert.equal(plain(question.prompt), '3 × (-3) + 14 = 5');
  assert.equal(plain(question.ask), '(-2) × (-3) - 1');
  assert.equal(plain(question.answer), '5');
});

test('the term to move is outlined in the equation', () => {
  const question = fillTemplate(
    {
      ...options,
      cases: options.cases.map((c) => ({
        ...c,
        prompt: '{focusX} / {focusLoose}',
      })),
    },
    book,
    at('move'),
  );
  const marked = [
    ...question.prompt.matchAll(/<mark class="practice__focus">(.*?)<\/mark>/g),
  ].map((match) => plain(match[1]));
  assert.deepEqual(marked, ['3x', '- 4']);
});

test('the notebook grows with each step', () => {
  const lines = (step) => fillTemplate(options, book, at(step)).notebook;
  assert.equal(lines('move'), undefined);
  assert.deepEqual(lines('reduce').map(plain), [
    '5x - 4 = 3x + 6',
    '5x - 3x = 6 + 4',
  ]);
  assert.equal(lines('check').length, 4);
});

test('no expression has a normal space: it never breaks across lines', () => {
  // Only expressions: the sentences around them may break
  const blanks = [
    'equation',
    'focusX',
    'focusLoose',
    'focusTwo',
    'moved',
    'movedMarked',
    'reduceLeft',
    'reduceRight',
    'reducedEq',
    'focusGlued',
    'finish',
    'solved',
    'leftSide',
    'rightSide',
    'xTerm',
    'looseTerm',
    'arrivalX',
    'arrivalLoose',
  ];
  const withBlank = (blank) => ({
    ...options,
    cases: options.cases.map((c) => ({ ...c, prompt: `{${blank}}` })),
  });
  for (const numbers of [book, negative]) {
    for (const blank of blanks) {
      for (let i = 0; i < STEPS.length; i += 1) {
        const text = fillTemplate(withBlank(blank), numbers, i).prompt;
        const withoutTags = text.replace(/<[^>]*>/g, '');
        assert.ok(
          !withoutTags.includes(' '),
          `{${blank}} has a normal space: "${withoutTags}"`,
        );
      }
    }
    // The options and the answer are expressions too
    for (const step of ['move', 'reduce']) {
      const question = fillTemplate(options, numbers, at(step));
      for (const text of [question.answer, ...question.options]) {
        assert.ok(!text.includes(' '), `"${text}" has a normal space`);
      }
    }
  }
});
