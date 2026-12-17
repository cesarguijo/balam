import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  collinearMistake,
  collinearAction,
  collinearNumbers,
  pairsNumbers,
  inLineNumbers,
  pointsOnLine,
  restRuler,
} from '../../public/progress/js/collinear.js';
import { isOnLine } from '../../public/progress/js/geometry.js';
import {
  collinearHint,
  fillCollinearTemplate,
  isRightAnswer,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

/** Every combination the generator can give. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 1000; seed += 1) {
    let state = seed + 1;
    results.push(
      collinearNumbers((from, to) => {
        state = (state * 48271) % 2147483647;
        return from + (state % (to - from + 1));
      }),
    );
  }
  return results;
}

const inside = ({ x, y }) => x >= 1 && x <= 7 && y >= 1 && y <= 7;
const different = (points) =>
  new Set(points.map(({ x, y }) => `${x},${y}`)).size === points.length;

function collinearTrios(points) {
  const trios = [];
  points.forEach((a, i) => {
    points.forEach((b, j) => {
      points.forEach((c, k) => {
        if (i < j && j < k && isOnLine(a, b, c)) {
          trios.push([a.name, b.name, c.name].sort());
        }
      });
    });
  });
  return trios;
}

const P = { name: 'P', x: 1, y: 1 };
const R = { name: 'R', x: 3, y: 2 };
const S = { name: 'S', x: 2, y: 5 };
const T = { name: 'T', x: 7, y: 4 };

test('pointsOnLine: who is on the line and who is left out', () => {
  const line = [P, R];
  assert.deepEqual(pointsOnLine([T, S, R, P], line), {
    on: ['P', 'R', 'T'],
    off: ['S'],
  });
});

test('pointsOnLine: crossings that are no point also make the line', () => {
  const line = [
    { x: 5, y: 3 },
    { x: 7, y: 4 },
  ];
  assert.deepEqual(pointsOnLine([P, R], line).on, ['P', 'R']);
});

test('pointsOnLine: a line through no point', () => {
  const line = [
    { x: 1, y: 7 },
    { x: 2, y: 7 },
  ];
  assert.deepEqual(pointsOnLine([P, R], line).on, []);
});

test('mistake: right if any of the lines holds three', () => {
  const points = [P, R, S, T];
  const two = [P, S];
  assert.equal(collinearMistake(points, [two, [P, T]]), 'right');
  assert.equal(collinearMistake(points, [two]), 'two');
  assert.equal(collinearMistake(points, [[S, { x: 2, y: 6 }]]), 'few');
  assert.equal(collinearMistake(points, []), 'few');
});

test('two: a slanted line that fits the board', () => {
  for (const { two } of allNumbers()) {
    const [p, q] = two.points;
    assert.ok(inside(p) && inside(q));
    assert.ok(p.x !== q.x && p.y !== q.y);
  }
});

test('three: yes is on one line, almost is one crossing off', () => {
  const kinds = new Set();
  for (const { three } of allNumbers()) {
    const { kind, points, line } = three;
    kinds.add(kind);
    assert.ok(points.every(inside) && different(points));
    const { off } = pointsOnLine(points, line);
    assert.equal(off.length, kind === 'yes' ? 0 : 1);
    if (kind === 'almost') {
      const out = points.find(({ name }) => name === off[0]);
      const onIt = [-1, 1].flatMap((step) => [
        { x: out.x + step, y: out.y },
        { x: out.x, y: out.y + step },
      ]);
      // One square away from where the three would be collinear
      assert.ok(onIt.some((spot) => isOnLine(...line, spot)));
    }
  }
  assert.equal(kinds.size, 2);
});

test('three: slanted and upright rows too, letters not always in order', () => {
  const yes = allNumbers()
    .map(({ three }) => three)
    .filter(({ kind }) => kind === 'yes');
  assert.ok(yes.some(({ line: [a, b] }) => a.x !== b.x && a.y !== b.y));
  assert.ok(yes.some(({ line: [a, b] }) => a.x === b.x));
  assert.ok(
    yes.some(({ points }) => {
      const names = [...points]
        .sort((a, b) => a.x - b.x || a.y - b.y)
        .map(({ name }) => name);
      return names.join() !== [...names].sort().join();
    }),
  );
});

test('find: 6 or 7 points with exactly one collinear three', () => {
  for (const { find } of allNumbers()) {
    const { points, trio, line } = find;
    assert.ok(points.length === 6 || points.length === 7);
    assert.ok(points.every(inside) && different(points));
    assert.deepEqual(collinearTrios(points), [trio]);
    assert.deepEqual(pointsOnLine(points, line).on, trio);
    assert.ok(points.every(({ name }) => !'ABCDEFG'.includes(name)));
  }
});

/** Squares from P to line AB. */
const distance = (a, b, p) =>
  Math.abs((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)) /
  Math.hypot(b.x - a.x, b.y - a.y);

test('find: no line through two points almost touches a third', () => {
  for (const { find } of allNumbers()) {
    const { points, trio } = find;
    for (const a of points) {
      for (const b of points) {
        for (const p of points) {
          const names = [a.name, b.name, p.name];
          const isTrio = names.every((name) => trio.includes(name));
          if (new Set(names).size < 3 || isTrio) continue;
          assert.ok(distance(a, b, p) >= 0.4, `${names} look collinear`);
        }
      }
    }
  }
});

test('find: the three are not always flat nor evenly spaced', () => {
  const trios = allNumbers().map(({ find }) =>
    find.points.filter(({ name }) => find.trio.includes(name)),
  );
  assert.ok(trios.some(([a, b]) => a.x !== b.x && a.y !== b.y));
  const isUneven = (three) => {
    const [a, b, c] = [...three].sort((p, q) => p.x - q.x || p.y - q.y);
    return b.x - a.x !== c.x - b.x || b.y - a.y !== c.y - b.y;
  };
  assert.ok(trios.some(isUneven));
});

test('groups: one group of three is on a line, the other is not', () => {
  for (const { groups } of allNumbers()) {
    const { points, trios, collinear, line } = groups;
    assert.equal(points.length, 6);
    assert.ok(points.every(inside));
    assert.ok(different(points));
    assert.equal(new Set(points.map(({ name }) => name)).size, 6);
    const [on, off] = [trios[collinear], trios[1 - collinear]].map((names) =>
      names.map((name) => points.find((point) => point.name === name)),
    );
    assert.ok(isOnLine(on[0], on[1], on[2]));
    assert.ok(!isOnLine(off[0], off[1], off[2]));
    // The line that checks it goes through the group that is in line
    assert.ok(on.every((point) => isOnLine(line[0], line[1], point)));
  }
});

test('groups: no other three points are in line', () => {
  for (const { groups } of allNumbers()) {
    const { points, trios, collinear } = groups;
    const right = trios[collinear];
    // The trios are already in alphabetical order, as `right` is
    for (const names of collinearTrios(points)) {
      assert.deepEqual(names, [...right].sort(), `${names} are in line too`);
    }
  }
});

test('groups: the group in line is sometimes the first, sometimes the second', () => {
  const which = new Set(allNumbers().map(({ groups }) => groups.collinear));
  assert.deepEqual([...which].sort(), [0, 1]);
});

const [twoTemplate, findTemplate] = CLASSES[2].exercises.map(
  ({ practiceTemplate }) => practiceTemplate,
);
const numbers = {
  two: {
    points: [
      { name: 'P', x: 1, y: 2 },
      { name: 'Q', x: 5, y: 4 },
    ],
  },
  three: { kind: 'almost', points: [R, P, S], line: [P, R] },
  find: { points: [P, R, S, T], trio: ['P', 'R', 'T'], line: [P, R] },
  groups: {
    points: [
      { name: 'P', x: 1, y: 1 },
      { name: 'Q', x: 3, y: 3 },
      { name: 'R', x: 6, y: 6 },
      { name: 'S', x: 6, y: 1 },
      { name: 'T', x: 2, y: 6 },
      { name: 'U', x: 5, y: 4 },
    ],
    trios: [
      ['P', 'Q', 'R'],
      ['S', 'T', 'U'],
    ],
    collinear: 1,
    line: [
      { x: 6, y: 1 },
      { x: 2, y: 6 },
    ],
  },
  pairs: [
    { name: 'A', x: 1, y: 1 },
    { name: 'B', x: 5, y: 2 },
    { name: 'C', x: 2, y: 6 },
    { name: 'D', x: 6, y: 5 },
  ],
};

test('two: one line, and new points after a mistake', () => {
  const question = fillCollinearTemplate(twoTemplate, numbers, 0);
  assert.equal(question.answer, '1');
  assert.match(question.prompt, /P y.Q/);
  assert.equal(question.changesOnMistake, true);
  assert.deepEqual(question.boardFigure.line, [0, 1]);
});

test('three: «No» for a point left out, names in alphabetical order', () => {
  const question = fillCollinearTemplate(twoTemplate, numbers, 1);
  assert.equal(question.answer, 'No');
  assert.match(question.prompt, /P, R y.S/);
  assert.deepEqual(question.boardFigure.check, [P, R]);
});

test('pairs: 6 lines, one per pair; the 4 and the 12 are the traps', () => {
  const question = fillCollinearTemplate(twoTemplate, numbers, 2);
  assert.equal(question.answer, '6');
  assert.deepEqual(question.options, ['4', '6', '12']);
  assert.equal(question.mustBeRight, true);
  assert.match(question.ifRight, /AB, AC, AD, BC, BD, CD/);
  assert.match(question.ifWrong, /BA es la misma recta que AB/);
  assert.match(question.prompt, /A, B, C y.D/);
  assert.equal(question.changesOnMistake, true);
  // Only the four points: no line is drawn for them
  assert.equal(question.boardFigure.points.length, 4);
  assert.equal(question.boardFigure.line, undefined);
});

test('groups: the answer is the group in line, as the options say it', () => {
  const question = fillCollinearTemplate(twoTemplate, numbers, 3);
  assert.deepEqual(question.options, ['P, Q y\u00a0R', 'S, T y\u00a0U']);
  assert.equal(question.answer, 'S, T y\u00a0U');
  assert.equal(question.mustBeRight, true);
  assert.equal(question.changesOnMistake, true);
  assert.match(question.ifRight, /S, T y.U/);
  // The ruler to look with; the line is drawn only once answered
  assert.equal(question.boardFigure.points.length, 6);
  assert.deepEqual(question.boardFigure.check, numbers.groups.line);
  assert.ok(isRightAnswer(question, 'S, T y\u00a0U'));
  assert.ok(!isRightAnswer(question, 'P, Q y\u00a0R'));
});

test('pairs: the worked example counts 3 + 2 + 1', () => {
  const { workedExample } = CLASSES[2].exercises[0];
  assert.match(
    workedExample.text,
    /3\u00a0\+\u00a02\u00a0\+\u00a01\u00a0=\u00a06/,
  );
});

test('find: any line through the three is right, and says why if not', () => {
  const question = fillCollinearTemplate(findTemplate, numbers, 0);
  assert.equal(question.boardPlay.goal, 'collinear');
  assert.equal(isRightAnswer(question, question.answer), true);
  assert.equal(isRightAnswer(question, '5,3,7,4'), true);
  assert.equal(isRightAnswer(question, '1,1,2,5'), false);
  assert.match(collinearHint(question, '1,1,2,5'), /pasa por 2 puntos/);
  assert.equal(isRightAnswer(question, 'dont-know'), false);
});

test('homework 2.7: a definition instead of a notebook example', () => {
  const [, seven] = CLASSES[2].exercises;
  assert.equal(seven.notebookExample, undefined);
  assert.match(seven.keyIdea, /colineales/);
});

test('homework 2.7: the figure has seven points and only C, D and E on one line', () => {
  const [, seven] = CLASSES[2].exercises;
  const points = seven.illustration.points.map(([name, x, y]) => ({
    name,
    x,
    y,
  }));
  assert.equal(points.length, 7);
  // Every line through two points: the biggest group on one line
  const groups = [];
  for (const [i, first] of points.entries()) {
    for (const second of points.slice(i + 1)) {
      const { on } = pointsOnLine(points, [first, second]);
      if (on.length >= 3) groups.push([...on].sort().join(''));
    }
  }
  assert.deepEqual([...new Set(groups)], ['CDE']);
});

test('homework 2.6: a definition instead of a notebook example', () => {
  const [six] = CLASSES[2].exercises;
  assert.equal(six.notebookExample, undefined);
  assert.match(six.keyIdea, /colineales/);
});

test('homework 2.6: each item has its figure, collinear only in b)', () => {
  const exercise = CLASSES[2].exercises.find(({ number }) => number === 6);
  const [a, b] = exercise.itemIllustrations.map(({ points }) =>
    points.map(([name, x, y]) => ({ name, x, y })),
  );
  const onFirstTwo = (points) =>
    pointsOnLine(points, [points[0], points[1]]).on.length;
  assert.equal(onFirstTwo(a), 2);
  assert.equal(onFirstTwo(b), 3);
});

// Ruler that rests on two points (ADR 0157)
const A = { name: 'A', x: 1, y: 1 };
const B = { name: 'B', x: 3, y: 2 };
const C = { name: 'C', x: 5, y: 6 };

test('restRuler: the first point waits for a second one', () => {
  assert.deepEqual(restRuler([], A), [A]);
});

test('restRuler: a second point lays the ruler along both', () => {
  assert.deepEqual(restRuler([A], B), [A, B]);
});

test('restRuler: the same point twice still waits for a second one', () => {
  assert.deepEqual(restRuler([A], { ...A }), [A]);
});

test('restRuler: a tap on a crossing with no point changes nothing', () => {
  assert.deepEqual(restRuler([], undefined), []);
  assert.deepEqual(restRuler([A], undefined), [A]);
  assert.deepEqual(restRuler([A, B], undefined), [A, B]);
});

test('restRuler: once it lies on two, a new tap starts over', () => {
  assert.deepEqual(restRuler([A, B], C), [C]);
  assert.deepEqual(restRuler([C], A), [C, A]);
});

// The one main button of the card changes with the state (ADR 0159)
test('collinearAction: the ruler on two points says «Trazar recta»', () => {
  assert.deepEqual(collinearAction({ laid: 2, drawn: 0 }), {
    action: 'draw',
    key: 'board.draw-line',
    icon: 'ruler-2',
    enabled: true,
  });
});

test('collinearAction: a line drawn and the ruler lifted says «Comprobar»', () => {
  assert.deepEqual(collinearAction({ laid: 0, drawn: 1 }), {
    action: 'check',
    key: 'practice.check',
    icon: '',
    enabled: true,
  });
});

test('collinearAction: with nothing to do yet, it waits as «Trazar recta»', () => {
  assert.deepEqual(collinearAction({ laid: 0, drawn: 0 }), {
    action: 'draw',
    key: 'board.draw-line',
    icon: 'ruler-2',
    enabled: false,
  });
  // One point tapped is not a ruler on two points
  assert.equal(collinearAction({ laid: 1, drawn: 0 }).enabled, false);
});

test('collinearAction: the ruler on two points wins over a line drawn', () => {
  // A second line is being laid: «Trazar recta» first, «Comprobar» after
  assert.equal(collinearAction({ laid: 2, drawn: 1 }).action, 'draw');
});

/** A fixed «random» so the pairs tests repeat the same way. */
function seededRandom(seed) {
  let state = seed + 1;
  return (from, to) => {
    state = (state * 48271) % 2147483647;
    return from + (state % (to - from + 1));
  };
}

test('pairs: four points with different names', () => {
  const points = pairsNumbers(seededRandom(1));
  assert.equal(points.length, 4);
  assert.equal(new Set(points.map(({ name }) => name)).size, 4);
});

test('pairs: no three points are collinear', () => {
  for (let seed = 0; seed < 1000; seed += 1) {
    const points = pairsNumbers(seededRandom(seed));
    const [a, b, c, d] = points;
    for (const [p, q, r] of [
      [a, b, c],
      [a, b, d],
      [a, c, d],
      [b, c, d],
    ]) {
      assert.equal(isOnLine(p, q, r), false, `seed ${seed}`);
    }
  }
});

test('pairs: every point fits on the board', () => {
  for (let seed = 0; seed < 1000; seed += 1) {
    assert.ok(pairsNumbers(seededRandom(seed)).every(inside), `seed ${seed}`);
  }
});

test('pairs: two tries in a row do not repeat the points', () => {
  for (let seed = 0; seed < 1000; seed += 1) {
    const random = seededRandom(seed);
    const first = pairsNumbers(random);
    const second = pairsNumbers(random);
    assert.notDeepEqual(second, first, `seed ${seed}`);
  }
});

test('collinearNumbers: gives the points of the pairs step too', () => {
  assert.equal(collinearNumbers(seededRandom(1)).pairs.length, 4);
});

test('in line: four points with different names, all on one line', () => {
  for (let seed = 0; seed < 1000; seed += 1) {
    const points = inLineNumbers(seededRandom(seed));
    assert.equal(points.length, 4);
    assert.equal(new Set(points.map(({ name }) => name)).size, 4);
    const [a, b, ...others] = points;
    for (const point of others) {
      assert.equal(isOnLine(a, b, point), true, `seed ${seed}`);
    }
  }
});

test('in line: every point fits on the board and none is repeated', () => {
  for (let seed = 0; seed < 1000; seed += 1) {
    const points = inLineNumbers(seededRandom(seed));
    assert.ok(points.every(inside), `seed ${seed}`);
    const places = points.map(({ x, y }) => `${x},${y}`);
    assert.equal(new Set(places).size, 4, `seed ${seed}`);
  }
});
