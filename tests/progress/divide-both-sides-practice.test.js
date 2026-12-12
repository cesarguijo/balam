import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// −3x = 12 (never the book's 5x = 40, 7x = −21 or −8x = −16)
const numbers = { coefficient: -3, right: 12 };
const template = {
  type: 'divide-both-sides',
  cases: ['cancel', 'both', 'result', 'check'].map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    ifWrong: 'wrong',
    ifRight: '{taken}',
    solution: '{solution}',
  })),
};

const plain = (text) =>
  text.replaceAll('\u00a0', ' ').replace(/<\/?mark>/g, '');

test('step 1: to undo a multiplication you divide', () => {
  const question = fillTemplate(template, { coefficient: 4, right: 12 }, 0);
  assert.equal(question.answer, 'Dividir entre 4');
  // The habit from exercise 1.5 (subtracting) and from 1.6 (multiplying)
  assert.deepEqual([...question.options].sort(), [
    'Dividir entre 4',
    'Multiplicar por 4',
    'Restar 4',
  ]);
});

test('step 1: a negative number divides with its minus, not without it', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, 'Dividir entre (−3)');
  assert.ok(question.options.includes('Dividir entre 3'));
  assert.ok(question.options.includes('Multiplicar por (−3)'));
});

test('step 2: the right side goes first, divided by the same number', () => {
  const question = fillTemplate(template, numbers, 1);
  assert.equal(plain(question.answer), '12 ÷ (−3)');
  // Forgetting the right side and turning the division around
  assert.ok(question.options.map(plain).includes('12'));
  assert.ok(question.options.map(plain).includes('(−3) ÷ 12'));
});

test('step 3: two negatives give a positive', () => {
  const question = fillTemplate(template, { coefficient: -8, right: -16 }, 2);
  assert.equal(question.answer, '2');
  assert.ok(question.options.includes('−2'));
  assert.equal(fillTemplate(template, numbers, 2).answer, '−4');
});

test('step 4: the check multiplies and gives back the right side', () => {
  const question = fillTemplate(template, numbers, 3);
  assert.equal(question.answer, '12');
  assert.ok(question.options.includes('−12'));
  assert.equal(
    plain(
      fillTemplate(
        { ...template, cases: [{ ...template.cases[0], prompt: '{check}' }] },
        numbers,
        0,
      ).prompt,
    ),
    '(−3) × (−4)',
  );
});

test('what is divided on both sides is marked, and only that', () => {
  const question = fillTemplate(template, numbers, 1);
  const [equation, line] = question.notebook;
  assert.ok(!equation.includes('<mark>'));
  assert.ok(
    line
      .replaceAll('\u00a0', ' ')
      .endsWith('<mark>÷ (−3)</mark> = 12 <mark>÷ (−3)</mark>'),
  );
  assert.equal((question.ifRight.match(/<mark>/g) ?? []).length, 2);
});

test('the notebook only has what the child has found so far', () => {
  assert.equal(fillTemplate(template, numbers, 0).notebook, undefined);
  for (const index of [2, 3]) {
    const lines = fillTemplate(template, numbers, index).notebook;
    assert.equal(lines.length, 3);
    assert.equal(plain(lines[2]), 'x = −4');
  }
});

test('every number the screen can make gives three different options', () => {
  for (const sign of [1, -1]) {
    for (let a = 2; a <= 9; a++) {
      for (let x = 2; x <= 9; x++) {
        for (const sx of [1, -1]) {
          if (a === x) continue;
          const nums = { coefficient: a * sign, right: a * sign * x * sx };
          for (let step = 0; step < 4; step++) {
            const { options, answer } = fillTemplate(template, nums, step);
            assert.equal(
              new Set(options).size,
              3,
              JSON.stringify([nums, step]),
            );
            assert.ok(options.includes(answer));
          }
        }
      }
    }
  }
});
