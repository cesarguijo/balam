import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { BUYERS } from '../../public/progress/js/money.js';
import { MEDIA, PLACES } from '../../public/progress/js/catch-up.js';

// Exercise 2.3 (ADR 0146). Texts here are short: they only show which
// blanks each step can use. The real texts are tested in catch-up-lesson.test.js.
const template = {
  type: 'catch-up',
  cases: [
    'count-head',
    'count-gap',
    'discover',
    'unknown',
    'case-second',
    'case-first',
    'equation',
    'solve',
    'answer',
    'check',
  ].map((id) => ({
    step: id.split('-')[0],
    which: id.split('-')[1],
    mustBeRight: true,
    prompt: '{statement}',
    ask: 'ask',
    hint: 'hint',
    ifWrong: 'wrong',
    ifRight: 'right',
    solution: '{equation}',
  })),
};
const at = (id) =>
  template.cases.findIndex(
    (c) => `${c.step}-${c.which}` === id || c.step === id,
  );
const plain = (text) => text.replaceAll(' ', ' ');
const sorted = (list) => [...list].sort();

// Gloria's task: 50 km/h, 2 hours later 70 km/h, x = 5 (car, faster one second)
const task = {
  medium: MEDIA.findIndex(({ id }) => id === 'car'),
  place: PLACES.indexOf('el pueblo'),
  first: BUYERS.indexOf('Ana'),
  second: BUYERS.indexOf('Luis'),
  v1: 30,
  v2: 50,
  h: 2,
  x: 3,
  d: 20,
  head: 60,
  distance: 150,
  fasterFirst: false,
};

test('the statement names both, the place with its "de", and the speeds with unit', () => {
  const { prompt } = fillTemplate(template, task, at('count-head'));
  assert.equal(
    plain(prompt),
    'Ana sale del pueblo en auto a 30 km/h. 2 horas después sale Luis por el mismo camino a 50 km/h. ¿Cuánto tiempo después de salir Luis alcanza a Ana?',
  );
});

test('count-head: the km of the head start, not a speed', () => {
  const question = fillTemplate(template, task, at('count-head'));
  assert.equal(question.answer, '60');
  assert.deepEqual(sorted(question.options), ['30', '50', '60']);
  assert.equal(question.chaseBar.focus, 'head');
  assert.equal(question.chaseBar.toScale, true);
});

test('count-gap: the difference, not the sum of the speeds', () => {
  const question = fillTemplate(template, task, at('count-gap'));
  assert.equal(question.answer, '20');
  assert.deepEqual(sorted(question.options), ['20', '50', '80']);
  assert.equal(question.chaseBar.focus, 'gap');
});

test('discover: x, the hours of the first one, or the head start', () => {
  const question = fillTemplate(template, task, at('discover'));
  assert.equal(question.answer, '3');
  assert.deepEqual(sorted(question.options), ['2', '3', '5']);
  // Stage 2 brings the gap table: 60, 40, 20, 0
  assert.deepEqual(
    question.chaseBar.gap.map(({ gap }) => gap),
    [60, 40, 20, 0],
  );
});

test('unknown: x is the time of the one who leaves later', () => {
  const question = fillTemplate(template, task, at('unknown'));
  assert.equal(question.answer, 'El tiempo que viaja Luis');
  assert.equal(question.options.length, 4);
  assert.equal(question.chaseBar.toScale, false);
  assert.equal(question.chaseBar.gap, undefined);
});

test('case-second: speed times x; the sum is a mistake', () => {
  const question = fillTemplate(template, task, at('case-second'));
  assert.equal(question.answer, '50x');
  assert.equal(question.options.length, 3);
  assert.ok(question.options.map(plain).includes('50 + x'));
  assert.ok(question.options.map(plain).includes('50(2 + x)'));
});

test('case-first: the head start goes inside the parentheses', () => {
  const question = fillTemplate(template, task, at('case-first'));
  assert.equal(plain(question.answer), '30(2 + x)');
  assert.equal(question.options.length, 4);
  assert.ok(question.options.map(plain).includes('30x + 2'));
  assert.ok(question.options.map(plain).includes('30(x − 2)'));
});

test('equation: the same point, with either side first', () => {
  assert.equal(
    plain(fillTemplate(template, task, at('equation')).answer),
    '30(2 + x) = 50x',
  );
  assert.equal(
    plain(
      fillTemplate(template, { ...task, fasterFirst: true }, at('equation'))
        .answer,
    ),
    '50x = 30(2 + x)',
  );
});

test('solve: x, with its lines written without "− 0"', () => {
  const question = fillTemplate(template, task, at('solve'));
  assert.equal(question.answer, '3');
  assert.equal(new Set(question.options).size, 3);
  assert.equal(question.notebook.length, 6);
  assert.doesNotMatch(plain(question.notebook.join('')), /− 0/);
  assert.match(plain(question.notebook[0]), /^30\(2 \+ x\) = 50x/);
  const faster = fillTemplate(
    template,
    { ...task, fasterFirst: true },
    at('solve'),
  );
  assert.match(plain(faster.notebook[0]), /^50x = 30\(2 \+ x\)/);
});

test('solve: the options never repeat, even when the head start is x', () => {
  // Bicycle, 10 km/h for 1 hour, x = 10: head = 10 = x
  const odd = {
    ...task,
    v1: 10,
    v2: 11,
    h: 1,
    x: 10,
    d: 1,
    head: 10,
    distance: 110,
  };
  const question = fillTemplate(template, odd, at('solve'));
  assert.equal(question.answer, '10');
  assert.equal(new Set(question.options).size, 3);
});

test('answer: the time of the second one, with unit; not the first one or the km', () => {
  const question = fillTemplate(template, task, at('answer'));
  assert.equal(plain(question.answer), '3 horas');
  assert.deepEqual(sorted(question.options.map(plain)), [
    '150 km',
    '3 horas',
    '5 horas',
  ]);
  // One time unit is singular
  const one = { ...task, x: 1 };
  assert.equal(
    plain(fillTemplate(template, one, at('answer')).answer),
    '1 hora',
  );
});

test('check: the distance both travelled, not the one without the head start', () => {
  const question = fillTemplate(template, task, at('check'));
  assert.equal(question.answer, '150');
  assert.deepEqual(sorted(question.options), ['150', '250', '90']);
  assert.equal(plain(question.notebook.at(-2)), '30 × 5 = 150');
  assert.equal(plain(question.notebook.at(-1)), '50 × 3 = 150');
});
