import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillCongruentTemplate,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';
import { CONGRUENT_SEGMENTS } from '../../public/js/lessons/warm-ups.js';
import { congruentNumbers } from '../../public/progress/js/congruent-choice.js';

const template = {
  type: 'congruent',
  cases: [
    {
      mustBeRight: true,
      prompt: '¿Cuál mide lo mismo que {a}{b}?',
      ifWrong: 'Cuenta los cuadritos de {a}{b} y de {answer}.',
      ifRight: '¡Correcto! {answer} mide {n} cuadritos, igual que {a}{b}.',
      solution: '{a}{b} mide {n} cuadritos. {answer} también.',
    },
  ],
};

function numbersFrom(seed) {
  let state = seed + 1;
  return congruentNumbers((from, to) => {
    state = (state * 48271) % 2147483647;
    return from + (state % (to - from + 1));
  });
}

test('fills the names, the options and the right answer', () => {
  const numbers = numbersFrom(7);
  const question = fillCongruentTemplate(template, numbers, 0);
  const names = ['CD', 'EF', 'GH'];
  assert.equal(question.prompt, '¿Cuál mide lo mismo que AB?');
  assert.deepEqual([...question.options].sort(), names);
  assert.equal(question.answer, names[numbers.correct]);
});

test('the midpoint exercise of class 72 starts with the congruent warm-up', () => {
  const exercise = CLASSES.find(({ id }) => id === 'g7-c072').exercises[0];
  assert.equal(exercise.number, 3);
  assert.equal(exercise.warmUp, CONGRUENT_SEGMENTS);
  const practice = startPractice([CONGRUENT_SEGMENTS], () => numbersFrom(3));
  assert.equal(practice.length, 1);
  assert.match(practice[0].question.prompt, /congruente con AB/);
  assert.equal(practice[0].question.illustration.name, 'grid-segments');
});

test('the warm-up texts have every blank filled', () => {
  for (let seed = 0; seed < 50; seed += 1) {
    const question = fillCongruentTemplate(
      CONGRUENT_SEGMENTS.practiceTemplate,
      numbersFrom(seed),
      0,
    );
    for (const text of [
      question.prompt,
      question.ifWrong,
      question.ifRight,
      question.solution,
    ]) {
      assert.doesNotMatch(text, /[{}]/);
    }
  }
});
