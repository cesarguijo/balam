import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  divisionCells,
  isBringDown,
  longDivision,
} from '../../public/progress/js/long-division.js';

test('long division: 17 ÷ 5 is 3 with remainder 2, then 3.4', () => {
  const { steps, quotient } = longDivision(17, 5);
  assert.equal(quotient, '3.4');
  assert.deepEqual(steps, [
    { partial: 17, digit: 3, product: 15, remainder: 2 },
    { partial: 20, digit: 4, product: 20, remainder: 0 },
  ]);
});

test('long division: 75 ÷ 3 brings down the 5 after the first step', () => {
  assert.deepEqual(longDivision(75, 3).steps, [
    { partial: 7, digit: 2, product: 6, remainder: 1 },
    { partial: 15, digit: 5, product: 15, remainder: 0 },
  ]);
});

test('long division: 3 ÷ 5 adds a 0 after the point and gives 0.6', () => {
  const { steps, quotient } = longDivision(3, 5);
  assert.equal(quotient, '0.6');
  assert.deepEqual(steps, [
    { partial: 3, digit: 0, product: 0, remainder: 3 },
    { partial: 30, digit: 6, product: 30, remainder: 0 },
  ]);
});

test('long division: 1 ÷ 3 stops when the remainder 1 comes back', () => {
  const { steps, quotient, period } = longDivision(1, 3);
  assert.equal(quotient, '0.333…');
  assert.equal(period, '3');
  assert.deepEqual(steps, [
    { partial: 1, digit: 0, product: 0, remainder: 1 },
    { partial: 10, digit: 3, product: 9, remainder: 1 },
  ]);
});

test('long division: 4 ÷ 33 has a period of two digits', () => {
  const { steps, quotient, period } = longDivision(4, 33);
  assert.equal(quotient, '0.121212…');
  assert.equal(period, '12');
  assert.deepEqual(steps, [
    { partial: 4, digit: 0, product: 0, remainder: 4 },
    { partial: 40, digit: 1, product: 33, remainder: 7 },
    { partial: 70, digit: 2, product: 66, remainder: 4 },
  ]);
});

test('long division: 1 ÷ 6 has a digit before the period', () => {
  const { steps, quotient, period } = longDivision(1, 6);
  assert.equal(quotient, '0.1666…');
  assert.equal(period, '6');
  assert.deepEqual(steps, [
    { partial: 1, digit: 0, product: 0, remainder: 1 },
    { partial: 10, digit: 1, product: 6, remainder: 4 },
    { partial: 40, digit: 6, product: 36, remainder: 4 },
  ]);
});

/**
 * Writes the cells as lines of text, so a test shows the drawing as it looks.
 * @param {{ cells: { text: string, row: number, column: number }[] }} drawing
 * @returns {string[]}
 */
function asText({ cells }) {
  const lines = [];
  for (const { text, row, column, kind } of cells) {
    if (kind === 'point') continue;
    const line = (lines[row - 1] ?? '').padEnd(column - 1);
    lines[row - 1] = line.slice(0, column - 1) + text + line.slice(column);
  }
  return Array.from(lines, (line) => (line ?? '').trimEnd());
}

test('division cells: 17 ÷ 5 with the divisor on the left, quotient on top (CNB)', () => {
  assert.deepEqual(asText(divisionCells(17, 5)), [
    '   3',
    '5 17',
    ' -15',
    '   2',
  ]);
});

test('division cells: 75 ÷ 3 brings the 5 down next to the remainder', () => {
  assert.deepEqual(asText(divisionCells(75, 3)), [
    '  25',
    '3 75',
    ' -6',
    '  15',
    ' -15',
    '   0',
  ]);
});

test('division cells: 3 ÷ 5 gives 0, remainder 3, with no "-0" row', () => {
  assert.deepEqual(asText(divisionCells(3, 5)), ['  0', '5 3', '  3']);
});

test('division cells: tells how many columns the grid has', () => {
  assert.equal(divisionCells(17, 5).columns, 4);
});

test('division cells: with 0 steps shown, only the divisor and the dividend', () => {
  assert.deepEqual(asText(divisionCells(17, 5, { shown: 0 })), ['', '5 17']);
});

// 75 ÷ 3 revealed one piece at a time: the digit of the quotient, the
// product, the remainder, and the digit that comes down
test('division cells: piece 1 is the digit of the quotient', () => {
  assert.deepEqual(asText(divisionCells(75, 3, { shown: 1 })), ['  2', '3 75']);
});

test('division cells: piece 2 adds the product with its minus sign', () => {
  assert.deepEqual(asText(divisionCells(75, 3, { shown: 2 })), [
    '  2',
    '3 75',
    ' -6',
  ]);
});

test('division cells: piece 3 adds the remainder', () => {
  assert.deepEqual(asText(divisionCells(75, 3, { shown: 3 })), [
    '  2',
    '3 75',
    ' -6',
    '  1',
  ]);
});

test('division cells: piece 4 brings the next digit down', () => {
  assert.deepEqual(asText(divisionCells(75, 3, { shown: 4 })), [
    '  2',
    '3 75',
    ' -6',
    '  15',
  ]);
});

test('division cells: the last step has no digit to bring down', () => {
  // 17 ÷ 5 has one step: three pieces are all there is
  assert.deepEqual(
    asText(divisionCells(17, 5, { shown: 3 })),
    asText(divisionCells(17, 5)),
  );
});

test('division cells with decimals: 7 ÷ 4 keeps dividing until nothing is left', () => {
  assert.deepEqual(asText(divisionCells(7, 4, { decimals: true })), [
    '  175',
    '4 7',
    ' -4',
    '  30',
    ' -28',
    '   20',
    '  -20',
    '    0',
  ]);
});

test('division cells with decimals: the point goes after the 7 and after the 1', () => {
  const { cells } = divisionCells(7, 4, { decimals: true });
  const points = cells.filter(({ kind }) => kind === 'point');
  assert.deepEqual(
    points.map(({ text, row, column }) => ({ text, row, column })),
    [
      { text: '.', row: 1, column: 3 },
      { text: '.', row: 2, column: 3 },
    ],
  );
});

test('division cells with decimals: the point comes with the 0 that comes down', () => {
  const shownWith = (shown) =>
    divisionCells(7, 4, { decimals: true, shown }).cells.filter(
      ({ kind }) => kind === 'point',
    ).length;
  assert.equal(shownWith(3), 0); // the remainder is there, the point is not
  assert.equal(shownWith(4), 2);
});

test('division cells with decimals: tells the whole quotient and the columns', () => {
  const drawing = divisionCells(7, 4, { decimals: true });
  assert.equal(drawing.quotient, '1.75');
  assert.equal(drawing.remainder, 0);
  assert.equal(drawing.columns, 5);
});

test('division cells without decimals: stops at the remainder', () => {
  assert.equal(divisionCells(7, 4).quotient, '1');
  assert.equal(divisionCells(7, 4).remainder, 3);
});

test('division cells with decimals: 3 ÷ 5 writes 0, the point, and 30', () => {
  assert.deepEqual(asText(divisionCells(3, 5, { decimals: true })), [
    '  06',
    '5 3',
    '  30',
    ' -30',
    '   0',
  ]);
});

test('division cells with decimals: 2 ÷ 3 stops when the 2 comes back, with "…"', () => {
  assert.deepEqual(asText(divisionCells(2, 3, { decimals: true })), [
    '  06…',
    '3 2',
    '  20',
    ' -18',
    '   2',
  ]);
  assert.equal(divisionCells(2, 3, { decimals: true }).quotient, '0.666…');
});

test('division cells with decimals: 7 ÷ 33 repeats two digits', () => {
  assert.deepEqual(asText(divisionCells(7, 33, { decimals: true })), [
    // The test writes the 33 in one column, so it touches the 7
    '  021…',
    '337',
    '  70',
    ' -66',
    '   40',
    '  -33',
    '    7',
  ]);
});

test('is bring down: 75 ÷ 3 qualifies; the others do not', () => {
  assert.equal(isBringDown(75, 3), true); // 7 → 2, remainder 1; then 15 → 5
  assert.equal(isBringDown(12, 3), false); // 1 does not fit in 3 at all
  assert.equal(isBringDown(60, 3), false); // 6 is a multiple of 3: nothing left
  assert.equal(isBringDown(17, 3), false); // not exact
  assert.equal(isBringDown(30, 3), false); // the second digit of the quotient is 0
});
