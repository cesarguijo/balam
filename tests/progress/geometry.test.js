import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  lineAcrossBoard,
  nextLetter,
  pointNear,
  snapToGrid,
  tapForLine,
  undoLast,
} from '../../public/progress/js/geometry.js';

const board = { width: 300, height: 200 };

describe('snapToGrid', () => {
  test('moves a touch to the nearest grid crossing', () => {
    assert.deepEqual(snapToGrid({ x: 23, y: 38 }, 20, board), {
      x: 20,
      y: 40,
    });
  });

  test('a touch halfway between two crossings goes to the larger one', () => {
    assert.deepEqual(snapToGrid({ x: 30, y: 50 }, 20, board), {
      x: 40,
      y: 60,
    });
  });

  test('a touch near the edge stays one square inside the board', () => {
    assert.deepEqual(snapToGrid({ x: 4, y: 196 }, 20, board), {
      x: 20,
      y: 180,
    });
  });

  test('on a board that is not a whole number of squares, stays on the grid', () => {
    const narrow = { width: 310, height: 200 };
    assert.deepEqual(snapToGrid({ x: 305, y: 100 }, 20, narrow), {
      x: 280,
      y: 100,
    });
  });
});

describe('nextLetter', () => {
  test('the first point is A', () => {
    assert.equal(nextLetter([]), 'A');
  });

  test('after A and B comes C', () => {
    assert.equal(nextLetter(['A', 'B']), 'C');
  });

  test('after A and C comes D, never a name already used', () => {
    assert.equal(nextLetter(['A', 'C']), 'D');
  });
});

describe('lineAcrossBoard', () => {
  test('a flat line goes from the left edge to the right edge', () => {
    const a = { x: 40, y: 100 };
    const b = { x: 80, y: 100 };
    assert.deepEqual(lineAcrossBoard(a, b, board), {
      start: { x: 0, y: 100 },
      end: { x: 300, y: 100 },
    });
  });

  test('a slanted line keeps its slope to both edges', () => {
    // Slope 1/2: for every 20 to the right, 10 down
    const a = { x: 40, y: 20 };
    const b = { x: 60, y: 30 };
    assert.deepEqual(lineAcrossBoard(a, b, board), {
      start: { x: 0, y: 0 },
      end: { x: 300, y: 150 },
    });
  });

  test('an upright line goes from the top edge to the bottom edge', () => {
    const a = { x: 100, y: 40 };
    const b = { x: 100, y: 80 };
    assert.deepEqual(lineAcrossBoard(a, b, board), {
      start: { x: 100, y: 0 },
      end: { x: 100, y: 200 },
    });
  });

  test('a steep line leaves through the top and the bottom edges', () => {
    // Slope 2: for every 20 to the right, 40 down
    const a = { x: 100, y: 40 };
    const b = { x: 120, y: 80 };
    assert.deepEqual(lineAcrossBoard(a, b, board), {
      start: { x: 80, y: 0 },
      end: { x: 180, y: 200 },
    });
  });

  test('a line going up leaves through the bottom and the top edges', () => {
    // Slope −2: for every 20 to the right, 40 up
    const a = { x: 100, y: 160 };
    const b = { x: 120, y: 120 };
    assert.deepEqual(lineAcrossBoard(a, b, board), {
      start: { x: 80, y: 200 },
      end: { x: 180, y: 0 },
    });
  });
});

describe('pointNear', () => {
  const a = { name: 'A', x: 40, y: 40 };
  const b = { name: 'B', x: 80, y: 40 };

  test('finds nothing on an empty board', () => {
    assert.equal(pointNear([], { x: 40, y: 40 }, 24), undefined);
  });

  test('finds a point touched inside its circle', () => {
    assert.equal(pointNear([a], { x: 50, y: 45 }, 24), a);
  });

  test('ignores a point touched outside its circle', () => {
    assert.equal(pointNear([a], { x: 64, y: 40 }, 24), undefined);
  });

  test('picks the nearest one when two circles overlap', () => {
    assert.equal(pointNear([a, b], { x: 62, y: 40 }, 24), b);
  });
});

describe('tapForLine', () => {
  const a = { name: 'A', x: 40, y: 40 };
  const b = { name: 'B', x: 80, y: 40 };

  test('the first point tapped is chosen, no line yet', () => {
    assert.deepEqual(tapForLine(undefined, a), { chosen: a, line: undefined });
  });

  test('a second point draws the line through both', () => {
    assert.deepEqual(tapForLine(a, b), { chosen: undefined, line: [a, b] });
  });

  test('the same point twice draws nothing and lets it go', () => {
    assert.deepEqual(tapForLine(a, a), { chosen: undefined, line: undefined });
  });

  test('a tap where there is no point changes nothing', () => {
    assert.deepEqual(tapForLine(a, undefined), { chosen: a, line: undefined });
    assert.deepEqual(tapForLine(undefined, undefined), {
      chosen: undefined,
      line: undefined,
    });
  });
});

describe('undoLast', () => {
  const a = { name: 'A', x: 40, y: 40 };
  const b = { name: 'B', x: 80, y: 40 };
  const ab = [a, b];

  test('takes away the last point', () => {
    const drawing = { points: [a, b], lines: [], history: ['point', 'point'] };
    assert.deepEqual(undoLast(drawing), {
      points: [a],
      lines: [],
      history: ['point'],
    });
  });

  test('takes away the last line and keeps its points', () => {
    const drawing = {
      points: [a, b],
      lines: [ab],
      history: ['point', 'point', 'line'],
    };
    assert.deepEqual(undoLast(drawing), {
      points: [a, b],
      lines: [],
      history: ['point', 'point'],
    });
  });

  test('never takes away the points the board started with', () => {
    const drawing = { points: [a, b], lines: [], history: [] };
    assert.deepEqual(undoLast(drawing), drawing);
  });
});
