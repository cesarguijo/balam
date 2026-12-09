import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DECIMAL_FRACTIONS,
  fillTemplate,
  practiceParts,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[6].exercises.find(({ number }) => number === 8);
const template = exercise.practiceTemplate.find(({ part }) => part === 4);
// Each case takes the fraction of its kind
const numbers = {
  exact: { top: 3, bottom: 4 },
  repeating: { top: 2, bottom: 3 },
  twoDigits: { top: 7, bottom: 33 },
};
const fill = (caseIndex) => fillTemplate(template, numbers, caseIndex);
const sorted = (question) => [...question.options].sort();

test('fractions practice: exercise 3.8 has four practices, and it is complete', () => {
  assert.equal(practiceParts(exercise), 4);
  assert.equal(startPractice([exercise], () => numbers, 4).length, 6);
});

test('fractions practice: one new idea per question', () => {
  assert.deepEqual(
    template.cases.map(({ step }) => step),
    ['as-division', 'decimal', 'sign', 'repeats', 'decimal', 'decimal'],
  );
});

test('fractions practice: a fraction is the top divided by the bottom', () => {
  const question = fill(0);
  assert.equal(question.answer, '3 ÷ 4');
  assert.deepEqual(sorted(question), ['3 × 4', '3 ÷ 4', '4 ÷ 3']);
  assert.equal(question.illustration, undefined);
});

test('fractions practice: an exact one, with the slips of the 0 and the point', () => {
  const question = fill(1);
  assert.equal(question.answer, '0.75');
  assert.deepEqual(sorted(question), ['0.075', '0.75', '75']);
  // The 0 of the quotient is already drawn; once answered, all of it
  assert.equal(question.illustration.pieces, 3);
  assert.equal(question.illustration.decimals, true);
  assert.equal(question.answeredIllustration.pieces, undefined);
});

test('fractions practice: the sign is copied', () => {
  const question = fill(2);
  assert.equal(question.answer, '-0.75');
  assert.deepEqual(sorted(question), ['-0.75', '-75', '0.75']);
});

test('fractions practice: the remainder comes back, so the digit repeats', () => {
  const question = fill(3);
  assert.match(question.prompt, /el 2 volvió a salir/);
  assert.equal(question.answer, 'El 6 se repite sin fin');
  assert.equal(question.options.length, 3);
  // The whole division is drawn, with the remainder that came back
  assert.equal(question.illustration.pieces, undefined);
});

test('fractions practice: the period is written three times and "…"', () => {
  const question = fill(4);
  assert.equal(question.answer, '0.666…');
  assert.deepEqual(sorted(question), ['0.6', '0.666', '0.666…']);
});

test('fractions practice: the last one alone, with two digits that repeat', () => {
  const question = fill(5);
  assert.equal(question.answer, '0.212121…');
  assert.deepEqual(sorted(question), ['0.21', '0.212121', '0.212121…']);
});

test('fractions practice: the fractions are not the ones of the exercise', () => {
  // Exercise 3.8 asks -1/2, 3/5, -1/3 and 4/33
  const all = Object.values(DECIMAL_FRACTIONS).flat();
  for (const [top, bottom] of [
    [1, 2],
    [3, 5],
    [1, 3],
    [4, 33],
  ]) {
    assert.ok(
      !all.some(
        (fraction) => fraction.top === top && fraction.bottom === bottom,
      ),
      `${top}/${bottom}`,
    );
  }
});

test('fractions practice: every fraction gives three different options', () => {
  const { exact, repeating, twoDigits } = DECIMAL_FRACTIONS;
  for (const one of exact) {
    for (const other of repeating) {
      for (const two of twoDigits) {
        const set = { exact: one, repeating: other, twoDigits: two };
        template.cases.forEach((_, i) => {
          const { options, answer } = fillTemplate(template, set, i);
          assert.equal(new Set(options).size, 3, JSON.stringify(set));
          assert.ok(options.includes(answer));
        });
      }
    }
  }
});

test('fractions practice: each kind gives what its name says', () => {
  const kind = (top, bottom) =>
    fillTemplate(template, { ...numbers, exact: { top, bottom } }, 1).answer;
  for (const { top, bottom } of DECIMAL_FRACTIONS.exact) {
    assert.doesNotMatch(kind(top, bottom), /…/);
  }
  for (const set of DECIMAL_FRACTIONS.repeating) {
    const answer = fillTemplate(
      template,
      { ...numbers, repeating: set },
      4,
    ).answer;
    assert.match(answer, /^0\.(\d)\1\1…$/, answer);
  }
  for (const set of DECIMAL_FRACTIONS.twoDigits) {
    const answer = fillTemplate(
      template,
      { ...numbers, twoDigits: set },
      5,
    ).answer;
    assert.match(answer, /^0\.(\d\d)\1\1…$/, answer);
  }
});
