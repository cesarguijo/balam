import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[7].exercises.find(({ number }) => number === 9);
const template = exercise.practiceTemplate;
const fraction = (top, bottom) =>
  `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`;

test('reciprocal practice: exercise 3.9 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('reciprocal practice: the worked example turns 3/10 into 10/3', () => {
  const question = fillTemplate(template, { top: 3, bottom: 10 }, 0);
  assert.equal(question.answer, fraction(10, 3));
});

test('reciprocal practice: the wrong options are the same fraction and the opposite', () => {
  const { options, answer } = fillTemplate(template, { top: 3, bottom: 10 }, 0);
  assert.equal(options.length, 3);
  assert.ok(options.includes(answer));
  assert.ok(options.includes(fraction(3, 10))); // not turned
  assert.ok(options.includes(`-${fraction(10, 3)}`)); // the opposite
});

test('reciprocal practice: the answer is checked by multiplying to get 1', () => {
  const { ifRight, solution } = fillTemplate(
    template,
    { top: 3, bottom: 10 },
    0,
  );
  const check = `${fraction(3, 10)} × ${fraction(10, 3)} = 1`;
  assert.ok(ifRight.includes(check));
  assert.ok(solution.includes(check));
});

test('reciprocal practice: the prompt shows the fraction and asks for its reciprocal', () => {
  const { prompt, ask } = fillTemplate(template, { top: 3, bottom: 10 }, 0);
  assert.ok(prompt.includes(fraction(3, 10)));
  assert.ok(ask.includes(fraction(3, 10)));
});

test('reciprocal practice: the second case is alone, with another fraction', () => {
  const question = fillTemplate(template, { top: 2, bottom: 5 }, 1);
  assert.equal(question.answer, fraction(5, 2));
  assert.ok(question.prompt.includes(fraction(2, 5)));
  assert.ok(
    question.solution.includes(`${fraction(2, 5)} × ${fraction(5, 2)} = 1`),
  );
  // The definition was in the worked example: here there is no repeat
  assert.ok(!question.prompt.includes('multiplicado'));
});

test('reciprocal practice: a case with a hint gives it, the worked example does not', () => {
  const numbers = { top: 2, bottom: 5 };
  assert.ok(fillTemplate(template, numbers, 1).hint);
  assert.equal(fillTemplate(template, numbers, 0).hint, undefined);
});

test('reciprocal practice: a whole number is 7/1, but it is written as 7', () => {
  const question = fillTemplate(template, { top: 7, bottom: 1 }, 2);
  assert.equal(question.answer, fraction(1, 7));
  assert.ok(question.prompt.includes('7'));
  assert.ok(!question.prompt.includes(fraction(7, 1)));
  assert.ok(question.options.includes('7')); // not turned
  assert.ok(question.solution.includes(`7 × ${fraction(1, 7)} = 1`));
});

test('reciprocal practice: 1/9 turns into 9/1, which is written as 9', () => {
  const question = fillTemplate(template, { top: 1, bottom: 9 }, 3);
  assert.equal(question.answer, '9');
  assert.ok(question.prompt.includes(fraction(1, 9)));
  assert.ok(!question.options.includes(fraction(9, 1)));
  assert.ok(question.solution.includes(`${fraction(1, 9)} × 9 = 1`));
});

test('reciprocal practice: the sign stays, and the check multiplies two negatives', () => {
  const question = fillTemplate(template, { top: 4, bottom: 3 }, 4);
  assert.equal(question.answer, `-${fraction(3, 4)}`);
  assert.ok(question.prompt.includes(`-${fraction(4, 3)}`));
  assert.ok(question.options.includes(`-${fraction(4, 3)}`)); // not turned
  assert.ok(question.options.includes(fraction(3, 4))); // the sign changed
  const check = `(-${fraction(4, 3)}) × (-${fraction(3, 4)}) = 1`;
  assert.ok(question.solution.includes(check));
});

test('reciprocal practice: the last case mixes a whole number and a sign: -6', () => {
  const question = fillTemplate(template, { top: 6, bottom: 1 }, 5);
  assert.equal(question.answer, `-${fraction(1, 6)}`);
  assert.ok(question.prompt.includes('-6'));
  assert.ok(question.options.includes('-6')); // not turned
  assert.ok(question.options.includes(fraction(1, 6))); // the sign changed
  assert.ok(question.solution.includes(`(-6) × (-${fraction(1, 6)}) = 1`));
});

test('reciprocal practice: the options differ and include the answer, for any fraction', () => {
  for (let top = 2; top <= 12; top++) {
    for (let bottom = 2; bottom <= 12; bottom++) {
      // 3/3 is its own reciprocal; and with a 1 a whole or unit case would be 1/1.
      // The app never asks them: its numbers go from 2 up
      if (top === bottom) continue;
      template.cases.forEach((_, caseIndex) => {
        const { options, answer } = fillTemplate(
          template,
          { top, bottom },
          caseIndex,
        );
        const where = `${top}/${bottom} case ${caseIndex}`;
        assert.equal(new Set(options).size, 3, where);
        assert.ok(options.includes(answer), where);
      });
    }
  }
});

test('reciprocal practice: a whole case takes the top of any fraction, a unit case the bottom', () => {
  const numbers = { top: 7, bottom: 4 };
  const whole = fillTemplate(template, numbers, 2); // 7
  assert.equal(whole.answer, fraction(1, 7));
  const unit = fillTemplate(template, numbers, 3); // 1/4
  assert.equal(unit.answer, '4');
  assert.ok(unit.prompt.includes(fraction(1, 4)));
});
