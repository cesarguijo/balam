// Rays and the shortest way between two points (class 71, ADR 0158): the
// numbers of their questions and the check of a ray drawn on the board.
import { isOnLine } from './geometry.js';

/** @typedef {{ x: number, y: number }} Spot */

/**
 * Whether a ray drawn from P through Q is ray AB: it starts at A and goes
 * towards B. Q may be past B or between A and B: it is the same ray.
 * @param {Spot} a - Where ray AB starts.
 * @param {Spot} b - The point it passes through.
 * @param {Spot} p - Where the pupil's ray starts (the first tap).
 * @param {Spot} q - The second tap.
 * @returns {'right' | 'backwards' | 'other'} `backwards`: it is ray BA, the
 *   mistake of reading the name from the wrong end.
 */
export function rayMistake(a, b, p, q) {
  if (isRay(a, b, p, q)) return 'right';
  if (isRay(b, a, p, q)) return 'backwards';
  return 'other';
}

/**
 * Whether the ray from P through Q starts at `start` and goes towards
 * `through`: same start, same line, and the dot product says same direction.
 * @param {Spot} start
 * @param {Spot} through
 * @param {Spot} p
 * @param {Spot} q
 * @returns {boolean}
 */
function isRay(start, through, p, q) {
  const isSame = (u, v) => u.x === v.x && u.y === v.y;
  const towards =
    (q.x - start.x) * (through.x - start.x) +
      (q.y - start.y) * (through.y - start.y) >
    0;
  return isSame(p, start) && isOnLine(start, through, q) && towards;
}

/** From the start of a ray to its second point, in squares; also reversed. */
const RAY_STEPS = [
  [2, 0],
  [0, 2],
  [2, 2],
  [2, -2],
  [2, 1],
  [1, 2],
];

/** Letters of two points: never A, B (the homework) nor E, F (the exam). */
const RAY_NAMES = [
  ['C', 'D'],
  ['G', 'H'],
  ['M', 'N'],
  ['R', 'S'],
];

/**
 * Numbers of the class 71 questions about rays and distance, in squares of
 * the grid. Everything stays between 1 and 7, the crossings of a 320 px
 * phone.
 * - `ray` and `rayName`: a ray from `a` through `b`, in any direction, with
 *   room for one more step past `b`, so it is seen to go on.
 * - `shortest`: three ways from `a` to `b`. The first is segment `ab`; the
 *   other two go round it, one above and one below, 2 and 3 squares away, so
 *   the three lengths differ. `kind` says which is which (`segment`, `above`,
 *   `below`) so the board can tell them apart. `labelAt` is where each length is written,
 *   half a square inside its way.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 */
export function rayNumbers(randomBetween) {
  const names = () => RAY_NAMES[randomBetween(0, RAY_NAMES.length - 1)];

  const oneRay = () => {
    const [stepX, stepY] = RAY_STEPS[randomBetween(0, RAY_STEPS.length - 1)];
    const sign = randomBetween(0, 1) === 0 ? 1 : -1;
    const dx = sign * stepX;
    const dy = sign * stepY;
    // The start leaves room for two steps: to B and past it
    const start = (step) =>
      randomBetween(1 + Math.max(0, -2 * step), 7 - Math.max(0, 2 * step));
    const a = { x: start(dx), y: start(dy) };
    return { a, b: { x: a.x + dx, y: a.y + dy }, ends: names() };
  };

  const length = randomBetween(3, 6);
  const up = randomBetween(2, 3);
  const down = 5 - up;
  const a = {
    x: randomBetween(1, 7 - length),
    y: randomBetween(1 + up, 7 - down),
  };
  const b = { x: a.x + length, y: a.y };
  const middle = a.x + length / 2;
  // Up or down by `side` squares, across, and back to the line of AB
  const around = (side) => [
    a,
    { x: a.x, y: a.y + side },
    { x: b.x, y: b.y + side },
    b,
  ];

  return {
    ray: oneRay(),
    rayName: oneRay(),
    shortest: {
      a,
      b,
      ends: names(),
      paths: [
        {
          kind: 'segment',
          points: [a, b],
          length,
          labelAt: { x: middle, y: a.y - 0.5 },
        },
        {
          kind: 'above',
          points: around(-up),
          length: length + 2 * up,
          labelAt: { x: middle, y: a.y - up + 0.5 },
        },
        {
          kind: 'below',
          points: around(down),
          length: length + 2 * down,
          labelAt: { x: middle, y: a.y + down - 0.5 },
        },
      ],
    },
  };
}

/**
 * What the label above the board of a ray says (ADR 0159): one thing to do
 * now, or what was drawn. It never judges: the verdict comes after «Comprobar».
 * @param {{ touched: string, drawn: string }} ray - `touched`: the name of
 *   the first point tapped, or empty; `drawn`: the name of the ray once
 *   drawn (e.g. `GH`), or empty.
 * @returns {{ state: 'idle' | 'progress' | 'done', icon: string, key: string,
 *   name: string }} `key` is the text in the catalog; `name` fills its hole.
 */
export function rayPill({ touched, drawn }) {
  if (drawn) {
    return {
      state: 'done',
      icon: 'arrow-right',
      key: 'board.ray-done',
      name: drawn,
    };
  }
  if (touched) {
    return {
      state: 'progress',
      icon: 'hand-finger',
      key: 'board.ray-step-2',
      name: touched,
    };
  }
  return {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.ray-step-1',
    name: '',
  };
}

/**
 * What the label above the board of a segment with a ruler says (ADR 0159):
 * one thing to do now, or what was drawn. It never judges and never says the
 * length: the pupil reads it on the ruler.
 * @param {{ touched: string, drawn: string }} segment - `touched`: the name of
 *   the first point tapped, or empty; `drawn`: the name of the segment once
 *   drawn (e.g. `AB`), or empty.
 * @returns {{ state: 'idle' | 'progress' | 'done', icon: string, key: string,
 *   name: string }} `key` is the text in the catalog; `name` fills its hole.
 */
export function segmentPill({ touched, drawn }) {
  if (drawn) {
    return {
      state: 'done',
      icon: 'ruler-2',
      key: 'board.segment-done',
      name: drawn,
    };
  }
  if (touched) {
    return {
      state: 'progress',
      icon: 'hand-finger',
      key: 'board.segment-step-2',
      name: touched,
    };
  }
  return {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.segment-step-1',
    name: '',
  };
}

/**
 * What the label above the board of the midpoint says (ADR 0159): how to
 * move P. It never says where P goes, nor whether it is there: the verdict
 * comes after «Comprobar».
 * @param {{ moved: boolean }} point - `moved`: true once P was dragged.
 * @returns {{ state: 'idle' | 'progress', icon: string, key: string,
 *   name: string }} `key` is the text in the catalog; `name` is empty.
 */
export function movePill({ moved }) {
  return {
    state: moved ? 'progress' : 'idle',
    icon: 'hand-finger',
    key: moved ? 'board.move-step-2' : 'board.move-step-1',
    name: '',
  };
}

/**
 * What the label above the board of the bisectors says (ADR 0159): how to
 * draw a line, or how many are drawn. It never says where the lines go, nor
 * whether they are right: the verdict comes after «Comprobar».
 * @param {{ touched: boolean, drawn: number, needed: number }} lines -
 *   `touched`: the first point of a line was tapped; `drawn`: lines drawn
 *   so far; `needed`: how many the question asks for (1 or 3).
 * @returns {{ state: 'idle' | 'progress' | 'done', icon: string, key: string,
 *   name: string }} `key` is the text in the catalog; `name` is the count
 *   that fills its hole, or empty.
 */
export function bisectorPill({ touched, drawn, needed }) {
  const count = String(drawn);
  if (touched) {
    return {
      state: 'progress',
      icon: 'hand-finger',
      key: 'board.bisector-step-2',
      name: '',
    };
  }
  if (drawn >= needed) {
    const isOne = needed === 1;
    return {
      state: 'done',
      icon: 'ruler-2',
      key: isOne ? 'board.bisector-done' : 'board.bisectors-done',
      name: isOne ? '' : count,
    };
  }
  if (drawn > 0) {
    return {
      state: 'progress',
      icon: 'hand-finger',
      key: 'board.bisectors-count',
      name: count,
    };
  }
  return {
    state: 'idle',
    icon: 'hand-finger',
    key: 'board.bisector-step-1',
    name: '',
  };
}

/**
 * What the label above the board of the figure says (ADR 0159, ADR 0151):
 * the step the pupil is on. It never says where the point goes, nor whether
 * the letters are right: the verdict comes after «Comprobar».
 * @param {{ stage: 'segment' | 'point' | 'letters', named: boolean }} figure -
 *   `stage`: see `figureStage`; `named`: every point has its letter.
 * @returns {{ state: 'idle' | 'progress' | 'done', icon: string, key: string,
 *   name: string }} `key` is the text in the catalog; `name` is empty.
 */
export function figurePill({ stage, named }) {
  if (stage !== 'letters') {
    return {
      state: 'idle',
      icon: 'hand-finger',
      key: `board.step-${stage}`,
      name: '',
    };
  }
  if (named) {
    return {
      state: 'done',
      icon: 'ruler-2',
      key: 'board.figure-named',
      name: '',
    };
  }
  return {
    state: 'progress',
    icon: 'hand-finger',
    key: 'board.letters-how',
    name: '',
  };
}
