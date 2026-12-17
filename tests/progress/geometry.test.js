import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  canDropOn,
  isCongruent,
  lengthInSquares,
  lineAcrossBoard,
  midpoint,
  labelSide,
  lineNameSpot,
  nextLetter,
  nextLineName,
  pointNear,
  pointToPull,
  letterSpots,
  rulerGrabbedAt,
  rulerNumberAt,
  rayAcrossBoard,
  snapToGrid,
  tapForPair,
  turnRuler,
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

describe('rayAcrossBoard', () => {
  // The board is 300 wide and 200 tall
  test('goes right along a horizontal ray, up to the edge', () => {
    const ray = rayAcrossBoard({ x: 100, y: 100 }, { x: 200, y: 100 }, board);
    assert.deepEqual(ray, {
      start: { x: 100, y: 100 },
      end: { x: 300, y: 100 },
    });
  });

  test('goes left when the second point is on the left', () => {
    const ray = rayAcrossBoard({ x: 100, y: 100 }, { x: 50, y: 100 }, board);
    assert.deepEqual(ray, { start: { x: 100, y: 100 }, end: { x: 0, y: 100 } });
  });

  test('goes up along an upright ray', () => {
    const ray = rayAcrossBoard({ x: 100, y: 100 }, { x: 100, y: 50 }, board);
    assert.deepEqual(ray, { start: { x: 100, y: 100 }, end: { x: 100, y: 0 } });
  });

  test('goes down along an upright ray', () => {
    const ray = rayAcrossBoard({ x: 100, y: 100 }, { x: 100, y: 150 }, board);
    assert.deepEqual(ray, {
      start: { x: 100, y: 100 },
      end: { x: 100, y: 200 },
    });
  });

  test('a slanted ray meets the bottom edge first', () => {
    const ray = rayAcrossBoard({ x: 100, y: 100 }, { x: 150, y: 150 }, board);
    assert.deepEqual(ray, {
      start: { x: 100, y: 100 },
      end: { x: 200, y: 200 },
    });
  });

  test('starts at the first point, not at the second', () => {
    const ray = rayAcrossBoard({ x: 150, y: 150 }, { x: 100, y: 100 }, board);
    assert.deepEqual(ray, { start: { x: 150, y: 150 }, end: { x: 0, y: 0 } });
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

describe('tapForPair', () => {
  const a = { name: 'A', x: 40, y: 40 };
  const b = { name: 'B', x: 80, y: 40 };

  test('the first point tapped is chosen, no pair yet', () => {
    assert.deepEqual(tapForPair(undefined, a), { chosen: a, pair: undefined });
  });

  test('a second point completes the pair', () => {
    assert.deepEqual(tapForPair(a, b), { chosen: undefined, pair: [a, b] });
  });

  test('the same point twice draws nothing and lets it go', () => {
    assert.deepEqual(tapForPair(a, a), { chosen: undefined, pair: undefined });
  });

  test('a tap where there is no point changes nothing', () => {
    assert.deepEqual(tapForPair(a, undefined), { chosen: a, pair: undefined });
    assert.deepEqual(tapForPair(undefined, undefined), {
      chosen: undefined,
      pair: undefined,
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

describe('lengthInSquares', () => {
  test('counts the squares of a horizontal segment', () => {
    const a = { x: 64, y: 192 };
    const b = { x: 192, y: 192 };
    assert.equal(lengthInSquares(a, b, 32), 4);
  });

  test('counts the squares of a vertical segment, in either order', () => {
    const a = { x: 64, y: 192 };
    const b = { x: 64, y: 96 };
    assert.equal(lengthInSquares(a, b, 32), 3);
    assert.equal(lengthInSquares(b, a, 32), 3);
  });

  test('a slanted segment can be a whole number: 3 across, 4 up is 5', () => {
    const a = { x: 32, y: 32 };
    const b = { x: 128, y: 160 };
    assert.equal(lengthInSquares(a, b, 32), 5);
  });

  test('a slanted segment is often not whole: one square across and up', () => {
    const a = { x: 32, y: 32 };
    const b = { x: 64, y: 64 };
    assert.ok(Math.abs(lengthInSquares(a, b, 32) - Math.SQRT2) < 1e-9);
    assert.equal(Number.isInteger(lengthInSquares(a, b, 32)), false);
  });
});

describe('isCongruent', () => {
  test('two horizontal segments of the same length are congruent', () => {
    const a = { x: 64, y: 64 };
    const b = { x: 192, y: 64 };
    const c = { x: 64, y: 128 };
    const d = { x: 192, y: 128 };
    assert.equal(isCongruent(a, b, c, d), true);
  });

  test('segments of different lengths are not congruent', () => {
    const a = { x: 64, y: 64 };
    const b = { x: 192, y: 64 };
    const c = { x: 64, y: 128 };
    const d = { x: 160, y: 128 };
    assert.equal(isCongruent(a, b, c, d), false);
  });

  test('direction does not matter: a horizontal and a vertical segment', () => {
    const a = { x: 64, y: 64 };
    const b = { x: 192, y: 64 };
    const c = { x: 64, y: 96 };
    const d = { x: 64, y: 224 };
    assert.equal(isCongruent(a, b, c, d), true);
  });

  test('two slanted segments of √2 squares are congruent, no decimals', () => {
    const a = { x: 32, y: 32 };
    const b = { x: 64, y: 64 };
    const c = { x: 160, y: 160 };
    const d = { x: 128, y: 192 };
    assert.equal(isCongruent(a, b, c, d), true);
  });
});

describe('midpoint', () => {
  test('the midpoint of a horizontal segment, on a crossing', () => {
    const a = { x: 64, y: 96 };
    const b = { x: 192, y: 96 };
    assert.deepEqual(midpoint(a, b, 32), { x: 128, y: 96, onCrossing: true });
  });

  test('a segment of 3 squares has its midpoint inside a square', () => {
    const a = { x: 64, y: 96 };
    const b = { x: 160, y: 96 };
    assert.deepEqual(midpoint(a, b, 32), { x: 112, y: 96, onCrossing: false });
  });

  test('on a slanted segment both axes must land on a crossing', () => {
    const a = { x: 64, y: 64 };
    const b = { x: 192, y: 160 };
    // x = 128 is a crossing, but y = 112 is in the middle of a square
    assert.deepEqual(midpoint(a, b, 32), { x: 128, y: 112, onCrossing: false });
  });
});

describe('canDropOn', () => {
  test('a free crossing accepts the dragged point', () => {
    const fixed = [
      { name: 'A', x: 64, y: 96 },
      { name: 'B', x: 192, y: 96 },
    ];
    assert.equal(canDropOn(fixed, { x: 128, y: 96 }), true);
  });

  test('a fixed point refuses the dragged point, A and B alike', () => {
    const fixed = [
      { name: 'A', x: 64, y: 96 },
      { name: 'B', x: 192, y: 96 },
    ];
    assert.equal(canDropOn(fixed, { x: 64, y: 96 }), false);
    assert.equal(canDropOn(fixed, { x: 192, y: 96 }), false);
  });
});

describe('line names', () => {
  test('the first line is ℓ, then m', () => {
    assert.equal(nextLineName([]), 'ℓ');
    assert.equal(nextLineName(['ℓ']), 'm');
  });

  test('the name is in from the end and above the line', () => {
    const spot = lineNameSpot({ x: 0, y: 50 }, { x: 100, y: 50 }, 10, board);
    assert.deepEqual(spot, { x: 80, y: 40 });
  });

  test('an upright line has its name to the right', () => {
    const spot = lineNameSpot({ x: 50, y: 0 }, { x: 50, y: 100 }, 10, board);
    assert.deepEqual(spot, { x: 60, y: 80 });
  });

  test('the name never leaves the board, whatever the line', () => {
    const phone = { width: 272, height: 272 };
    const crossings = [];
    for (let x = 32; x <= 224; x += 32) {
      for (let y = 32; y <= 224; y += 32) crossings.push({ x, y });
    }
    for (const a of crossings) {
      for (const b of crossings) {
        if (a === b) continue;
        const { start, end } = lineAcrossBoard(a, b, phone);
        const { x, y } = lineNameSpot(start, end, 12, phone);
        assert.ok(Math.min(x, y, 272 - x, 272 - y) >= 12, `${x}, ${y}`);
      }
    }
  });
});

describe('rulerNumberAt', () => {
  test('a point 4 squares to the right of the 0 is on number 4', () => {
    const ruler = { x: 32, y: 64 };
    assert.equal(rulerNumberAt(ruler, { x: 160, y: 64 }, 32), 4);
  });

  test('a point below the edge of the ruler has no number', () => {
    const ruler = { x: 32, y: 64 };
    assert.equal(rulerNumberAt(ruler, { x: 160, y: 96 }, 32), undefined);
  });

  test('a point before the 0 or past the 6 has no number', () => {
    const ruler = { x: 64, y: 64 };
    assert.equal(rulerNumberAt(ruler, { x: 32, y: 64 }, 32), undefined);
    assert.equal(rulerNumberAt(ruler, { x: 288, y: 64 }, 32), undefined);
  });

  test('a turned ruler counts downwards', () => {
    const ruler = { x: 64, y: 32, vertical: true };
    assert.equal(rulerNumberAt(ruler, { x: 64, y: 128 }, 32), 3);
    assert.equal(rulerNumberAt(ruler, { x: 96, y: 128 }, 32), undefined);
  });
});

describe('turnRuler', () => {
  test('turns a horizontal ruler downwards, with the 0 in place', () => {
    assert.deepEqual(turnRuler({ x: 64, y: 96 }), {
      x: 64,
      y: 96,
      vertical: true,
    });
  });

  test('turning twice leaves it horizontal again', () => {
    assert.deepEqual(turnRuler(turnRuler({ x: 64, y: 96 })), {
      x: 64,
      y: 96,
      vertical: false,
    });
  });
});

describe('rulerGrabbedAt', () => {
  const ruler = { x: 64, y: 64 };

  test('a finger on the body of the ruler grabs it', () => {
    assert.equal(rulerGrabbedAt(ruler, { x: 128, y: 100 }, 32), true);
  });

  test('a finger next to the edge does not: there it puts a point', () => {
    assert.equal(rulerGrabbedAt(ruler, { x: 128, y: 74 }, 32), false);
  });

  test('a finger above, below or past the ends does not', () => {
    assert.equal(rulerGrabbedAt(ruler, { x: 128, y: 40 }, 32), false);
    assert.equal(rulerGrabbedAt(ruler, { x: 128, y: 140 }, 32), false);
    assert.equal(rulerGrabbedAt(ruler, { x: 30, y: 100 }, 32), false);
    assert.equal(rulerGrabbedAt(ruler, { x: 290, y: 100 }, 32), false);
  });

  test('a turned ruler has its body to the left of the edge', () => {
    const turned = { x: 128, y: 32, vertical: true };
    assert.equal(rulerGrabbedAt(turned, { x: 90, y: 100 }, 32), true);
    assert.equal(rulerGrabbedAt(turned, { x: 160, y: 100 }, 32), false);
  });
});

test('tapForPair: two points without a name are still two points', () => {
  // Points waiting for their letter (ADR 0151): only the place tells them apart
  const a = { name: null, x: 64, y: 64 };
  const b = { name: null, x: 224, y: 64 };
  assert.deepEqual(tapForPair(a, b), { chosen: undefined, pair: [a, b] });
});

describe('letterSpots', () => {
  const board = { width: 256, height: 128 };
  const at = (...xs) => xs.map((x) => ({ x, y: 64 }));
  const xs = (spots) => spots.map((spot) => spot.x);

  test('puts each box right above its point', () => {
    assert.deepEqual(letterSpots(at(32, 128), 32, board), [
      { x: 32, y: 32 },
      { x: 128, y: 32 },
    ]);
  });

  test('moves apart boxes that would overlap', () => {
    assert.deepEqual(
      xs(letterSpots(at(64, 96, 128), 32, board)),
      [64, 100, 136],
    );
  });

  test('keeps them inside the board at the right edge', () => {
    assert.deepEqual(
      xs(letterSpots(at(160, 192, 224), 32, board)),
      [160, 196, 232],
    );
    assert.deepEqual(
      xs(letterSpots(at(192, 224, 240), 32, board)),
      [168, 204, 240],
    );
  });

  test('answers in the order of the points, not from left to right', () => {
    assert.deepEqual(xs(letterSpots(at(128, 32), 32, board)), [128, 32]);
  });

  test('goes below a point too close to the top', () => {
    const [spot] = letterSpots([{ x: 32, y: 16 }], 32, board);
    assert.deepEqual(spot, { x: 32, y: 48 });
  });
});

describe('labelSide', () => {
  const p = { x: 3, y: 3 };
  test('up and to the right when no line goes there, as in the book', () => {
    const ends = [
      { x: 1, y: 3 },
      { x: 5, y: 3 },
    ];
    assert.deepEqual(labelSide(p, ends), { x: 1, y: -1 });
  });
  test('moves to the left when both lines go to the right', () => {
    const ends = [
      { x: 5, y: 1 },
      { x: 5, y: 5 },
    ];
    assert.deepEqual(labelSide(p, ends), { x: -1, y: -1 });
  });
  test('goes under when both lines go up', () => {
    const ends = [
      { x: 1, y: 1 },
      { x: 5, y: 1 },
    ];
    assert.deepEqual(labelSide(p, ends), { x: 1, y: 1 });
  });
});

describe('pointToPull', () => {
  const given = { name: 'P', x: 40, y: 40 };
  const added = { name: 'S', x: 120, y: 40 };
  const points = [given, added];

  test('picks a point the pupil added', () => {
    assert.equal(pointToPull(points, [given], { x: 125, y: 42 }, 24), added);
  });

  test('never picks a point the question gave', () => {
    assert.equal(pointToPull(points, [given], { x: 42, y: 40 }, 24), undefined);
  });

  test('a given point under the finger wins over an added one nearby', () => {
    const close = { name: 'T', x: 60, y: 40 };
    assert.equal(
      pointToPull([given, close], [given], { x: 45, y: 40 }, 24),
      undefined,
    );
  });

  test('a free touch picks nothing', () => {
    assert.equal(
      pointToPull(points, [given], { x: 200, y: 200 }, 24),
      undefined,
    );
  });
});
