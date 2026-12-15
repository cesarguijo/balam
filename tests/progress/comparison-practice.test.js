import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { BUYERS } from '../../public/progress/js/money.js';
import {
  comparisonNumbers,
  smallComparisonNumbers,
} from '../../public/progress/js/comparison.js';

// Exercise 2.4 (ADR 0147). Texts here are short: they only show which
// blanks each step can use.
const template = {
  type: 'comparison',
  cases: [
    'count',
    'cut',
    'discover',
    'unknown',
    'case',
    'equation',
    'solve',
    'answer',
    'check',
  ].map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{statement}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: 'wrong',
    ifRight: 'right',
    solution: '{solved}',
  })),
};
// The first practice (small numbers) is always drawn to scale
const small = { ...template, type: 'comparison-small' };
const at = (step) => template.cases.findIndex((c) => c.step === step);
const plain = (text) => text.replaceAll(' ', ' ');
const sorted = (list) => [...list].sort();

// Lengths: the short one is 30 cm, the long one 40 cm, together 70 cm
const lengths = {
  kind: 'length',
  pair: 0,
  person: BUYERS.indexOf('Ana'),
  x: 30,
  d: 10,
  total: 70,
  trial: 25,
};
// Money: a pencil costs 12, a notebook 20, together 32
const money = { ...lengths, kind: 'money', x: 12, d: 8, total: 32 };

test('statement of lengths: more than, in the consistent order', () => {
  const { prompt } = fillTemplate(template, lengths, at('equation'));
  assert.equal(
    plain(prompt),
    'Ana necesita dos cintas. La cinta verde mide 10 cm más que la cinta amarilla. Juntas miden 70 cm. ¿Cuánto mide cada una?',
  );
});

test('statement of money', () => {
  const { prompt } = fillTemplate(template, money, at('equation'));
  assert.equal(
    plain(prompt),
    'Ana compra el lápiz y el cuaderno. El cuaderno cuesta 8 lempiras más que el lápiz. Juntos cuestan 32 lempiras. ¿Cuánto cuesta cada uno?',
  );
});

test('count: the trial total, with one amount forgotten or no difference as mistakes', () => {
  const question = fillTemplate(small, lengths, at('count'));
  // 25 + 35 = 60
  assert.equal(question.answer, '60');
  assert.deepEqual(sorted(question.options), ['35', '50', '60']);
  assert.equal(question.comparisonBar.toScale, true);
  assert.equal(question.comparisonBar.letters, false);
  // The drawing is of the trial: 25 and 10 → 25 of 35
  assert.deepEqual(question.comparisonBar.widths, {
    long: 100,
    short: 71,
    extra: 29,
  });
});

test('small: still to scale from the unknown on, now with the letters', () => {
  for (const step of ['unknown', 'case', 'equation', 'solve']) {
    const { comparisonBar } = fillTemplate(small, lengths, at(step));
    assert.equal(comparisonBar.toScale, true, step);
    assert.equal(comparisonBar.letters, true, step);
    assert.equal(comparisonBar.widths.short, 75, step);
  }
});

test('cut: the total minus the difference; the total and half of it are mistakes', () => {
  // 70 − 10 = 60
  const question = fillTemplate(small, lengths, at('cut'));
  assert.equal(question.answer, '60');
  assert.deepEqual(sorted(question.options), ['35', '60', '70']);
  assert.equal(question.comparisonBar.cut, true);
  assert.equal(question.comparisonBar.toScale, true);
  assert.equal(question.comparisonBar.label, undefined);
});

test('discover: x; the two ribbons together and the long one are mistakes', () => {
  const question = fillTemplate(small, lengths, at('discover'));
  assert.equal(question.answer, '30');
  assert.deepEqual(sorted(question.options), ['30', '40', '60']);
  assert.equal(question.comparisonBar.cut, true);
  assert.equal(question.comparisonBar.toScale, true);
});

test('unknown: x is the short amount; its bar has the outline', () => {
  const question = fillTemplate(template, lengths, at('unknown'));
  assert.equal(question.answer, 'Los cm que mide la cinta amarilla');
  assert.equal(question.options.length, 4);
  assert.ok(question.options.includes('Los cm que mide la cinta verde'));
  assert.equal(question.comparisonBar.focus, 'short');
  // The large problem is not to scale: the drawing would give the answer away
  assert.equal(question.comparisonBar.toScale, false);
  assert.equal(question.comparisonBar.widths, undefined);
  assert.equal(question.comparisonBar.cut, false);
});

test('unknown with money speaks of lempiras', () => {
  const question = fillTemplate(template, money, at('unknown'));
  assert.equal(question.answer, 'Los lempiras que cuesta el lápiz');
});

test('case: x + d; "d times" and the reversed sign are mistakes', () => {
  const question = fillTemplate(template, lengths, at('case'));
  assert.equal(plain(question.answer), 'x + 10');
  assert.deepEqual(sorted(question.options.map(plain)), [
    '10x',
    'x + 10',
    'x − 10',
  ]);
  assert.equal(question.comparisonBar.focus, 'long');
});

test('equation: short first, and three mistakes', () => {
  const question = fillTemplate(template, lengths, at('equation'));
  assert.equal(plain(question.answer), 'x + (x + 10) = 70');
  assert.equal(question.options.length, 4);
  assert.ok(question.options.map(plain).includes('x + 10 = 70'));
  assert.ok(question.options.map(plain).includes('x + x = 70'));
  assert.ok(question.options.map(plain).includes('x + (x − 10) = 70'));
});

test('solve takes x + (x + d) = T: parentheses, join, move, divide', () => {
  const question = fillTemplate(template, lengths, at('solve'));
  assert.equal(question.answer, '30');
  // The labels and marks are HTML: only the lines of the notebook are compared
  const lines = question.notebook.map((line) =>
    plain(
      line
        .replace(/<[^>]*>/g, '')
        .replace('Quitar el paréntesis', '')
        .replace('Juntar las x', ''),
    ),
  );
  assert.deepEqual(lines, [
    'x + (x + 10) = 70',
    'x + x + 10 = 70',
    '2x + 10 = 70',
    '2x = 70 − 10',
    '2x = 60',
    'x = 60 ÷ 2 = 30',
  ]);
});

test('answer: both amounts; swapped and halving are mistakes', () => {
  const question = fillTemplate(template, lengths, at('answer'));
  assert.equal(
    plain(question.answer),
    'Cinta amarilla: 30 cm y cinta verde: 40 cm',
  );
  assert.equal(question.options.length, 3);
  assert.ok(
    question.options
      .map(plain)
      .includes('Cinta amarilla: 40 cm y cinta verde: 30 cm'),
  );
  assert.ok(question.options.map(plain).includes('35 cm y 45 cm'));
});

test('check: both conditions of the story', () => {
  const question = fillTemplate(template, lengths, at('check'));
  assert.equal(question.answer, '70');
  assert.deepEqual(sorted(question.options), ['60', '70', '80']);
  assert.deepEqual(question.notebook.map(plain), [
    'x + (x + 10) = 70',
    '30 + 40 = 70',
    '40 − 30 = 10',
  ]);
});

test('every question of every generated problem has distinct options', () => {
  const problems = [
    ...Array.from({ length: 300 }, (_, i) =>
      smallComparisonNumbers(seeded(i + 1)),
    ),
    ...Array.from({ length: 300 }, (_, i) => comparisonNumbers(seeded(i + 1))),
  ];
  for (const numbers of problems) {
    template.cases.forEach(({ step }, caseIndex) => {
      // `count` is only in the small problem, which has a trial number
      if (step === 'solve' || (step === 'count' && !numbers.trial)) return;
      const { options, answer } = fillTemplate(template, numbers, caseIndex);
      const shown = `${step} ${JSON.stringify(numbers)}`;
      assert.equal(new Set(options).size, options.length, shown);
      assert.ok(options.includes(answer), shown);
    });
  }
});

test('expressions never break: no plain space inside an equation', () => {
  const question = fillTemplate(template, lengths, at('equation'));
  for (const option of question.options) {
    assert.ok(!option.includes(' '), option);
  }
});

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

test('one outline at a time: the total, one ribbon, or none', () => {
  const focusOf = (step) =>
    fillTemplate(small, lengths, at(step)).comparisonBar.focus;
  assert.equal(focusOf('count'), 'together');
  assert.equal(focusOf('discover'), 'none');
  assert.equal(focusOf('unknown'), 'short');
  assert.equal(focusOf('case'), 'long');
  assert.equal(focusOf('equation'), 'together');
});

test('count writes the trial number inside the ribbons; the shared stage asks with ?', () => {
  assert.equal(
    fillTemplate(small, lengths, at('count')).comparisonBar.label,
    '25',
  );
  assert.equal(
    fillTemplate(small, lengths, at('discover')).comparisonBar.label,
    '?',
  );
});

test('count draws the trial numbers: the brace asks, and the widths are the trial ones', () => {
  // trial 25 and d 10: the short bar is 25 of 35, not 30 of 40
  const { comparisonBar } = fillTemplate(small, lengths, at('count'));
  assert.equal(comparisonBar.total, '?');
  assert.deepEqual(comparisonBar.widths, { long: 100, short: 71, extra: 29 });
  // The other stages say the real total
  assert.equal(fillTemplate(small, lengths, at('cut')).comparisonBar.total, 70);
});
