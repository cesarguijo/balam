import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  practiceParts,
  startPractice,
} from '../../public/progress/js/practice.js';
import { referenceBars } from '../../public/components/illustration/illustration.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[11].exercises.find(({ number }) => number === 15);
const [signs, passing] = exercise.practiceTemplate;
// Three sizes: 2, 3 and 4
const numbers = { a: 2, b: 3, c: 4 };

test('reference practice: exercise 3.15 has two practices of six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(practiceParts(exercise), 2);
  assert.equal(startPractice([exercise], () => numbers, 1).length, 6);
  assert.equal(startPractice([exercise], () => numbers, 2).length, 6);
});

// Practice 1: the sign of one grade

test('signs: under the reference is negative, and the sign forgotten is a mistake', () => {
  // 70 - 2 = 68
  const { prompt, answer, options, illustration } = fillTemplate(
    signs,
    numbers,
    0,
  );
  assert.ok(prompt.includes('Le faltan 2 puntos'));
  assert.ok(prompt.includes('nivel del mar'));
  assert.equal(answer, '-2');
  assert.deepEqual([...options].sort(), ['+2', '-2', '68']);
  assert.deepEqual(illustration, {
    name: 'reference-bars',
    reference: 70,
    grades: [68],
  });
});

test('signs: over the reference is positive', () => {
  const { answer, options } = fillTemplate(signs, numbers, 1);
  assert.equal(answer, '+2');
  assert.ok(options.includes('-2'));
  assert.equal(new Set(options).size, 3);
});

test('signs: the same as the reference is 0, said out loud', () => {
  const { hint, answer, options, ifRight } = fillTemplate(signs, numbers, 2);
  assert.equal(answer, '0');
  assert.equal(new Set(options).size, 3);
  assert.ok(hint.includes('ni le sobra'));
  assert.ok(ifRight.includes('es 0'));
});

test('signs: from the difference to the grade, without the grades on the bars', () => {
  // -2 compared with 70 is 68
  const { answer, options, illustration, answeredIllustration } = fillTemplate(
    signs,
    numbers,
    4,
  );
  assert.equal(answer, '68');
  assert.ok(options.includes('72')); // the sign changed
  assert.ok(options.includes('-2')); // the difference itself
  assert.equal(illustration.hideGrades, true);
  assert.equal(answeredIllustration.hideGrades, undefined);
  assert.deepEqual(answeredIllustration.grades, [68]);
});

test('signs: nothing says "se pasa", which also means "excede"', () => {
  for (let index = 0; index < signs.cases.length; index++) {
    const { prompt, ask = '', hint = '' } = fillTemplate(signs, numbers, index);
    assert.ok(!/se pasa/.test(`${prompt} ${ask} ${hint}`));
  }
});

// Practice 2: did the student pass

test('passing: the worked example has two grades, sums to 0 and passes', () => {
  // 70 + [-2, +2] = 68 and 72
  const question = fillTemplate(passing, numbers, 0);
  assert.equal(question.answer, 'Sí aprobó');
  // One sentence: "If a student has 68% and 72% and passes with an average of 70%, did they pass?"
  assert.ok(
    question.prompt.includes('68% y 72% y aprueba con un promedio de 70%'),
  );
  // The explanation comes after the answer, with points and not percents
  assert.ok(question.ifRight.includes('-2 + 2'));
  assert.ok(question.ifRight.includes('-2 y +2'));
  assert.deepEqual(question.illustration, {
    name: 'reference-bars',
    reference: 70,
    grades: [68, 72],
  });
});

test('passing: a grade as a difference; the sign forgotten is a mistake', () => {
  const { answer, options } = fillTemplate(passing, numbers, 1);
  assert.equal(answer, '-2');
  assert.ok(options.includes('+2'));
  assert.equal(new Set(options).size, 3);
});

test('passing: the sum of the differences', () => {
  // [+2, -3, +7, 0] = +6
  const { answer, options } = fillTemplate(passing, numbers, 2);
  assert.equal(answer, '+6');
  assert.equal(new Set(options).size, 3);
});

test('passing: a sum of 0 is said to pass, out loud', () => {
  const { hint, answer } = fillTemplate(passing, numbers, 3);
  assert.equal(answer, 'Sí aprobó');
  assert.ok(hint.includes('el mínimo sí aprueba'));
});

test('passing: a negative sum does not pass', () => {
  // [-5, +2, 0, -4] = -7
  const { answer, options } = fillTemplate(passing, numbers, 4);
  assert.equal(answer, 'No aprobó');
  assert.deepEqual([...options].sort(), ['No aprobó', 'Sí aprobó']);
});

test('every question of both practices draws the bars', () => {
  for (const template of [signs, passing]) {
    for (let index = 0; index < template.cases.length; index++) {
      const { illustration } = fillTemplate(template, numbers, index);
      assert.equal(illustration.name, 'reference-bars');
    }
  }
});

// The drawing

test('reference bars: one bar for each grade, under in another color', () => {
  const svg = referenceBars({ reference: 70, grades: [64, 80, 70, 66] });
  assert.equal(svg.match(/illustration__bar /g).length, 2); // 80% and 70% (empty)
  assert.equal(svg.match(/illustration__bar--under/g).length, 2); // 64% and 66%
  assert.ok(svg.includes('>-6<'));
  assert.ok(svg.includes('>+10<'));
});

test('reference bars: the grades can be left out', () => {
  const svg = referenceBars({ reference: 70, grades: [66], hideGrades: true });
  assert.ok(!svg.includes('66%'));
  assert.ok(svg.includes('>-4<'));
});
