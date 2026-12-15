import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import {
  sharingNumbers,
  smallSharingNumbers,
} from '../../public/progress/js/sharing.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-2.js';

// The real texts of exercise 2.2 (ADR 0145), with many generated problems
const templates = CLASSES[1].exercises[0].practiceTemplate;

function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

test('there are two practices, the second one with less help', () => {
  assert.equal(templates.length, 2);
  assert.deepEqual(
    templates[0].cases.map((c) => c.step),
    [
      'count',
      'count',
      'discover',
      'unknown',
      'case',
      'case',
      'equation',
      'solve',
    ],
  );
  assert.deepEqual(
    templates[1].cases.map((c) => c.step),
    ['equation', 'solve', 'answer', 'check'],
  );
});

test('no blank is left unfilled, and a right answer is among the options', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    for (const template of templates) {
      const numbers = (
        template.type === 'sharing-small' ? smallSharingNumbers : sharingNumbers
      )(seeded(seed));
      template.cases.forEach((_, index) => {
        const question = fillTemplate(template, numbers, index);
        const texts = [
          question.prompt,
          question.ask,
          question.hint,
          question.ifWrong,
          question.ifRight,
          question.solution,
        ].filter(Boolean);
        for (const text of texts) {
          assert.doesNotMatch(text, /\{\w+\}/, JSON.stringify(numbers));
        }
        assert.ok(question.options.includes(question.answer));
      });
    }
  }
});

test('the numbers are not the ones of the guide: the task is not in the statement', () => {
  const numbers = smallSharingNumbers(seeded(7));
  const { prompt } = fillTemplate(templates[0], numbers, 0);
  assert.match(prompt, /va a repartir/);
});

test('the notebook example draws the problem; it is not text with brackets', () => {
  const lines = CLASSES[1].exercises[0].notebookExample.flat();
  const text = lines.join('\n');
  assert.doesNotMatch(text, /\[●|\[\d\]|│|┄/);
  const drawings = lines.filter((line) => line.includes('sharing-bar'));
  assert.equal(drawings.length, 2);
  // Step 1: two children, 9 and 7 dots with 2 empty; step 3: the same bag with x
  assert.match(drawings[0], /--dot-columns: 3/);
  assert.match(drawings[1], /sharing-bar__bracket/);
});
