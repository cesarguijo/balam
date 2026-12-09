import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  answerPractice,
  fillTemplate,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate } = CLASSES[3].exercises[0];
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, { first: 2, second: 4 }, i),
);
/** Non-breaking spaces as normal ones, to read the test. */
const plain = (text) => text.replaceAll(' ', ' ');

test('undo: the right answer of each step, in order', () => {
  assert.deepEqual(
    steps.map(({ answer }) => plain(String(answer))),
    [
      '+6',
      '6,-4',
      '-4',
      'Sumar (-4)',
      '(-4)',
      'Deshacer 4 a la derecha es ir 4 a la izquierda.',
      '(+2) + (-6)',
      '-4',
    ],
  );
});

test('undo: options are never repeated and no blank is left', () => {
  for (let first = 1; first <= 5; first += 1) {
    for (let second = 1; second <= 6 - first; second += 1) {
      practiceTemplate.cases.forEach((_, i) => {
        const question = fillTemplate(practiceTemplate, { first, second }, i);
        const { options = [], answer, input } = question;
        assert.equal(new Set(options).size, options.length);
        assert.ok(input || options.includes(answer));
        assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
      });
    }
  }
});

test('undo: the arrow back starts at the end of the way there', () => {
  assert.equal(steps[1].input, 'jumps');
  assert.equal(steps[1].illustration.given, 6);
});

test('undo: the notebook goes with the last step only', () => {
  assert.equal(steps[0].notebook, undefined);
  assert.deepEqual(steps[7].notebook, [
    '(+2) <mark>-</mark> (<mark class="notebook__sign">+</mark>6)',
    '= (+2) <mark>+</mark> (<mark class="notebook__sign">-</mark>6)',
    '= -4',
  ]);
});

test('a question that must be right stays first until it is', () => {
  const practice = steps.map((question, caseIndex) => ({
    question,
    caseIndex,
  }));

  assert.equal(
    answerPractice(practice, '-6', () => {}),
    practice,
  );
  assert.equal(answerPractice(practice, '+6', () => {}).length, 7);
});
