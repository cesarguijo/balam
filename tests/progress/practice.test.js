import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  answerPractice,
  fillSignTemplate,
  firstRoundDone,
  startPractice,
} from '../../public/progress/js/practice.js';

/** @typedef {import('../../public/progress/js/practice.js').SignTemplate} SignTemplate */

/** @type {SignTemplate} */
const TIME = {
  template: 'Expresa {n} minutos {phrase} de ahora.',
  cases: [
    { phrase: 'antes', sign: '-' },
    { phrase: 'después', sign: '+' },
  ],
};

describe('fillSignTemplate', () => {
  test('fills the blanks of a template with the number and the case', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.equal(question.prompt, 'Expresa 25 minutos antes de ahora.');
  });

  test('gives the number with the sign of the case as the answer', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.equal(question.answer, '-25');
  });

  test('offers +n, -n and n when the answer is negative', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.deepEqual(question.options, ['+25', '-25', '25']);
  });

  test('offers only +n and -n when the answer is positive', () => {
    const question = fillSignTemplate(TIME, 40, 1);
    assert.equal(question.answer, '+40');
    assert.deepEqual(question.options, ['+40', '-40']);
  });
});

test('starts with one question for each case', () => {
  const practice = startPractice(TIME, [25, 40]);
  assert.deepEqual(
    practice.map((item) => item.question.prompt),
    [
      'Expresa 25 minutos antes de ahora.',
      'Expresa 40 minutos después de ahora.',
    ],
  );
});

describe('answerPractice', () => {
  test('a right answer moves on to the next question', () => {
    const practice = startPractice(TIME, [25, 40]);
    const next = answerPractice(TIME, practice, '-25', 15);
    assert.deepEqual(
      next.map((item) => item.question.prompt),
      ['Expresa 40 minutos después de ahora.'],
    );
  });

  test('a wrong answer comes back at the end with another number', () => {
    const practice = startPractice(TIME, [25, 40]);
    const next = answerPractice(TIME, practice, '+25', 15);
    assert.deepEqual(
      next.map((item) => item.question.prompt),
      [
        'Expresa 40 minutos después de ahora.',
        'Expresa 15 minutos antes de ahora.',
      ],
    );
  });

  test('does not change the practice it receives after a mistake', () => {
    const practice = startPractice(TIME, [25, 40]);
    answerPractice(TIME, practice, '+25', 15);
    assert.equal(practice.length, 2);
  });

  test('a mistake on a retry stays until it is corrected', () => {
    const practice = startPractice(TIME, [25, 40]);
    const afterMistake = answerPractice(TIME, practice, '+25', 15);
    // Now: [40 después, 15 antes (retry)]
    const onlyRetry = answerPractice(TIME, afterMistake, '+40', 30);
    // Now: [15 antes (retry)]
    const next = answerPractice(TIME, onlyRetry, '+15', 30);
    assert.deepEqual(next, onlyRetry);
  });
});

test('a question keeps the hint and the feedback of its case', () => {
  /** @type {SignTemplate} */
  const template = {
    template: 'Expresa {n} minutos {phrase} de ahora.',
    cases: [
      {
        phrase: 'antes',
        sign: '-',
        hint: 'Antes de ahora → signo negativo',
        ifRight: '¡Correcto!',
        ifWrong: 'Inténtalo otra vez.',
      },
    ],
  };
  const question = fillSignTemplate(template, 25, 0);
  assert.equal(question.hint, 'Antes de ahora → signo negativo');
  assert.equal(question.ifRight, '¡Correcto!');
  assert.equal(question.ifWrong, 'Inténtalo otra vez.');
});

describe('firstRoundDone', () => {
  test('is 0 when the practice starts', () => {
    const practice = startPractice(TIME, [25, 40]);
    assert.equal(firstRoundDone(practice, 2), 0);
  });

  test('counts a right answer', () => {
    const practice = startPractice(TIME, [25, 40]);
    const next = answerPractice(TIME, practice, '-25', 15);
    assert.equal(firstRoundDone(next, 2), 1);
  });

  test('counts a wrong answer too: its retry does not add a question', () => {
    const practice = startPractice(TIME, [25, 40]);
    const next = answerPractice(TIME, practice, '+25', 15);
    // Now: [40 después, 15 antes (retry)]
    assert.equal(firstRoundDone(next, 2), 1);
  });

  test('is the total when only retries are left', () => {
    const practice = startPractice(TIME, [25, 40]);
    const afterMistake = answerPractice(TIME, practice, '+25', 15);
    const onlyRetry = answerPractice(TIME, afterMistake, '+40', 30);
    assert.equal(firstRoundDone(onlyRetry, 2), 2);
  });
});
