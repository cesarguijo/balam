import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { seatTables } from '../../public/components/illustration/illustration.js';
import { notebookTable } from '../../public/components/notebook/notebook.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[0].exercises.find(({ number }) => number === 1);
const template = exercise.practiceTemplate;
// Two different numbers of tables, from 4 to 9
const numbers = { sizes: [4, 5] };

test('seats practice: exercise 1.1 has a practice with six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('seats practice: one table seats 6, worked, with the ends said apart', () => {
  // 4 × 1 + 2 = 6
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, '6');
  assert.ok(question.prompt.includes('4 × 1 + 2'));
  assert.deepEqual(question.illustration, { name: 'seat-tables', tables: 1 });
  // Six is also "6 × 1", so that mistake is left out
  assert.deepEqual([...question.options].sort(), ['4', '6', '8']);
});

test('seats practice: two tables is not 6 × 2, the ends do not double', () => {
  // 4 × 2 + 2 = 10
  const { answer, options, illustration } = fillTemplate(template, numbers, 1);
  assert.equal(answer, '10');
  assert.ok(options.includes('12')); // 6 × 2
  assert.equal(new Set(options).size, 3);
  assert.deepEqual(illustration, { name: 'seat-tables', tables: 2 });
});

test('seats practice: the edge is said out loud, 12 is not right', () => {
  const { prompt, ask, hint, answer, options } = fillTemplate(
    template,
    numbers,
    2,
  );
  assert.ok(prompt.includes('6 personas'));
  assert.ok(prompt.includes('12'));
  assert.ok(ask.includes('2 mesas'));
  assert.ok(hint.includes('puntas'));
  assert.equal(answer, '10');
  assert.ok(options.includes('12'));
});

test('seats practice: three tables, and forgetting the ends is a mistake', () => {
  // 4 × 3 + 2 = 14; 6 × 3 = 18; 4 × 3 = 12
  const { answer, options } = fillTemplate(template, numbers, 3);
  assert.equal(answer, '14');
  assert.deepEqual([...options].sort(), ['12', '14', '18']);
});

test('seats practice: with no drawing until answered, the table number is the first size', () => {
  // 4 × 4 + 2 = 18
  const question = fillTemplate(template, numbers, 4);
  assert.equal(question.answer, '18');
  assert.equal(question.illustration, undefined);
  assert.deepEqual(question.answeredIllustration, {
    name: 'seat-tables',
    tables: 4,
  });
  assert.ok(question.ifRight.includes('4 × 4 + 2'));
});

test('seats practice: the last question uses the second size, with no help', () => {
  // 4 × 5 + 2 = 22; 6 × 5 = 30; 4 × 5 = 20
  const { answer, options, hint } = fillTemplate(template, numbers, 5);
  assert.equal(answer, '22');
  assert.deepEqual([...options].sort(), ['20', '22', '30']);
  assert.equal(hint, undefined);
});

test('seats practice: no two options are the same, for any number of tables', () => {
  for (const tables of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const { answer, options } = fillTemplate(
      template,
      { sizes: [tables, tables] },
      4,
    );
    assert.equal(answer, String(4 * tables + 2));
    assert.equal(new Set(options).size, 3);
  }
});

test('seats practice: the answer is always among the options, whichever way they turn', () => {
  for (let caseIndex = 0; caseIndex < template.cases.length; caseIndex++) {
    const { answer, options } = fillTemplate(template, numbers, caseIndex);
    assert.ok(options.includes(answer));
  }
});

// The drawing

test('seat tables: 4 people around each table and 2 at the ends', () => {
  for (const tables of [1, 2, 6, 9]) {
    const svg = seatTables({ tables });
    assert.equal(svg.match(/<rect/g).length, tables);
    assert.equal(svg.match(/illustration__guest--end/g).length, 2);
    // Every person: 4 for each table and the 2 at the ends
    assert.equal(svg.match(/<circle/g).length, 4 * tables + 2);
  }
});

test('seat tables: the widest drawing still fits in 320 px', () => {
  const [, width] = seatTables({ tables: 9 }).match(/viewBox="0 0 (\d+)/);
  assert.ok(Number(width) <= 320);
});

// The notebook example: the book's "Complete la tabla"

test('seats notebook: three rows solved and three for the child to complete', () => {
  const { headers, rows } = exercise.notebookExample.table;
  assert.deepEqual(headers, ['Nº de mesas', 'PO', 'Respuesta']);
  assert.deepEqual(
    rows.map(([tables]) => tables),
    ['1', '2', '3', '4', '5', '6'],
  );
  // The first three are solved, as in the book
  for (const [tables, operation, answer] of rows.slice(0, 3)) {
    assert.equal(operation, `4 × ${tables} + 2`);
    assert.equal(answer, `${4 * Number(tables) + 2} personas`);
  }
  // The last three, the task, are left for the child
  for (const [, operation, answer] of rows.slice(3)) {
    assert.equal(operation, 'Llénalo tú');
    assert.equal(answer, 'Llénalo tú');
  }
  const html = notebookTable('Título', exercise.notebookExample.table);
  assert.equal(html.match(/<th /g).length, 3);
  assert.equal(html.match(/<td /g).length, 18);
});
