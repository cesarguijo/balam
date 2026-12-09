import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { keepTogether } from '../../public/js/utils.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[9].exercises.find(({ number }) => number === 12);
// Three templates: the pieces, the same operation in three steps, the last one
const [pieces, steps, last] = exercise.practiceTemplate;
// x = 3, y = 4 (top × 2), the fraction 2/5: (-3) ÷ (-2/5) × 4 = 30
const numbers = { x: 3, k: 2, top: 2, bottom: 5 };
const fraction = (up, down) =>
  `<math><mfrac><mn>${up}</mn><mn>${down}</mn></mfrac></math>`;

test('divide chain practice: exercise 3.12 has a practice with six questions', () => {
  assert.ok(hasPractice(exercise));
  const items = startPractice([exercise], () => numbers);
  assert.equal(items.length, 6);
});

test('divide chain practice: a whole number times a fraction, multiplying first', () => {
  // 4 × 5/2: 4 × 5 = 20, 20 ÷ 2 = 10
  const question = fillTemplate(pieces, numbers, 0);
  assert.equal(question.answer, '10');
  assert.ok(question.prompt.includes('4 × 5 = 20'));
  assert.ok(question.options.includes('20')); // forgot to divide
});

test('divide chain practice: dividing becomes multiplying by the reciprocal', () => {
  const question = fillTemplate(pieces, numbers, 1);
  assert.ok(question.prompt.includes(`3 × 4 ÷ ${fraction(2, 5)}`));
  assert.equal(question.answer, keepTogether(`3 × 4 × ${fraction(5, 2)}`));
  // Only swapping the sign ÷ for × is a mistake
  assert.ok(question.options.includes(`3 × 4 × ${fraction(2, 5)}`));
});

test('divide chain practice: the reciprocal of a negative keeps the sign', () => {
  const question = fillTemplate(steps, numbers, 0);
  assert.ok(question.prompt.includes(fraction(2, 5)));
  assert.equal(
    question.answer,
    keepTogether(`(-3) × (-${fraction(5, 2)}) × 4`),
  );
  // The sign changed on the reciprocal
  assert.ok(
    question.options.includes(keepTogether(`(-3) × ${fraction(5, 2)} × 4`)),
  );
});

test('divide chain practice: the sign of the whole operation', () => {
  const question = fillTemplate(steps, numbers, 1);
  assert.equal(question.answer, '+');
  assert.deepEqual([...question.options].sort(), ['+', '-']);
});

test('divide chain practice: the value is everything on top, divided at the end', () => {
  // 3 × 5 × 4 = 60, 60 ÷ 2 = 30
  const question = fillTemplate(steps, numbers, 2);
  assert.equal(question.answer, '30');
  assert.ok(question.options.includes('60')); // forgot to divide
  assert.ok(question.ifRight.includes('60 ÷ 2 = 30'));
});

test('divide chain practice: the last question gives the sign and the value', () => {
  const question = fillTemplate(last, numbers, 0);
  assert.equal(question.answer, '-30');
  assert.ok(question.options.includes('+30')); // the sign lost
  assert.equal(question.notebook.length, 3);
});

test('divide chain practice: the answer equals the option the screen draws', () => {
  for (let i = 0; i < 3; i++) {
    const { answer, options } = fillTemplate(steps, numbers, i);
    assert.ok(options.map(keepTogether).includes(answer));
  }
});

test('divide chain practice: the operation and the fraction are marked', () => {
  const { ifRight } = fillTemplate(pieces, numbers, 1);
  // The ÷ becomes ×, in amber; the fraction turns, in blue
  assert.ok(ifRight.includes('<mark>÷</mark>'));
  assert.ok(ifRight.includes('<mark>×</mark>'));
  assert.ok(
    ifRight.includes(`<mark class="notebook__sign">${fraction(2, 5)}</mark>`),
  );
  assert.ok(
    ifRight.includes(`<mark class="notebook__sign">${fraction(5, 2)}</mark>`),
  );
});

test('divide chain practice: a negative fraction keeps its sign outside the mark', () => {
  const { notebook } = fillTemplate(steps, numbers, 2);
  assert.ok(
    notebook[1].includes(
      `(-<mark class="notebook__sign">${fraction(5, 2)}</mark>)`,
    ),
  );
  // Where ") × (" is kept together, the marked operation is too
  assert.ok(notebook[1].includes(')\u00a0<mark>×</mark>\u00a0('));
});
