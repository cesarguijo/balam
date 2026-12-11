import { test } from 'node:test';
import assert from 'node:assert/strict';
import { veeCells } from '../../public/progress/js/vee.js';

// 3 + 4 × 5 = 3 + 20 = 23
const tokens = ['3', '+', '4', '×', '5'];
const steps = [[{ op: 3, result: '20' }], [{ op: 1, result: '23' }]];

const at = (cells, row, column) =>
  cells.find((cell) => cell.row === row && cell.column === column);

test('vee: the first row is the operation, one cell for each piece', () => {
  const { cells, columns } = veeCells(tokens, steps, { shown: 0 });
  assert.equal(columns, 5);
  assert.deepEqual(
    cells.map(({ text, row, column, span }) => [text, row, column, span]),
    [
      ['3', 1, 1, 1],
      ['+', 1, 2, 1],
      ['4', 1, 3, 1],
      ['×', 1, 4, 1],
      ['5', 1, 5, 1],
    ],
  );
});

test('vee: a step joins two numbers with two lines and a result below', () => {
  const { cells } = veeCells(tokens, steps, { shown: 1 });
  // One V in the row between: from the 4 to the 5, meeting under the ×
  const vee = at(cells, 2, 3);
  assert.equal(vee.kind, 'vee');
  assert.equal(vee.span, 3);
  assert.deepEqual(vee.lines, { width: 3.5, left: 0.5, right: 3, tip: 1.75 });
  // The result spans the three pieces it replaces; what is not done is copied
  const result = at(cells, 3, 3);
  assert.equal(result.text, '20');
  assert.equal(result.span, 3);
  assert.equal(at(cells, 3, 1).text, '3');
  assert.equal(at(cells, 3, 2).text, '+');
});

test('vee: the next step joins the result, which is wider', () => {
  const { cells, rows } = veeCells(tokens, steps);
  assert.equal(rows, 5);
  // One V from the 3 to the 20 (three columns wide), over the whole operation
  const vee = at(cells, 4, 1);
  assert.equal(vee.span, 5);
  assert.deepEqual(vee.lines, { width: 6, left: 0.5, right: 4.25, tip: 3 });
  const last = at(cells, 5, 1);
  assert.deepEqual([last.text, last.span], ['23', 5]);
});

test('vee: parentheses go away, but the lines start at the numbers', () => {
  const inParens = ['(', '12', '÷', '3', ')', '×', '4'];
  const joins = [[{ op: 2, wrap: 1, result: '4' }], [{ op: 1, result: '16' }]];
  const { cells } = veeCells(inParens, joins, { shown: 1 });
  // The V covers the parentheses; its lines start at the 12 and the 3, and
  // the tip is the center of the result, which covers them too
  const vee = at(cells, 2, 1);
  assert.equal(vee.span, 5);
  assert.deepEqual(vee.lines, { width: 5.7, left: 1.6, right: 4.6, tip: 2.85 });
  const result = at(cells, 3, 1);
  assert.deepEqual([result.text, result.span], ['4', 5]);
  assert.equal(at(cells, 3, 6).text, '×');
});

test('vee: two steps of the same row make two Vs', () => {
  const two = ['4', '×', '5', '-', '2', '×', '3'];
  const joins = [
    [
      { op: 1, result: '20' },
      { op: 5, result: '6' },
    ],
  ];
  const { cells } = veeCells(two, joins, { shown: 1 });
  assert.equal(cells.filter(({ kind }) => kind === 'vee').length, 2);
  assert.equal(at(cells, 3, 1).text, '20');
  assert.equal(at(cells, 3, 4).text, '-');
  assert.equal(at(cells, 3, 5).text, '6');
});

test('vee: a step that is asked shows "?" at the tip', () => {
  const { cells } = veeCells(tokens, steps, { shown: 1, unknown: true });
  const tip = at(cells, 3, 3);
  assert.equal(tip.text, '?');
  assert.equal(tip.kind, 'unknown');
});

test('vee: a number is as wide as its digits, a sign and a parenthesis differ', () => {
  const { units } = veeCells(['(', '12', '÷', '(-3)', ')'], []);
  assert.deepEqual(units, [0.6, 2, 1.5, 3, 0.6]);
});

test('vee: a join can take the minus before the first number', () => {
  // 18 − 6 × (−7): the minus goes with the 6, so 18 +42 is left
  const joins = [[{ op: 3, result: '+42', takesSign: true }]];
  const { cells } = veeCells(['18', '−', '6', '×', '(−7)'], joins);
  assert.deepEqual(
    cells
      .filter(({ row }) => row === 3)
      .map(({ text, column, span }) => [text, column, span]),
    [
      ['18', 1, 1],
      ['+', 2, 1],
      ['42', 3, 3],
    ],
  );
});

test('vee: the sign of that result joins it in the next step', () => {
  const joins = [
    [{ op: 3, result: '+42', takesSign: true }],
    [{ op: 1, result: '60' }],
  ];
  const { cells } = veeCells(['18', '−', '6', '×', '(−7)'], joins);
  assert.deepEqual(
    cells.filter(({ row }) => row === 5).map(({ text }) => text),
    ['60'],
  );
});
