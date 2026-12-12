import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

const STEPS = ['term', 'arrive', 'join', 'x', 'check'];
const template = {
  type: 'transposition-x',
  cases: STEPS.map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: 'wrong',
    ifRight: '{finish}',
    solution: '{solved}',
  })),
};
const at = (step) => STEPS.indexOf(step);

// 9x = −3x + 24  →  9x + 3x = 24  →  12x = 24  →  x = 24 ÷ 12 = 2
const negative = { coefficient: 9, moving: -3, loose: 24 };
// 3x = 9x + 12  →  3x − 9x = 12  →  −6x = 12  →  x = 12 ÷ (−6) = −2
const positive = { coefficient: 3, moving: 9, loose: 12 };
// 10x = 4x − 18  →  10x − 4x = −18  →  6x = −18  →  x = −3
const looseNegative = { coefficient: 10, moving: 4, loose: -18 };

const plain = (text) =>
  text
    .replaceAll(' ', ' ')
    .replace(/<\/?mark[^>]*>/g, '')
    .replaceAll('−', '-');
const focused = (text) =>
  [...text.matchAll(/<mark class="practice__focus">(.*?)<\/mark>/g)].map(
    (match) => plain(match[1]),
  );

test('step 1: the term with x on the right goes with its sign', () => {
  const question = fillTemplate(template, negative, at('term'));
  assert.equal(question.answer, '−3x');
  // The opposite sign and the loose number are the typical mistakes
  assert.deepEqual([...question.options].sort(), ['+24', '+3x', '−3x'].sort());
  assert.equal(fillTemplate(template, positive, at('term')).answer, '+9x');
});

test('step 2: it arrives with the opposite sign, written as the whole equation', () => {
  const question = fillTemplate(template, negative, at('arrive'));
  assert.equal(plain(question.answer), '9x + 3x = 24');
  const options = question.options.map(plain);
  // The sign is not changed
  assert.ok(options.includes('9x - 3x = 24'));
  // The loose number is moved instead of the term with x
  assert.ok(options.includes('9x - 24 = -3x'));
  assert.equal(
    plain(fillTemplate(template, positive, at('arrive')).answer),
    '3x - 9x = 12',
  );
});

test('step 2: a negative loose number arrives with its own sign on the right', () => {
  const question = fillTemplate(template, looseNegative, at('arrive'));
  assert.equal(plain(question.answer), '10x - 4x = -18');
  assert.ok(question.options.map(plain).includes('10x + 18 = 4x'));
});

test('step 3: joining the x gives a coefficient that can be negative', () => {
  const question = fillTemplate(template, negative, at('join'));
  assert.equal(question.answer, '12x');
  // Joining with the wrong operation, and writing x²
  assert.deepEqual([...question.options].sort(), ['12x', '6x', '12x²'].sort());
  assert.equal(fillTemplate(template, positive, at('join')).answer, '−6x');
});

test('step 4: the joined number divides and keeps its sign', () => {
  const question = fillTemplate(template, negative, at('x'));
  assert.equal(question.answer, '2');
  assert.ok(question.options.includes('−2'));
  // A negative coefficient: 12 ÷ (−6) = −2, and the minus is not lost
  const second = fillTemplate(template, positive, at('x'));
  assert.equal(second.answer, '−2');
  assert.ok(second.options.includes('2'));
  assert.equal(
    plain(second.solution),
    plain(fillTemplate(template, positive, at('x')).solution),
  );
});

test('step 4: the feedback shows the division with the divisor in brackets', () => {
  const finish = (numbers) =>
    plain(
      fillTemplate(
        {
          type: 'transposition-x',
          cases: [{ ...template.cases[0], step: 'x', ifRight: '{finish}' }],
        },
        numbers,
        0,
      ).ifRight,
    );
  assert.equal(finish(negative), 'x = 24 ÷ 12 = 2');
  assert.equal(finish(positive), 'x = 12 ÷ (-6) = -2');
  assert.equal(finish(looseNegative), 'x = -18 ÷ 6 = -3');
});

test('step 5: the right side gives back the left side of the original', () => {
  const question = fillTemplate(template, negative, at('check'));
  // −3 × 2 + 24 = 18 and 9 × 2 = 18
  assert.equal(question.answer, '18');
  assert.ok(question.options.length >= 2);
  // 9 × (−2) + 12 = −6 and 3 × (−2) = −6
  assert.equal(fillTemplate(template, positive, at('check')).answer, '−6');
});

test('signaling: the term the question talks about is outlined', () => {
  const focusTerm = {
    type: 'transposition-x',
    cases: [{ ...template.cases[0], step: 'term', prompt: '{focusTerm}' }],
  };
  assert.deepEqual(focused(fillTemplate(focusTerm, negative, 0).prompt), [
    '-3x',
  ]);
  assert.deepEqual(focused(fillTemplate(focusTerm, positive, 0).prompt), ['9x']);
  const focusGlued = {
    type: 'transposition-x',
    cases: [{ ...template.cases[0], step: 'x', prompt: '{focusGlued}' }],
  };
  assert.deepEqual(focused(fillTemplate(focusGlued, positive, 0).prompt), [
    '-6',
  ]);
});

test('signaling: the sign that changed is marked in blue in the notebook', () => {
  const { notebook } = fillTemplate(template, negative, at('join'));
  assert.equal(notebook.length, 2);
  assert.match(notebook[1], /<mark class="notebook__sign">\+<\/mark>/);
  // The last question shows the bare expressions, as in the notebook
  const last = fillTemplate(template, negative, at('check')).notebook;
  assert.equal(last.length, 4);
  assert.ok(last.every((line) => !line.includes('<mark')));
});

test('no case repeats an option, for many numbers', () => {
  for (const coefficient of [3, 4, 9, 10, 11]) {
    for (const moving of [-9, -4, -3, 3, 4, 9]) {
      for (const value of [-5, -3, -2, 2, 3, 4]) {
        const joined = coefficient - moving;
        if (Math.abs(joined) < 2) continue;
        const numbers = { coefficient, moving, loose: joined * value };
        STEPS.forEach((_, index) => {
          const { options, answer } = fillTemplate(template, numbers, index);
          assert.equal(
            new Set(options).size,
            options.length,
            JSON.stringify([numbers, index, options]),
          );
          assert.ok(options.length >= 2, JSON.stringify([numbers, index]));
          assert.ok(options.includes(answer), JSON.stringify([numbers, index]));
        });
      }
    }
  }
});

test('no short expression can break across two lines', () => {
  const blanks = [
    'equation',
    'focusTerm',
    'focusGlued',
    'moved',
    'joinSum',
    'joinedEq',
    'solved',
    'finish',
    'leftSide',
    'check',
  ];
  const spaced = {
    type: 'transposition-x',
    cases: blanks.map((blank) => ({
      step: 'check',
      mustBeRight: true,
      prompt: `{${blank}}`,
      ask: 'ask',
      ifWrong: 'wrong',
      ifRight: 'right',
      solution: 'solution',
    })),
  };
  for (const numbers of [negative, positive, looseNegative]) {
    blanks.forEach((_, index) => {
      const { prompt } = fillTemplate(spaced, numbers, index);
      // Only non-breaking spaces: a normal space is a place to break the line
      assert.doesNotMatch(prompt.replace(/<[^>]*>/g, ''), / /, prompt);
    });
  }
});
