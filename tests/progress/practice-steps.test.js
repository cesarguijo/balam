import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES as LESSON } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';
import { startPractice } from '../../public/progress/js/practice.js';

/** @returns {(type: string) => object} A different division on each call. */
function counter() {
  let call = 0;
  return () => {
    call += 1;
    return { divisor: 2, quotient: call };
  };
}

const division = { prompt: '{dividend}', ifRight: '', solution: '' };

/**
 * The prompts of a practice made of divisions.
 * @param {object[]} cases - The cases of the template.
 * @param {object} [extra] - More properties of the template.
 */
function prompts(cases, extra) {
  const practiceTemplate = { type: 'division', cases, ...extra };
  return startPractice([{ practiceTemplate }], counter()).map(
    ({ question }) => question.prompt,
  );
}

test('each case gets new numbers', () => {
  assert.deepEqual(prompts([division, division]), ['2', '4']);
});

test('a step with sameAsBefore keeps the numbers of the one before', () => {
  const step = { ...division, sameAsBefore: true };
  assert.deepEqual(prompts([division, step, division, step]), [
    '2',
    '2',
    '4',
    '4',
  ]);
});

test('sameNumbers keeps them for every case', () => {
  const asked = prompts([division, division], { sameNumbers: true });
  assert.deepEqual(asked, ['2', '2']);
});

test('the equation templates are one problem from start to end', () => {
  const chains = [
    'balance-play',
    'balance-share',
    'add-both-sides',
    'multiply-both-sides',
    'divide-both-sides',
    'two-steps',
    'transposition',
    'transposition-x',
    'transposition-two',
    'transposition-full',
    'parentheses',
    'both-parentheses',
  ];
  const templates = LESSON.flatMap(({ exercises = [] }) =>
    exercises.flatMap(({ practiceTemplate }) => [practiceTemplate].flat()),
  ).filter((template) => chains.includes(template?.type));

  assert.ok(templates.length >= chains.length);
  for (const { type, sameNumbers } of templates) {
    assert.equal(sameNumbers, true, type);
  }
});
