import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

const STEPS = ['term', 'arrive', 'left', 'x', 'solve', 'check'];
const template = {
  type: 'transposition',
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

// 3x − 4 = 11  →  3x = 11 + 4  →  3x = 15  →  x = 15 ÷ 3 = 5
const minus = { coefficient: 3, loose: -4, right: 11 };
// 2x + 7 = 3  →  2x = 3 − 7  →  2x = −4  →  x = −4 ÷ 2 = −2
const plus = { coefficient: 2, loose: 7, right: 3 };
// x + 9 = 4  →  x = 4 − 9  →  x = −5: no division
const alone = { coefficient: 1, loose: 9, right: 4 };

const plain = (text) =>
  text
    .replaceAll(' ', ' ')
    .replace(/<\/?mark[^>]*>/g, '')
    .replaceAll('−', '-');
const focused = (text) =>
  [...text.matchAll(/<mark class="practice__focus">(.*?)<\/mark>/g)].map(
    (match) => plain(match[1]),
  );

test('step 1: the loose number goes with its sign, not the one glued to x', () => {
  const question = fillTemplate(template, minus, at('term'));
  assert.equal(question.answer, '−4');
  assert.deepEqual([...question.options].sort(), ['+4', '−4', '3x'].sort());
  assert.equal(fillTemplate(template, plus, at('term')).answer, '+7');
  // Without a number glued to it, the x is just "x"
  assert.ok(fillTemplate(template, alone, at('term')).options.includes('x'));
});

test('step 2: it arrives with the opposite sign, written as the whole equation', () => {
  const question = fillTemplate(template, minus, at('arrive'));
  assert.equal(plain(question.answer), '3x = 11 + 4');
  // The sign is not changed
  assert.ok(question.options.map(plain).includes('3x = 11 - 4'));
  // The glued number is moved first
  assert.ok(question.options.map(plain).includes('x - 4 = 11 ÷ 3'));
  assert.equal(
    plain(fillTemplate(template, plus, at('arrive')).answer),
    '2x = 3 - 7',
  );
});

test('step 2: the right side may be negative and x may be alone', () => {
  const negative = { coefficient: 2, loose: -3, right: -5 };
  assert.equal(
    plain(fillTemplate(template, negative, at('arrive')).answer),
    '2x = -5 + 3',
  );
  const question = fillTemplate(template, alone, at('arrive'));
  assert.equal(plain(question.answer), 'x = 4 - 9');
  assert.ok(question.options.map(plain).includes('x = 4 + 9'));
});

test('step 3: the answer is the right side, and the sign is the typical mistake', () => {
  const question = fillTemplate(template, minus, at('left'));
  assert.equal(question.answer, '15');
  assert.ok(question.options.includes('7'));
  assert.ok(question.options.includes('11'));
  assert.equal(fillTemplate(template, plus, at('left')).answer, '−4');
});

test('step 4: the glued number divides and keeps its sign', () => {
  const question = fillTemplate(template, minus, at('x'));
  assert.equal(question.answer, '5');
  // Changing its sign, subtracting instead of dividing
  assert.ok(question.options.includes('−5'));
  assert.ok(question.options.includes('12'));
  assert.equal(fillTemplate(template, plus, at('x')).answer, '−2');
  assert.match(plain(question.ifRight), /x = 15 ÷ 3 = 5/);
  assert.match(
    plain(fillTemplate(template, plus, at('x')).ifRight),
    /x = \(-4\) ÷ 2 = -2/,
  );
});

test('step 4: a positive loose number can give a negative solution, no division when a = 1', () => {
  const question = fillTemplate(template, alone, at('x'));
  assert.equal(question.answer, '−5');
  assert.equal(plain(question.ifRight), 'x = -5');
  assert.doesNotMatch(question.prompt + question.ifRight, /÷/);
});

test('step 5: the check gives back the right side of the original', () => {
  assert.equal(fillTemplate(template, minus, at('check')).answer, '11');
  assert.equal(fillTemplate(template, plus, at('check')).answer, '3');
  assert.equal(fillTemplate(template, alone, at('check')).answer, '4');
});

test('step 5: a negative solution goes in brackets', () => {
  const blank = {
    type: 'transposition',
    cases: [{ ...template.cases[0], step: 'check', ask: '{check}' }],
  };
  assert.equal(plain(fillTemplate(blank, plus, 0).ask), '2 × (-2) + 7');
  assert.equal(plain(fillTemplate(blank, alone, 0).ask), '(-5) + 9');
});

test('signaling: the term the question talks about is outlined, the last one is bare', () => {
  const marked = {
    type: 'transposition',
    cases: [
      { ...template.cases[0], prompt: '{focusLoose}' },
      { ...template.cases[0], prompt: '{focusGlued}' },
    ],
  };
  assert.deepEqual(focused(fillTemplate(marked, minus, 0).prompt), ['- 4']);
  assert.deepEqual(focused(fillTemplate(marked, minus, 1).prompt), ['3']);
  assert.deepEqual(focused(fillTemplate(marked, alone, 1).prompt), []);
  // The last question and its notebook have no marks at all
  const last = fillTemplate(template, minus, at('check'));
  assert.doesNotMatch(last.prompt + last.notebook.join(''), /<mark/);
});

test('signaling: the sign that changed is marked in blue in the notebook', () => {
  const { notebook } = fillTemplate(template, minus, at('x'));
  assert.equal(plain(notebook[0]), '3x - 4 = 11');
  assert.match(notebook[1], /<mark class="notebook__sign">\+<\/mark>/);
  assert.equal(plain(notebook[2]), '3x = 15');
});

test('no case repeats an option, for many numbers', () => {
  for (const coefficient of [1, 2, 3, 6, 9]) {
    for (const loose of [-9, -2, 2, 6, 9]) {
      for (const value of [-9, -2, 2, 7, 9]) {
        const numbers = {
          coefficient,
          loose,
          right: coefficient * value + loose,
        };
        STEPS.forEach((_, index) => {
          const { options } = fillTemplate(template, numbers, index);
          assert.equal(
            new Set(options).size,
            options.length,
            JSON.stringify([numbers, index, options]),
          );
          assert.ok(
            options.includes(fillTemplate(template, numbers, index).answer),
          );
        });
      }
    }
  }
});

test('no short expression can break across two lines', () => {
  const blanks = [
    'equation',
    'focusLoose',
    'focusGlued',
    'moved',
    'reducedEq',
    'solved',
    'finish',
    'check',
  ];
  const spaced = {
    type: 'transposition',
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
  for (const numbers of [minus, plus, alone]) {
    blanks.forEach((_, index) => {
      const { prompt } = fillTemplate(spaced, numbers, index);
      // Only non-breaking spaces: a normal space is a place to break the line
      assert.doesNotMatch(prompt.replace(/<[^>]*>/g, ''), / /, prompt);
    });
  }
});

// Exercise 2.1 (ADR 0144): the known price comes first, 15 + 3x = 45
// 15 + 3x = 45  →  3x = 45 − 15  →  3x = 30  →  x = 30 ÷ 3 = 10
const first = { coefficient: 3, loose: 15, right: 45, looseFirst: true };

test('looseFirst: the loose number is written before the x term', () => {
  const question = fillTemplate(template, first, at('x'));
  assert.equal(plain(question.prompt), '15 + 3x = 45');
});

test('solve: the same choices as x, with the whole solution in the notebook', () => {
  const question = fillTemplate(template, first, at('solve'));
  assert.equal(question.answer, '10');
  assert.deepEqual([...question.options].sort(), ['10', '27', '−10'].sort());
  assert.deepEqual(question.notebook.map(plain), [
    '15 + 3x = 45',
    '3x = 45 - 15',
    '3x = 30',
    'x = 30 ÷ 3 = 10',
  ]);
  // The sign that changed is marked, as in the other steps
  assert.match(question.notebook[1], /<mark class="notebook__sign">−<\/mark>/);
});

test('solve: the number written second works the same', () => {
  const question = fillTemplate(
    template,
    { ...first, looseFirst: false },
    at('solve'),
  );
  assert.equal(plain(question.notebook[0]), '3x + 15 = 45');
  assert.equal(question.answer, '10');
});
