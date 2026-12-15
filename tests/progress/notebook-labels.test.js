import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercises 1.11 to 1.15: every line of the notebook after the equation says
// what it is for (ADR 0130). The last line, the value of x, needs no label
const NUMBERS = {
  'transposition-two': { a: 7, b: 3, c: 2, d: 18 },
  'transposition-full': { a: 3, b: 4, c: 8, d: -11, looseFirst: false },
  parentheses: { k: 3, p: 5, q: -4, m: 10, n: 8, parensRight: false },
  'both-parentheses': { j: 2, r: 1, s: 3, R: -12, L: 7, m: 3, p: 2, q: -1 },
  decimals: { k: 2, w: 3, d: 6, bareRight: false },
  'decimals-any-side': { k: 9, w: 2, d: 17, bareRight: true },
  'like-fractions': { a: 2, b: 1, d: 5, w: -4 },
  'like-fractions-mixed': { d: 4, q: 7, p: -2, r: 5 },
};
const exercises = CLASSES.flatMap(({ exercises: list }) => list ?? []);
const templates = exercises
  .flatMap(({ practiceTemplate }) => practiceTemplate ?? [])
  .filter(({ type }) => type in NUMBERS);
const label = /<span class="notebook__label">/;

test('every step of the notebook has its label', () => {
  assert.equal(new Set(templates.map(({ type }) => type)).size, 8);
  for (const template of templates) {
    template.cases.forEach(({ step }, index) => {
      const { notebook = [] } = fillTemplate(
        template,
        NUMBERS[template.type],
        index,
      );
      const middle = notebook.slice(1);
      const last = middle.at(-1);
      if (last && !label.test(last) && /^x.=.[−\d]+$/u.test(last)) middle.pop();
      for (const line of middle) {
        assert.match(line, label, `${template.type} ${step}: ${line}`);
      }
    });
  }
});
