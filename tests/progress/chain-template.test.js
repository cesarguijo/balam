import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[3].exercises.find(({ number }) => number === 5);
const templates = exercise.practiceTemplate;
const plain = (text) =>
  String(text)
    .replaceAll(/<[^>]*>/g, '')
    .replaceAll('\u00a0', ' ');

/** Fills a case of the exercise: the template number and the case number. */
const fill = (template, caseIndex, sizes) =>
  fillTemplate(templates[template], { sizes }, caseIndex);

test('chain: exercise 3.5 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('chain: the answer of each step with sizes 2, 5 and 4', () => {
  const sizes = [2, 5, 4];
  assert.equal(fill(0, 0, sizes).answer, '+10'); // (-2) × (-5)
  assert.equal(fill(0, 1, sizes).answer, '+40'); // (+10) × (+4)
  assert.equal(fill(1, 0, sizes).answer, '-10'); // (+2) × (-5)
  assert.equal(fill(1, 1, sizes).answer, '-40'); // (-10) × (+4)
  assert.equal(fill(2, 0, sizes).answer, '+40'); // (-2) × (+5) × (-4)
  assert.equal(fill(2, 1, [3, 9, 5]).answer, '-15'); // (-3) × (+1) × (+5)
});

test('chain: the options differ, include the answer, for any sizes', () => {
  for (let a = 2; a <= 6; a++) {
    for (let b = 2; b <= 6; b++) {
      for (let c = 2; c <= 6; c++) {
        if (new Set([a, b, c]).size < 3) continue;
        templates.forEach((template, t) => {
          template.cases.forEach((_, i) => {
            const { options, answer } = fill(t, i, [a, b, c]);
            assert.equal(new Set(options).size, 3, `${a},${b},${c} ${t}.${i}`);
            assert.ok(options.includes(answer));
          });
        });
      }
    }
  }
});

test('chain: the wrong options are the opposite sign and the sum', () => {
  assert.deepEqual([...fill(0, 0, [2, 5, 4]).options].sort(), [
    '+10',
    '-10',
    '-7',
  ]);
});

test('chain: the second step starts from the result of the first', () => {
  const sizes = [3, 4, 2];
  assert.match(plain(fill(0, 0, sizes).ifRight), /\(\+12\) × \(\+2\)/);
  assert.match(plain(fill(0, 1, sizes).prompt), /= \(\+12\) × \(\+2\)/);
});

test('chain: the notebook grows one line for each step', () => {
  const sizes = [2, 5, 4];
  assert.equal(fill(0, 0, sizes).notebook.length, 2);
  assert.deepEqual(fill(0, 1, sizes).notebook.map(plain), [
    '(-2) × (-5) × (+4)',
    '= (+10) × (+4)',
    '= +40',
  ]);
});

test('chain: the first steps must be right, the second ones depend on them', () => {
  assert.equal(templates[0].cases[0].mustBeRight, true);
  assert.equal(templates[1].cases[0].mustBeRight, true);
});

test('chain: a times 1 case has the middle number 1', () => {
  assert.match(plain(fill(2, 1, [3, 9, 5]).prompt), /\(\+1\)/);
});
