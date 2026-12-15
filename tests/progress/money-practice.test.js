import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import {
  THINGS,
  BUYERS,
  moneyNumbers,
} from '../../public/progress/js/money.js';

const STEPS = ['unknown', 'group', 'equation', 'solve', 'answer', 'check'];
const template = {
  type: 'money',
  cases: STEPS.map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{name} compró {purchase}. Pagó {paid}.',
    ask: 'ask',
    hint: 'hint',
    ifWrong:
      'La x es el precio de {oneThing}: {count} {things}, {count} cajas.',
    ifRight: '{repeated} = {group}',
    solution: '{equation}',
  })),
};
const at = (step) => STEPS.indexOf(step);
const index = (list, word) => list.findIndex((item) => item === word);
const thing = (singular) => THINGS.findIndex((t) => t.singular === singular);

// The task: 3 pencils and a notebook of 15, 45 in all: 3x + 15 = 45, x = 10
const pencils = {
  n: 3,
  x: 10,
  c: 15,
  total: 45,
  thing: thing('lápiz'),
  lone: thing('cuaderno'),
  buyer: index(BUYERS, 'Ana'),
  loneFirst: false,
};
// The notebook first: 15 + 3x = 45
const notebookFirst = { ...pencils, loneFirst: true };
// A feminine thing: 4 rulers and a pencil of 12, 100 in all: 4x + 12 = 100
const rulers = {
  n: 4,
  x: 22,
  c: 12,
  total: 100,
  thing: thing('regla'),
  lone: thing('lápiz'),
  buyer: index(BUYERS, 'Luis'),
  loneFirst: false,
};

const plain = (text) =>
  text.replaceAll(' ', ' ').replace(/<\/?mark[^>]*>/g, '');

test('the statement names the purchases in the order of the story', () => {
  const question = fillTemplate(template, pencils, at('unknown'));
  assert.equal(
    question.prompt,
    'Ana compró 3 lápices y un cuaderno de 15 lempiras. Pagó 45 lempiras.',
  );
  const first = fillTemplate(template, notebookFirst, at('unknown'));
  assert.equal(
    first.prompt,
    'Ana compró un cuaderno de 15 lempiras y 3 lápices. Pagó 45 lempiras.',
  );
  // A feminine thing and a masculine one
  assert.match(
    fillTemplate(template, rulers, at('unknown')).prompt,
    /^Luis compró 4 reglas y un lápiz de 12/,
  );
});

test('unknown: x is the price of one thing, not of the group, the other thing or the total', () => {
  const question = fillTemplate(template, pencils, at('unknown'));
  assert.equal(question.answer, 'El precio de un lápiz');
  assert.deepEqual(
    [...question.options].sort(),
    [
      'El precio de un lápiz',
      'El precio de los 3 lápices',
      'El precio del cuaderno',
      'Lo que pagó en total',
    ].sort(),
  );
  assert.equal(
    question.ifWrong,
    'La x es el precio de un lápiz: 3 lápices, 3 cajas.',
  );
  // "de la regla", not "del regla"
  const feminine = fillTemplate(
    template,
    { ...rulers, thing: thing('lápiz'), lone: thing('regla') },
    at('unknown'),
  );
  assert.ok(feminine.options.includes('El precio de la regla'));
  assert.ok(plain(question.prompt).length > 0);
});

test('group: n equal boxes cost nx, not x + n and not x', () => {
  const question = fillTemplate(template, pencils, at('group'));
  assert.equal(question.answer, '3x');
  assert.deepEqual(
    question.options.map(plain).sort(),
    ['3x', 'x + 3', 'x'].sort(),
  );
  assert.equal(plain(question.ifRight), 'x + x + x = 3x');
  // Five boxes: the sum is written out in full
  const five = fillTemplate(template, { ...pencils, n: 5, x: 8 }, at('group'));
  assert.equal(plain(five.ifRight), 'x + x + x + x + x = 5x');
});

test('equation: the right one and the three real mistakes, in the order of the story', () => {
  const question = fillTemplate(template, pencils, at('equation'));
  assert.equal(plain(question.answer), '3x + 15 = 45');
  assert.deepEqual(question.options.map(plain).sort(), [
    '15x + 3 = 45', // the number multiplies the wrong thing
    '3 + x + 15 = 45', // the data added
    '3x + 15 = 45',
    'x + 15 = 45', // the 3 forgotten
  ]);
  const first = fillTemplate(template, notebookFirst, at('equation'));
  assert.equal(plain(first.answer), '15 + 3x = 45');
  assert.deepEqual(first.options.map(plain).sort(), [
    '15 + 3 + x = 45',
    '15 + 3x = 45',
    '15 + x = 45',
    '3 + 15x = 45',
  ]);
});

test('equation: the right equation is also in the texts', () => {
  const question = fillTemplate(template, notebookFirst, at('equation'));
  assert.equal(plain(question.solution), '15 + 3x = 45');
});

test('equation: no expression can break across two lines', () => {
  const question = fillTemplate(template, pencils, at('equation'));
  for (const option of question.options) {
    assert.ok(!option.includes(' '), option);
  }
});

test('answer: one thing costs x, with its unit; not the group and not the other thing', () => {
  const question = fillTemplate(template, pencils, at('answer'));
  assert.equal(plain(question.answer), '10 lempiras');
  assert.deepEqual(question.options.map(plain).sort(), [
    '10 lempiras',
    '15 lempiras', // the notebook
    '30 lempiras', // the 3 pencils
  ]);
  // The unit never goes to the next line
  for (const option of question.options) assert.ok(!option.includes(' '));
});

test('solve: the equation of the story, solved as in exercise 1.9', () => {
  const question = fillTemplate(template, pencils, at('solve'));
  assert.equal(question.answer, '10');
  assert.equal(plain(question.notebook[0]), '3x + 15 = 45');
  const first = fillTemplate(template, notebookFirst, at('solve'));
  assert.equal(plain(first.notebook[0]), '15 + 3x = 45');
  assert.equal(plain(first.notebook[1]), '3x = 45 - 15'.replace('-', '−'));
  assert.equal(plain(first.notebook.at(-1)), 'x = 30 ÷ 3 = 10');
});

test('solve and check keep the words of the story for their texts', () => {
  const solve = fillTemplate(template, pencils, at('solve'));
  assert.match(solve.ifWrong, /3 lápices, 3 cajas/);
  assert.equal(solve.prompt.startsWith('Ana compró 3 lápices'), true);
  const check = fillTemplate(template, pencils, at('check'));
  assert.equal(plain(check.notebook.at(-1)), 'x = 10');
});

test('bar: says what the drawing shows at each step; the screen only draws it', () => {
  const bar = (numbers, step) => fillTemplate(template, numbers, at(step)).bar;
  // One equal box with the outline and a "?"
  assert.deepEqual(bar(pencils, 'unknown'), {
    count: 3,
    label: '?',
    focus: 'one',
    known: 15,
    total: 45,
    knownFirst: false,
    groupName: 'lápices',
    knownName: 'cuaderno',
  });
  // Now they read x, and all of them have the outline
  assert.deepEqual(
    [bar(pencils, 'group').label, bar(pencils, 'group').focus],
    ['x', 'all'],
  );
  // No outline while the equation is chosen, or in the steps that follow
  for (const step of ['equation', 'solve', 'check']) {
    assert.equal(bar(pencils, step).focus, 'none', step);
  }
  assert.equal(bar(pencils, 'answer').focus, 'one');
  // The known box goes where the story puts it
  assert.equal(bar(notebookFirst, 'unknown').knownFirst, true);
  // The names under the boxes: the group in plural, the other thing singular
  assert.deepEqual(
    [bar(rulers, 'group').groupName, bar(rulers, 'group').knownName],
    ['reglas', 'lápiz'],
  );
});

test('no step repeats an option, for many problems', () => {
  let state = 7;
  const random = (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
  for (let i = 0; i < 1500; i += 1) {
    const numbers = moneyNumbers(random);
    for (const step of STEPS) {
      const { options, answer } = fillTemplate(template, numbers, at(step));
      assert.equal(new Set(options).size, options.length, `${step} ${i}`);
      assert.ok(options.includes(answer), `${step} ${i}`);
    }
  }
});
