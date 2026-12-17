import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  rayMistake,
  rayNumbers,
  rayPill,
  bisectorPill,
  movePill,
  segmentPill,
  figurePill,
} from '../../public/progress/js/rays.js';

// Ray CD: starts at C(2, 3) and passes through D(4, 3)
const C = { x: 2, y: 3 };
const D = { x: 4, y: 3 };

test('ray CD: starts at C and passes through D', () => {
  assert.equal(rayMistake(C, D, C, D), 'right');
});

test('the second tap past D or between C and D is the same ray', () => {
  assert.equal(rayMistake(C, D, C, { x: 7, y: 3 }), 'right');
  assert.equal(rayMistake(C, D, C, { x: 3, y: 3 }), 'right');
});

test('starting at D is ray DC: backwards', () => {
  assert.equal(rayMistake(C, D, D, C), 'backwards');
  assert.equal(rayMistake(C, D, D, { x: 1, y: 3 }), 'backwards');
});

test('from C to the other side, or off the line, is another figure', () => {
  assert.equal(rayMistake(C, D, C, { x: 1, y: 3 }), 'other');
  assert.equal(rayMistake(C, D, C, { x: 4, y: 5 }), 'other');
  assert.equal(rayMistake(C, D, { x: 1, y: 1 }, { x: 5, y: 1 }), 'other');
});

/** Every set of numbers that 500 seeds give. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 500; seed += 1) {
    let state = seed + 1;
    results.push(
      rayNumbers((from, to) => {
        state = (state * 48271) % 2147483647;
        return from + (state % (to - from + 1));
      }),
    );
  }
  return results;
}

// The crossings of a 320 px phone go from 1 to 7
const fits = ({ x, y }) => x >= 1 && x <= 7 && y >= 1 && y <= 7;

test('both rays fit and go on past the second point', () => {
  for (const { ray, rayName } of allNumbers()) {
    for (const { a, b } of [ray, rayName]) {
      const past = { x: 2 * b.x - a.x, y: 2 * b.y - a.y };
      assert.ok(fits(a) && fits(b) && fits(past));
      assert.notDeepEqual(a, b);
    }
  }
});

test('the letters are never those of the homework (A, B) or the exam (E, F)', () => {
  for (const { ray, rayName, shortest } of allNumbers()) {
    for (const { ends } of [ray, rayName, shortest]) {
      assert.equal(ends.length, 2);
      for (const letter of ends) assert.ok(!'ABEF'.includes(letter));
    }
  }
});

test('three ways from one point to the other, each a different length', () => {
  for (const { shortest } of allNumbers()) {
    const { a, b, paths } = shortest;
    assert.equal(paths.length, 3);
    const lengths = paths.map(({ length }) => length);
    assert.equal(new Set(lengths).size, 3);
    // The segment is the first one and the shortest
    assert.equal(lengths[0], Math.min(...lengths));
    assert.deepEqual(
      paths.map(({ kind }) => kind),
      ['segment', 'above', 'below'],
    );
    for (const { points, length } of paths) {
      assert.deepEqual(points[0], a);
      assert.deepEqual(points.at(-1), b);
      assert.ok(points.every(fits));
      // Its length is what its pieces measure, square by square
      const measured = points
        .slice(1)
        .reduce(
          (sum, p, i) =>
            sum + Math.abs(p.x - points[i].x) + Math.abs(p.y - points[i].y),
          0,
        );
      assert.equal(measured, length);
    }
  }
});

test('the length labels never sit on a line or on each other', () => {
  for (const { shortest } of allNumbers()) {
    const ys = shortest.paths.map(({ labelAt }) => labelAt.y);
    assert.equal(new Set(ys).size, 3);
    // Half a square from a crossing: between two lines of the grid
    for (const y of ys) assert.equal(y % 1, 0.5);
  }
});

test('pill: nothing touched says where the ray starts', () => {
  assert.deepEqual(rayPill({ touched: '', drawn: '' }), {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.ray-step-1',
    name: '',
  });
});

test('pill: first point tapped says where it starts and what comes next', () => {
  assert.deepEqual(rayPill({ touched: 'G', drawn: '' }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.ray-step-2',
    name: 'G',
  });
});

test('pill: a ray drawn says its name, with the icon of the ray', () => {
  assert.deepEqual(rayPill({ touched: '', drawn: 'GH' }), {
    state: 'done',
    icon: 'arrow-right',
    key: 'board.ray-done',
    name: 'GH',
  });
});

test('segment pill: nothing tapped says where to start', () => {
  assert.deepEqual(segmentPill({ touched: '', drawn: '' }), {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.segment-step-1',
    name: '',
  });
});

test('segment pill: first point tapped says where it starts and what comes next', () => {
  assert.deepEqual(segmentPill({ touched: 'A', drawn: '' }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.segment-step-2',
    name: 'A',
  });
});

test('segment pill: a segment drawn says its name, with the icon of the ruler', () => {
  assert.deepEqual(segmentPill({ touched: '', drawn: 'AB' }), {
    state: 'done',
    icon: 'ruler-2',
    key: 'board.segment-done',
    name: 'AB',
  });
});

test('move pill: P not touched yet says to drag it, never where', () => {
  assert.deepEqual(movePill({ moved: false }), {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.move-step-1',
    name: '',
  });
});

test('move pill: once P was moved it says it can move again, with no verdict', () => {
  assert.deepEqual(movePill({ moved: true }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.move-step-2',
    name: '',
  });
});

test('bisector pill: nothing drawn says how a line is drawn', () => {
  assert.deepEqual(bisectorPill({ touched: false, drawn: 0, needed: 3 }), {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.bisector-step-1',
    name: '',
  });
});

test('bisector pill: a point tapped says to tap the second one', () => {
  assert.deepEqual(bisectorPill({ touched: true, drawn: 1, needed: 3 }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.bisector-step-2',
    name: '',
  });
});

test('bisector pill: some lines drawn say how many, and that one more may come', () => {
  assert.deepEqual(bisectorPill({ touched: false, drawn: 2, needed: 3 }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.bisectors-count',
    name: '2',
  });
});

test('bisector pill: the one line asked for, drawn', () => {
  assert.deepEqual(bisectorPill({ touched: false, drawn: 1, needed: 1 }), {
    state: 'done',
    icon: 'ruler-2',
    key: 'board.bisector-done',
    name: '',
  });
});

test('bisector pill: all the lines asked for, drawn, with how many', () => {
  assert.deepEqual(bisectorPill({ touched: false, drawn: 3, needed: 3 }), {
    state: 'done',
    icon: 'ruler-2',
    key: 'board.bisectors-done',
    name: '3',
  });
});

test('bisector pill: a point tapped wins over the count', () => {
  assert.equal(
    bisectorPill({ touched: true, drawn: 3, needed: 3 }).key,
    'board.bisector-step-2',
  );
});

test('figure pill: first the segment', () => {
  assert.deepEqual(figurePill({ stage: 'segment', named: false }), {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.step-segment',
    name: '',
  });
});

test('figure pill: then a point on the segment, not «the midpoint»', () => {
  const pill = figurePill({ stage: 'point', named: false });
  assert.equal(pill.key, 'board.step-point');
  assert.equal(pill.state, 'idle');
});

test('figure pill: letters to drag, while some point has none', () => {
  assert.deepEqual(figurePill({ stage: 'letters', named: false }), {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.letters-how',
    name: '',
  });
});

test('figure pill: every letter placed says so, without judging them', () => {
  assert.deepEqual(figurePill({ stage: 'letters', named: true }), {
    state: 'done',
    icon: 'ruler-2',
    key: 'board.figure-named',
    name: '',
  });
});
