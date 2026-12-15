import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import {
  comparisonNumbers,
  smallComparisonNumbers,
} from '../../public/progress/js/comparison.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-2.js';

// The real texts of exercise 2.4 (ADR 0147), with many generated problems
const exercise = CLASSES[3].exercises[0];
const templates = exercise.practiceTemplate;

function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const numbersFor = (template, seed) =>
  (template.type === 'comparison-small'
    ? smallComparisonNumbers
    : comparisonNumbers)(seeded(seed));

test('there are two practices, the second one with less help', () => {
  assert.equal(templates.length, 2);
  assert.deepEqual(
    templates[0].cases.map((c) => c.step),
    ['count', 'cut', 'discover', 'unknown', 'case', 'equation', 'solve'],
  );
  assert.deepEqual(
    templates[1].cases.map((c) => c.step),
    ['equation', 'solve', 'answer', 'check'],
  );
  assert.deepEqual(
    templates.map((t) => t.type),
    ['comparison-small', 'comparison'],
  );
});

test('no blank is left unfilled in any text', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    for (const template of templates) {
      const numbers = numbersFor(template, seed);
      template.cases.forEach((_, index) => {
        const question = fillTemplate(template, numbers, index);
        for (const text of [
          question.prompt,
          question.ask,
          question.hint,
          question.ifWrong,
          question.ifRight,
          question.solution,
          ...question.options,
        ]) {
          assert.doesNotMatch(text ?? '', /\{[A-Za-z]+\}/, text);
        }
      });
    }
  }
});

// A number, an operator or "=", and a number or x, with a plain space between
const LOOSE_EXPRESSION =
  /[\dx)] [=+−×÷≠] [\dx(−]|\d (?:cm|lempiras)(?![\p{L}])/u;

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

test('the first practice is lengths; the second can be money', () => {
  const kinds = new Set();
  for (let seed = 1; seed <= 100; seed += 1) {
    kinds.add(comparisonNumbers(seeded(seed)).kind);
    assert.equal(smallComparisonNumbers(seeded(seed)).kind, 'length');
  }
  assert.deepEqual([...kinds].sort(), ['length', 'money']);
});

test('the notebook example is the same kind as the task with other numbers', () => {
  const text = exercise.notebookExample.join('\n');
  // Two ropes, 8 more, together 62: not the task (ribbons, 10 more, 100)
  assert.match(text, /Rosa necesita 2 cuerdas/);
  assert.match(text, /x\u00a0\+\u00a0\(x\u00a0\+\u00a08\)\u00a0=\u00a062/);
  assert.doesNotMatch(text, /cinta|100\u00a0cm|manzana/);
  // Step 3 is the drawing: the long one is the short one plus a piece
  assert.match(text, /compare-bar__extra/);
  // The problem and the eleven steps of the ADR, each with its label
  const labels = exercise.notebookExample.filter((line) =>
    line.includes('notebook__label'),
  );
  assert.equal(labels.length, 12);
});

test('a sentence in the notebook can wrap; lines are nowrap, so it is `words`', () => {
  // The answer of the example has two amounts and is long for 320 px
  const answer = exercise.notebookExample.find((line) =>
    line.includes('La cuerda azul mide 27'),
  );
  assert.match(answer, /^<span class="notebook__words">/);
});

// ADR 0130 and 0147: what the drawing says is what the text says, and a hint
// (always on screen) adds a step, never data the screen already has
test('the drawing and the text tell the same numbers, and hints repeat nothing', () => {
  const [small] = templates;
  for (let seed = 1; seed <= 200; seed += 1) {
    const numbers = smallComparisonNumbers(seeded(seed));
    small.cases.forEach(({ step }, index) => {
      const question = fillTemplate(small, numbers, index);
      const bar = question.comparisonBar;
      const shown = `${step} ${JSON.stringify(numbers)}`;
      const words = (question.prompt + ' ' + question.ask).replaceAll(' ', ' ');
      if (bar.total === '?') {
        // The trial: its total is the question, and the screen never shows
        // the problem's total beside it
        assert.equal(step, 'count', shown);
        assert.doesNotMatch(words, new RegExp(`\\b${numbers.total} cm`), shown);
        assert.match(words, new RegExp(`\\b${bar.label} cm`), shown);
      } else {
        // The total is in the text (in `solve`, inside the equation)
        assert.match(words, new RegExp(`\\b${bar.total}\\b`), shown);
      }
      if (question.hint) assert.doesNotMatch(question.hint, /\d/, shown);
    });
  }
});
