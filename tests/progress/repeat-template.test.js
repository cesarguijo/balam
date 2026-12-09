import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate, hasPractice, tapLine } from '../../public/progress/js/practice.js';
import { keepTogether } from '../../public/js/utils.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const { introPractice } = CLASSES[0];
const { practiceTemplate } = introPractice;
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 0, i),
);

test('repeat: class 1 has a practice and no notebook exercises', () => {
  assert.equal(CLASSES[0].exercises.length, 0);
  assert.ok(hasPractice(introPractice));
});

test('repeat: the right answer of each step, in order', () => {
  assert.deepEqual(
    // Non-breaking spaces as normal ones, to read the test
    steps.map(({ answer }) => String(answer).replaceAll('\u00a0', ' ')),
    [
      '+6',
      '(+2) × (+3) = +6',
      '-6',
      '-4',
      '-6',
      '(+2) × (-3) = -6',
      '-4',
    ],
  );
});

test('repeat: one equal arrow for each minute', () => {
  assert.deepEqual(steps[0].illustration.jumps, [2, 2, 2]);
  assert.deepEqual(steps[2].illustration.jumps, [-2, -2, -2]);
  assert.equal(steps[0].illustration.rewind, undefined);
});

test('repeat: "before" keeps the walking direction and ends at 0', () => {
  const { jumps, start, rewind } = steps[4].illustration;
  assert.deepEqual(jumps, [2, 2, 2]);
  assert.equal(start, -6);
  assert.equal(rewind, true);
});

test('repeat: the arrows fit on the line and the options differ', () => {
  for (const { numbers } of practiceTemplate.cases) {
    assert.ok(Math.abs(numbers[0] * numbers[1]) <= 6);
  }
  for (const { options, answer } of steps) {
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
});

test('repeat: a calculation shows the arrows only after a mistake', () => {
  assert.equal(steps[3].illustration, undefined);
  assert.deepEqual(steps[3].solutionIllustration.jumps, [-2, -2]);
});

// The screen writes every operation with `keepTogether`: an option that
// changes there would never be equal to the answer
test('repeat: what the screen shows is what is checked', () => {
  for (const { options } of steps) {
    assert.deepEqual(options.map(keepTogether), options);
  }
});

test('repeat: the right answer changes place each time', () => {
  practiceTemplate.cases.forEach((_, i) => {
    const places = [0, 1, 2].map((turn) => {
      const { options, answer } = fillTemplate(practiceTemplate, turn, i);
      return options.indexOf(answer);
    });
    assert.deepEqual(places.toSorted(), [0, 1, 2]);
  });
});

test('repeat: "where" is answered after one tap for each minute', () => {
  assert.deepEqual(
    steps.map(({ taps }) => taps),
    [3, undefined, 3, undefined, 3, undefined, undefined],
  );
});

test('repeat: each tap forward adds one arrow from 0', () => {
  const line = steps[2].illustration;
  assert.deepEqual(tapLine(line, 0).jumps, []);
  assert.deepEqual(tapLine(line, 2).jumps, [-2, -2]);
});

test('repeat: the past is drawn from the start, taps only walk back', () => {
  const line = steps[4].illustration;
  for (const taps of [0, 1, 3]) {
    const shown = tapLine(line, taps);
    assert.deepEqual(shown.jumps, [2, 2, 2]);
    assert.equal(shown.start, -6);
    assert.equal(shown.back, taps);
  }
});

test('repeat: a tapped question tells the story first and asks at the end', () => {
  for (const { taps, ask, hint, prompt } of steps.filter((step) => step.taps)) {
    assert.ok(taps && ask?.startsWith('¿'));
    assert.doesNotMatch(prompt, /¿/);
    assert.equal(hint, undefined);
  }
});
