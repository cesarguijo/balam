import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import {
  catchUpNumbers,
  smallCatchUpNumbers,
} from '../../public/progress/js/catch-up.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-2.js';

// The real texts of exercise 2.3 (ADR 0146), with many generated problems
const exercise = CLASSES[2].exercises[0];
const templates = exercise.practiceTemplate;

function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const numbersFor = (template, seed) =>
  (template.type === 'catch-up-small' ? smallCatchUpNumbers : catchUpNumbers)(
    seeded(seed),
  );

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
  assert.deepEqual(
    templates.map((t) => t.sameNumbers),
    [true, true],
  );
});

test('no blank is left unfilled, and a right answer is among the options', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    for (const template of templates) {
      const numbers = numbersFor(template, seed);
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
        assert.equal(new Set(question.options).size, question.options.length);
      });
    }
  }
});

// A number, an operator or "=", and a number or x, with a plain space between
const LOOSE_EXPRESSION =
  /[\dx)] [=+−×÷≠] [\dx(−]|\d [a-z]+\/(?:h|min)|\d (?:km|m|horas?|minutos?)(?![\p{L}])/u;

test('statements, texts and options never break an expression or a quantity', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    for (const template of templates) {
      const numbers = numbersFor(template, seed);
      template.cases.forEach((_, index) => {
        const question = fillTemplate(template, numbers, index);
        const texts = [
          question.prompt,
          question.ask,
          question.hint,
          question.ifWrong,
          question.ifRight,
          question.solution,
          ...question.options,
          ...(question.notebook ?? []),
        ]
          .filter(Boolean)
          // The labels of the notebook are words, not expressions
          .map((text) =>
            text.replace(/<span class="notebook__label">.*?<\/span>/g, ''),
          );
        for (const text of texts) {
          assert.doesNotMatch(text, LOOSE_EXPRESSION, text);
        }
      });
    }
  }
});

test('the notebook example is Example 2.3 of the guide, not the task', () => {
  const text = exercise.notebookExample.join('\n');
  assert.match(text, /Gloria camina a 50\u00a0m\/min/);
  assert.match(text, /80x\u00a0=\u00a050\(6\u00a0\+\u00a0x\)/);
  assert.doesNotMatch(text, /70\u00a0km\/h/);
  // Step 3 is the drawing: both rows end at the same point
  assert.match(text, /chase-bar__brace/);
  // The problem and the ten steps of the ADR, each with its label
  const labels = exercise.notebookExample.filter((line) =>
    line.includes('notebook__label'),
  );
  assert.equal(labels.length, 11);
});
