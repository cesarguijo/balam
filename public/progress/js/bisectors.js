// Bisectors of a segment (class 72, exercise 2.5, ADR 0155). As in the book,
// a bisector is any line through the midpoint: slanted or not, there are
// infinitely many. The line of the segment itself is not one: it covers the
// whole segment instead of cutting it at the midpoint.

import { isOnLine, isSameLine } from './geometry.js';

/** @typedef {{ x: number, y: number }} Crossing - In squares of the grid. */
/** @typedef {[Crossing, Crossing]} Line - Two crossings the line goes through. */

/**
 * Whether a line is a bisector of FH: it goes through the midpoint and is not
 * the line of FH.
 * @param {Crossing} f - One end.
 * @param {Crossing} h - The other end.
 * @param {Line} line
 * @returns {boolean}
 * @example
 * isBisector({ x: 1, y: 4 }, { x: 5, y: 4 }, [{ x: 3, y: 4 }, { x: 4, y: 5 }]); // true
 */
export function isBisector(f, h, [p, q]) {
  const g = { x: (f.x + h.x) / 2, y: (f.y + h.y) / 2 };
  return isOnLine(p, q, g) && !isSameLine(f, h, p, q);
}

/**
 * What is wrong with the lines drawn, so the hint can say why.
 * @param {Crossing} f - One end.
 * @param {Crossing} h - The other end.
 * @param {Line[]} lines - Every line drawn.
 * @param {number} needed - How many different bisectors are asked.
 * @returns {'segment-line' | 'misses' | 'repeated' | 'right'}
 *   `segment-line`: one line is the line of FH; `misses`: one does not go
 *   through the midpoint; `repeated`: too few different lines.
 */
export function bisectorMistake(f, h, lines, needed) {
  if (lines.some(([p, q]) => isSameLine(f, h, p, q))) return 'segment-line';
  if (!lines.every((line) => isBisector(f, h, line))) return 'misses';
  if (countDifferent(lines) < needed) return 'repeated';
  return 'right';
}

/**
 * How many different lines there are: a line drawn again through other
 * crossings counts once.
 * @param {Line[]} lines
 * @returns {number}
 */
function countDifferent(lines) {
  const different = [];
  for (const [p, q] of lines) {
    if (!different.some(([a, b]) => isSameLine(a, b, p, q))) {
      different.push([p, q]);
    }
  }
  return different.length;
}

/**
 * The answer of the board: every line, `'x1,y1,x2,y2'`, joined with `;`.
 * @param {Line[]} lines
 * @returns {string} e.g. `'3,4,4,5;3,4,3,2'`.
 */
export function answerFromLines(lines) {
  return lines.map(([p, q]) => [p.x, p.y, q.x, q.y].join(',')).join(';');
}

/**
 * The lines of an answer, the opposite of `answerFromLines`.
 * @param {string} answer - e.g. `'3,4,4,5;3,4,3,2'`.
 * @returns {Line[]}
 */
export function linesFromAnswer(answer) {
  return answer.split(';').map((line) => {
    const [x1, y1, x2, y2] = line.split(',').map(Number);
    return [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ];
  });
}

/** Slanted steps, never upright on FH: a right line must not look like the only one. */
const SLANTS = [
  [1, 1],
  [1, -1],
  [1, 2],
  [2, 1],
  [1, -2],
  [2, -1],
];

/** End, midpoint and other end. Never F, G and H, the letters of the task. */
const NAMES = [
  ['A', 'B', 'C'],
  ['D', 'E', 'F'],
  ['P', 'Q', 'R'],
  ['R', 'S', 'T'],
];

/**
 * Numbers of a bisector question, in squares of the grid. FH is flat or
 * upright and measures 4 or 6, so its midpoint G is on a crossing. Everything
 * stays between 1 and 7, the crossings of a 320 px phone.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ f: Crossing, g: Crossing, h: Crossing, names: string[],
 *   solved: Line[], check: { kind: 'yes' | 'end' | 'beside', line: Line } }}
 *   `solved`: three bisectors, for the answer; `check`: the slanted line ℓ of
 *   «is ℓ a bisector?»: through G, through an end, or through the crossing
 *   next to G.
 */
export function bisectorNumbers(randomBetween) {
  const length = 2 * randomBetween(2, 3);
  const from = randomBetween(1, 7 - length);
  const across = randomBetween(3, 5);
  const isVertical = randomBetween(0, 1) === 1;
  // Worked out flat, then turned upright if it has to be
  const at = ({ x, y }) => (isVertical ? { x: y, y: x } : { x, y });
  const f = { x: from, y: across };
  const g = { x: from + length / 2, y: across };
  const h = { x: from + length, y: across };
  const step = (point, [dx, dy]) => ({ x: point.x + dx, y: point.y + dy });

  const kind = /** @type {const} */ (['yes', 'end', 'beside'])[
    randomBetween(0, 2)
  ];
  const side = randomBetween(0, 1) === 0 ? -1 : 1;
  const through = {
    yes: g,
    end: side < 0 ? f : h,
    beside: step(g, [side, 0]),
  }[kind];
  const [dx, dy] = SLANTS[randomBetween(0, SLANTS.length - 1)];
  // Backwards if forwards leaves the board
  const sign = through.x + dx <= 7 ? 1 : -1;
  const line = [through, step(through, [sign * dx, sign * dy])];

  const solved = [
    [1, 1],
    [1, -1],
    [2, 1],
  ].map((slant) => [g, step(g, slant)]);
  return {
    f: at(f),
    g: at(g),
    h: at(h),
    names: NAMES[randomBetween(0, NAMES.length - 1)],
    solved: solved.map(([p, q]) => [at(p), at(q)]),
    check: { kind, line: [at(line[0]), at(line[1])] },
  };
}
