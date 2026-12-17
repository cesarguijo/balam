// Geometry of the board where pupils draw points and lines (ADR 0149).

/**
 * Moves a touch to the nearest crossing of the grid, so a finger can hit an
 * exact point. A point never lands on the edge, where half of it would be
 * cut off.
 * @param {{ x: number, y: number }} touch - Where the finger touched, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @param {{ width: number, height: number }} board - Size of the board, in px.
 * @returns {{ x: number, y: number }} The crossing, e.g. `{ x: 20, y: 40 }`.
 */
export function snapToGrid(touch, gap, board) {
  return {
    x: snapOneAxis(touch.x, gap, board.width),
    y: snapOneAxis(touch.y, gap, board.height),
  };
}

/**
 * Snaps one coordinate, e.g. `snapOneAxis(23, 20, 300)` → `20`.
 * @param {number} value - x or y of the touch, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @param {number} size - Width or height of the board, in px.
 * @returns {number}
 */
function snapOneAxis(value, gap, size) {
  const nearest = Math.round(value / gap) * gap;
  return keepInside(nearest, gap, lastCrossing(size, gap));
}

/**
 * The last grid crossing one square before the edge, e.g.
 * `lastCrossing(310, 20)` → `280`: 15 whole squares fit, the 15th line is
 * too close to the edge, so the 14th is the last one.
 * @param {number} size - Width or height of the board, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @returns {number}
 */
function lastCrossing(size, gap) {
  return (Math.floor(size / gap) - 1) * gap;
}

/**
 * Keeps a number between two limits, e.g. `keepInside(0, 20, 280)` → `20`.
 * @param {number} value - The number to keep.
 * @param {number} min - Smallest value allowed.
 * @param {number} max - Largest value allowed.
 * @returns {number}
 */
function keepInside(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * The name of a new point: the next capital letter, as the book names them.
 * @param {string[]} names - Names of the points already on the board.
 * @returns {string} e.g. `'A'`.
 */
export function nextLetter(names) {
  // Each letter has a code: 'A' is 65, 'B' is 66… 64 is the one before 'A'
  const codes = names.map((name) => name.charCodeAt(0));
  const last = Math.max(64, ...codes);
  return String.fromCharCode(last + 1);
}

/**
 * The line through two points, stretched to the edges of the board: a line
 * has no beginning and no end (ADR 0149).
 * @param {{ x: number, y: number }} a - One point of the line, in px.
 * @param {{ x: number, y: number }} b - Another point, not the same as `a`.
 * @param {{ width: number, height: number }} board - Size of the board, in px.
 * @returns {{ start: { x: number, y: number }, end: { x: number, y: number } }}
 *   Where the line meets the edges.
 */
export function lineAcrossBoard(a, b, board) {
  // An upright line has no slope (it would divide by zero)
  if (a.x === b.x) {
    return {
      start: { x: a.x, y: 0 },
      end: { x: a.x, y: board.height },
    };
  }
  const slope = (b.y - a.y) / (b.x - a.x);
  // Point-slope form: y = y₁ + m(x − x₁)
  const yAt = (x) => a.y + slope * (x - a.x);
  // The same form solved for x: x = x₁ + (y − y₁) / m
  const xAt = (y) => a.x + (y - a.y) / slope;
  // Where the line meets a side edge; if that is above or below the board,
  // it meets the top or the bottom edge first
  const edgePoint = (x) => {
    const y = yAt(x);
    if (y < 0) return { x: xAt(0), y: 0 };
    if (y > board.height) return { x: xAt(board.height), y: board.height };
    return { x, y };
  };
  return {
    start: edgePoint(0),
    end: edgePoint(board.width),
  };
}

/**
 * The ray that starts at one point, passes through another and goes on to
 * the edge of the board: it has a beginning but no end (ADR 0149).
 * @param {{ x: number, y: number }} from - Where the ray starts, in px.
 * @param {{ x: number, y: number }} through - Another point of the ray, not
 *   the same as `from`.
 * @param {{ width: number, height: number }} board - Size of the board, in px.
 * @returns {{ start: { x: number, y: number }, end: { x: number, y: number } }}
 *   `start` is `from`; `end` is where the ray meets the edge.
 */
export function rayAcrossBoard(from, through, board) {
  // The line has two ends; the ray goes to the one that `through` points to
  const { start, end } = lineAcrossBoard(from, through, board);
  const dx = through.x - from.x;
  const dy = through.y - from.y;
  // Dot product: positive when an end lies on the same side as `through`
  const sameSide = (edge) =>
    (edge.x - from.x) * dx + (edge.y - from.y) * dy > 0;
  return { start: from, end: sameSide(end) ? end : start };
}

/**
 * The point a finger touched, if any: the nearest one whose circle holds the
 * touch. Touching a point picks it instead of adding another one on top.
 * @template {{ x: number, y: number }} P
 * @param {P[]} points - Points on the board, in px.
 * @param {{ x: number, y: number }} touch - Where the finger touched, in px.
 * @param {number} radius - Radius of the circle that can be touched, in px.
 * @returns {P | undefined} The point, or `undefined` if the touch is free.
 */
export function pointNear(points, touch, radius) {
  // Pythagoras: distance² = Δx² + Δy²
  const distance = (point) => Math.hypot(point.x - touch.x, point.y - touch.y);
  const inside = points.filter((point) => distance(point) < radius);
  inside.sort((p, q) => distance(p) - distance(q));
  return inside[0];
}

/**
 * The point of a line that a finger may drag to correct it (class 72): one
 * the pupil added. The points the question gave never move.
 * @template {{ x: number, y: number }} P
 * @param {P[]} points - Every point on the board, in px.
 * @param {P[]} given - The points the question gave (same objects).
 * @param {{ x: number, y: number }} touch - Where the finger is, in px.
 * @param {number} radius - Radius of the circle that can be touched, in px.
 * @returns {P | undefined} The point to drag, or `undefined`.
 */
export function pointToPull(points, given, touch, radius) {
  const near = pointNear(points, touch, radius);
  return given.includes(near) ? undefined : near;
}

/**
 * One tap with a tool that needs two points (Line, Segment or Ray). The
 * first point tapped is chosen; the second one completes the pair. Tapping
 * the chosen point again lets it go. Tapping where there is no point changes
 * nothing.
 * @template {{ name: string }} P
 * @param {P | undefined} chosen - The point waiting for its pair, if any.
 * @param {P | undefined} touched - The point tapped now, from `pointNear`.
 * @returns {{ chosen: P | undefined, pair: [P, P] | undefined }} The point
 *   still waiting, and the two points to join, if there are two.
 */
export function tapForPair(chosen, touched) {
  if (!touched) return { chosen, pair: undefined };
  if (!chosen) return { chosen: touched, pair: undefined };
  // The same point twice is not a pair: it needs two different points. The
  // place tells them apart: a point may still have no name (ADR 0151)
  if (touched.x === chosen.x && touched.y === chosen.y)
    return { chosen: undefined, pair: undefined };
  return { chosen: undefined, pair: [chosen, touched] };
}

/**
 * Takes away the last thing the pupil drew. Things go in reverse order, so a
 * line never stays without its points. The points the board started with are
 * not in `history`, so they are never taken away.
 * @template P, L
 * @param {{ points: P[], lines: L[], history: ('point' | 'line')[] }} drawing
 *   What is on the board; `history` says, in order, what the pupil drew.
 * @returns {{ points: P[], lines: L[], history: ('point' | 'line')[] }} The
 *   same, without the last point or line. Nothing to undo changes nothing.
 */
export function undoLast({ points, lines, history }) {
  const last = history.at(-1);
  if (!last) return { points, lines, history };
  return {
    points: last === 'point' ? points.slice(0, -1) : points,
    lines: last === 'line' ? lines.slice(0, -1) : lines,
    history: history.slice(0, -1),
  };
}

/**
 * How long a segment is, measured in squares of the grid: 4 squares across
 * is 4. A slanted segment is often not a whole number (one square across and
 * one up is about 1.414), so the caller decides what to show.
 * @param {{ x: number, y: number }} a - One end, in px.
 * @param {{ x: number, y: number }} b - The other end, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @returns {number} Length in squares, e.g. `4`.
 */
export function lengthInSquares(a, b, gap) {
  // Pythagoras again, but in squares: √(across² + up²)
  const length = Math.hypot(b.x - a.x, b.y - a.y) / gap;
  // Cut the tiny error of decimals, so 5.000000000000001 counts as 5
  return Math.round(length * 1e9) / 1e9;
}

/**
 * Whether segment AB measures the same as segment CD (congruent segments).
 * It compares the squares of the lengths: they are whole numbers, so two
 * lengths of √5 are equal without rounding any decimals.
 * @param {{ x: number, y: number }} a - One end of the first segment, in px.
 * @param {{ x: number, y: number }} b - The other end of the first segment.
 * @param {{ x: number, y: number }} c - One end of the second segment.
 * @param {{ x: number, y: number }} d - The other end of the second segment.
 * @returns {boolean} e.g. `true` for two segments of 4 squares.
 */
export function isCongruent(a, b, c, d) {
  return squaredLength(a, b) === squaredLength(c, d);
}

/**
 * Length² of a segment: Δx² + Δy² (Pythagoras without the square root).
 * @param {{ x: number, y: number }} a - One end, in px.
 * @param {{ x: number, y: number }} b - The other end, in px.
 * @returns {number}
 */
function squaredLength(a, b) {
  return (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
}

/**
 * The midpoint of a segment: the average of the two ends. It may fall in the
 * middle of a square, where a point can never land (e.g. a segment of 3
 * squares), so it also says whether it is on a grid crossing.
 * @param {{ x: number, y: number }} a - One end, in px.
 * @param {{ x: number, y: number }} b - The other end, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @returns {{ x: number, y: number, onCrossing: boolean }}
 */
export function midpoint(a, b, gap) {
  const x = (a.x + b.x) / 2;
  const y = (a.y + b.y) / 2;
  return { x, y, onCrossing: x % gap === 0 && y % gap === 0 };
}

/** Corners where a letter can go. The first is the one of the book. */
const LABEL_SIDES = [
  { x: 1, y: -1 },
  { x: -1, y: -1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
];

/**
 * The corner of a point where its letter is farthest from the lines that leave
 * it, so no line crosses it out.
 * @param {{ x: number, y: number }} point - The point with the letter.
 * @param {{ x: number, y: number }[]} ends - Where its lines go.
 * @returns {{ x: number, y: number }} e.g. `{ x: 1, y: -1 }`, up and right.
 */
export function labelSide(point, ends) {
  // Angle between a corner and the closest line: the bigger, the clearer
  const room = (side) =>
    Math.min(
      ...ends.map((end) => {
        const line = Math.atan2(end.y - point.y, end.x - point.x);
        const turn = Math.abs(Math.atan2(side.y, side.x) - line);
        return Math.min(turn, 2 * Math.PI - turn);
      }),
    );
  return LABEL_SIDES.reduce((best, side) =>
    room(side) > room(best) + 0.001 ? side : best,
  );
}

/**
 * Whether the dragged point may be dropped on a crossing. It may not land on
 * a fixed point: PA or PB would be 0, which teaches nothing.
 * @param {{ x: number, y: number }[]} fixed - The points that do not move.
 * @param {{ x: number, y: number }} crossing - Where it would be dropped.
 * @returns {boolean} e.g. `true` for a free crossing.
 */
export function canDropOn(fixed, crossing) {
  return !fixed.some(
    (point) => point.x === crossing.x && point.y === crossing.y,
  );
}

/**
 * Whether the dragged point P solves the goal of a practice question.
 * - `midpoint`: P is the middle of AB.
 * The goal «PA = PB away from AB» was taken out (ADR 0155): in the book the
 * bisector is any line through the midpoint, not those points.
 * @param {'midpoint'} goal - What the question asks.
 * @param {{ x: number, y: number }} a - Point A.
 * @param {{ x: number, y: number }} b - Point B.
 * @param {{ x: number, y: number }} p - Where the pupil left P.
 * @returns {boolean} True if it is solved.
 */
export function boardGoalMet(goal, a, b, p) {
  return goal === 'midpoint' && 2 * p.x === a.x + b.x && 2 * p.y === a.y + b.y;
}

/** Letters of the two ends; P is always the point that moves. */
const END_NAMES = [
  ['A', 'B'],
  ['C', 'D'],
  ['E', 'F'],
  ['R', 'S'],
];

/**
 * Numbers of a midpoint question, in squares of the grid. AB is horizontal or
 * vertical and measures 4 or 6, so its midpoint is on a crossing. P starts
 * in line with A, two squares away: neither goal is solved yet. Everything
 * stays between 1 and 7, the crossings of a 320 px phone.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ a: { x: number, y: number }, b: { x: number, y: number },
 *   start: { x: number, y: number }, ends: string[], half: number,
 *   check: { kind: 'yes' | 'off' | 'uneven', m: { x: number, y: number } },
 *   drawn: number }}
 *   The board; `half`: AM in the question with no board, never the 3 of the
 *   task; `check`: where M is in «is M the midpoint?»; and `drawn`: AM in the
 *   whole problem, small because it is drawn with one square for each cm.
 */
export function moveNumbers(randomBetween) {
  const length = 2 * randomBetween(2, 3);
  const from = randomBetween(1, 7 - length);
  const across = randomBetween(3, 5);
  const side = randomBetween(0, 1) === 0 ? -2 : 2;
  const isVertical = randomBetween(0, 1) === 1;
  const at = (x, y) => (isVertical ? { x: y, y: x } : { x, y });
  // Is M the midpoint? Yes, equidistant but off AB, or on AB but not halfway
  const kind = /** @type {const} */ (['yes', 'off', 'uneven'])[
    randomBetween(0, 2)
  ];
  let part = length / 2;
  if (kind === 'uneven') {
    part = randomBetween(1, length - 2);
    if (part >= length / 2) part += 1;
  }
  const away = kind === 'off' ? side : 0;
  return {
    a: at(from, across),
    b: at(from + length, across),
    check: { kind, m: at(from + part, across + away) },
    start: at(from, across + side),
    ends: END_NAMES[randomBetween(0, END_NAMES.length - 1)],
    half: randomBetween(4, 9),
    drawn: randomBetween(2, 3),
  };
}

/** Lowercase names of lines, as the book writes them: ℓ, m, n… */
const LINE_NAMES = ['ℓ', 'm', 'n', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w'];

/**
 * The name of a new line: the first one that no line has.
 * @param {(string | undefined)[]} names - Names of the lines on the board.
 * @returns {string} e.g. `'m'` when there is already a line ℓ.
 */
export function nextLineName(names) {
  return LINE_NAMES.find((name) => !names.includes(name)) ?? '';
}

/**
 * Where to write the name of a line: near one of the edges it reaches, a bit
 * in from the arrow and above the line (to its right if it is upright). Near
 * a corner that spot may be cut by the edge: then it goes further in, or
 * under the line.
 * @param {{ x: number, y: number }} start - One end of the line, in px.
 * @param {{ x: number, y: number }} end - The end the name goes by.
 * @param {number} distance - How far from the line and from the edges, in px.
 * @param {{ width: number, height: number }} board - Size of the board, in px.
 * @returns {{ x: number, y: number }} The middle of the name.
 */
export function lineNameSpot(start, end, distance, board) {
  const length = Math.hypot(start.x - end.x, start.y - end.y);
  // One step along the line, back from the end
  const along = {
    x: (start.x - end.x) / length,
    y: (start.y - end.y) / length,
  };
  // One step across it: of the two sides, the upper one (or the right one)
  let across = { x: -along.y, y: along.x };
  if (across.y > 0 || (across.y === 0 && across.x < 0)) {
    across = { x: -across.x, y: -across.y };
  }
  const fits = ({ x, y }) =>
    Math.min(x, y, board.width - x, board.height - y) >= distance;
  // Best places first: above the line, near the arrow. «steps» starts at 2:
  // on a slant, one step each way would put the name on the very edge
  const spots = [1, -1].flatMap((side) =>
    [2, 3, 4].map((steps) => ({
      x: end.x + (steps * along.x + side * across.x) * distance,
      y: end.y + (steps * along.y + side * across.y) * distance,
    })),
  );
  return spots.find(fits) ?? spots[0];
}

/**
 * Whether the line through P and Q is the line through A and B: both P and Q
 * are on it.
 * @param {{ x: number, y: number }} a - One point of the line.
 * @param {{ x: number, y: number }} b - Another, not the same as `a`.
 * @param {{ x: number, y: number }} p - One point of the other line.
 * @param {{ x: number, y: number }} q - Another, not the same as `p`.
 * @returns {boolean}
 */
export function isSameLine(a, b, p, q) {
  return isOnLine(a, b, p) && isOnLine(a, b, q);
}

/**
 * Whether P is on line AB: AP goes in the same direction as AB (the cross
 * product of the two is 0).
 * @param {{ x: number, y: number }} a
 * @param {{ x: number, y: number }} b
 * @param {{ x: number, y: number }} p
 * @returns {boolean}
 */
export function isOnLine(a, b, p) {
  return (b.x - a.x) * (p.y - a.y) === (b.y - a.y) * (p.x - a.x);
}

/** Steps between points of a line, in squares: flat, upright and slanted. */
const LINE_STEPS = [
  [2, 0],
  [0, 2],
  [2, 2],
  [2, -2],
  [2, 1],
  [1, 2],
];

/** Letters of four points. */
const POINT_NAMES = [
  ['A', 'B', 'C', 'D'],
  ['M', 'N', 'P', 'Q'],
  ['R', 'S', 'T', 'U'],
];

/**
 * Numbers of a question about lines (class 70), in squares of the grid: three
 * points on a line, which is not always flat, and one clearly off it.
 * Everything stays between 1 and 7, the crossings of a 320 px phone.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ on: { x: number, y: number }[], off: { x: number, y: number },
 *   names: string[] }} The points of the line in order, the one off it and
 *   the four letters.
 */
export function lineNumbers(randomBetween) {
  const [dx, dy] = LINE_STEPS[randomBetween(0, LINE_STEPS.length - 1)];
  // The first point leaves room for two more steps
  const x = randomBetween(1, 7 - 2 * dx);
  const y = randomBetween(1 + Math.max(0, -2 * dy), 7 - Math.max(0, 2 * dy));
  const on = [0, 1, 2].map((i) => ({ x: x + i * dx, y: y + i * dy }));
  const far = [];
  for (let px = 1; px <= 7; px += 1) {
    for (let py = 1; py <= 7; py += 1) {
      // Distance to the line, in squares: 1.5 or more is clearly off
      const distance =
        Math.abs(dx * (py - y) - dy * (px - x)) / Math.hypot(dx, dy);
      if (distance >= 1.5) far.push({ x: px, y: py });
    }
  }
  return {
    on,
    off: far[randomBetween(0, far.length - 1)],
    names: POINT_NAMES[randomBetween(0, POINT_NAMES.length - 1)],
  };
}

/**
 * The point to tap next when the board shows how to draw between two points.
 * @template {{ name: string }} P
 * @param {P[]} guide - The two points to join.
 * @param {{ name: string } | undefined} chosen - The point already tapped.
 * @returns {P} The first one, or the other one once it is chosen.
 */
export function guideTarget([first, second], chosen) {
  return chosen?.name === first.name ? second : first;
}

/** The ruler goes from 0 to this number: the longest segment at 320 px. */
const RULER_SQUARES = 6;

/**
 * The number of the ruler next to a point. The ruler is measured in squares
 * of the grid, so it is the distance from its 0 divided by one square.
 * @param {{ x: number, y: number, vertical?: boolean }} ruler - Where its 0
 *   is, in px, and whether it is turned to count downwards.
 * @param {{ x: number, y: number }} point - The point to read, in px.
 * @param {number} gap - Distance between grid lines, in px.
 * @returns {number | undefined} e.g. `4`; nothing if the point is not on its
 *   edge.
 */
export function rulerNumberAt(ruler, point, gap) {
  const along = ruler.vertical ? 'y' : 'x';
  const across = ruler.vertical ? 'x' : 'y';
  if (point[across] !== ruler[across]) return undefined;
  const number = (point[along] - ruler[along]) / gap;
  return number >= 0 && number <= RULER_SQUARES ? number : undefined;
}

/**
 * The ruler turned around its 0: from horizontal to vertical and back.
 * @param {{ x: number, y: number, vertical?: boolean }} ruler - Where its 0
 *   is, in px.
 * @returns {{ x: number, y: number, vertical: boolean }} A new ruler with the
 *   same 0.
 */
export function turnRuler(ruler) {
  return { ...ruler, vertical: !ruler.vertical };
}

/**
 * Whether a finger takes hold of the ruler. Its body hangs two squares from
 * the edge (below, or to the left when turned). The half square next to the
 * edge is left free: a tap there puts a point on the crossing the ruler marks.
 * @param {{ x: number, y: number, vertical?: boolean }} ruler - Where its 0
 *   is, in px.
 * @param {{ x: number, y: number }} finger - Where the finger touched.
 * @param {number} gap - Distance between grid lines, in px.
 * @returns {boolean}
 */
export function rulerGrabbedAt(ruler, finger, gap) {
  const along = ruler.vertical ? finger.y - ruler.y : finger.x - ruler.x;
  const depth = ruler.vertical ? ruler.x - finger.x : finger.y - ruler.y;
  const margin = gap / 2;
  return (
    along >= -margin &&
    along <= RULER_SQUARES * gap + margin &&
    depth >= margin &&
    depth <= 2 * gap
  );
}

/**
 * The end of a segment that is not A, if one of its two ends is A.
 * @param {{ x: number, y: number }} a - Point A.
 * @param {{ x: number, y: number }} p - One end of the segment drawn.
 * @param {{ x: number, y: number }} q - The other end.
 * @returns {{ x: number, y: number } | undefined}
 */
function otherEnd(a, p, q) {
  if (p.x === a.x && p.y === a.y) return q;
  if (q.x === a.x && q.y === a.y) return p;
  return undefined;
}

/**
 * Whether the segment drawn is AB with the length asked (ADR 0150). Any B at
 * that distance is right, also on a slant: a 3 × 4 segment measures 5.
 * @param {{ x: number, y: number }} a - Point A, in squares.
 * @param {number} length - The length asked, in squares.
 * @param {{ x: number, y: number }} p - One end of the segment drawn.
 * @param {{ x: number, y: number }} q - The other end.
 * @returns {boolean}
 */
export function segmentGoalMet(a, length, p, q) {
  const b = otherEnd(a, p, q);
  return Boolean(b) && lengthInSquares(a, b, 1) === length;
}

/**
 * Whether the segment from A is one square short or long: the mistake of
 * counting the marks of the ruler instead of the spaces.
 * @param {{ x: number, y: number }} a - Point A, in squares.
 * @param {number} length - The length asked, in squares.
 * @param {{ x: number, y: number }} p - One end of the segment drawn.
 * @param {{ x: number, y: number }} q - The other end.
 * @returns {boolean}
 */
export function segmentOffByOne(a, length, p, q) {
  const b = otherEnd(a, p, q);
  return Boolean(b) && Math.abs(lengthInSquares(a, b, 1) - length) === 1;
}

/**
 * Moves the ruler's 0 if the finger could hardly reach the ruler there: turned,
 * its body hangs to the left, so not on the first column; flat, it hangs
 * below, so not on the last row.
 * @param {{ x: number, y: number, vertical?: boolean }} ruler - Where its 0
 *   is, on a crossing.
 * @param {number} gap - Distance between grid lines.
 * @param {{ width: number, height: number }} board - Size of the board.
 * @returns {{ x: number, y: number, vertical?: boolean }} A new ruler.
 */
export function keepRulerGrabbable(ruler, gap, board) {
  if (ruler.vertical) return { ...ruler, x: Math.max(ruler.x, 2 * gap) };
  const last = lastCrossing(board.height, gap);
  return { ...ruler, y: Math.min(ruler.y, last - gap) };
}

/**
 * Numbers of the questions that measure with the ruler (class 71), in squares
 * of the grid. Everything stays between 1 and 7, the crossings of a 320 px
 * phone, and where the ruler can be grabbed.
 * - `place`: only move the ruler until its 0 is on A.
 * - `guided`: the ruler's 0 is already on A; B goes to its right.
 * - `lineUp`: the ruler starts away from A, turned the other way.
 * - `broken`: a segment already drawn, with A on `from` instead of 0.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 */
export function segmentNumbers(randomBetween) {
  const names = () => END_NAMES[randomBetween(0, END_NAMES.length - 1)];

  // Away from the first column, so the ruler has to move both ways
  const placeA = { x: randomBetween(2, 3), y: randomBetween(1, 6) };

  const guidedLength = randomBetween(2, 6);
  const guidedA = {
    x: randomBetween(1, 7 - guidedLength),
    y: randomBetween(1, 6),
  };

  const length = randomBetween(2, 6);
  const isUpright = randomBetween(0, 1) === 1;
  // Upright: A never on the first column, where a turned ruler cannot go
  const a = isUpright
    ? { x: randomBetween(2, 7), y: randomBetween(1, 7 - length) }
    : { x: randomBetween(1, 7 - length), y: randomBetween(1, 6) };
  // The ruler waits on the far half of the board, away from A
  const parked = isUpright
    ? { x: 1, y: a.y >= 4 ? 2 : 5 }
    : { x: a.x >= 4 ? 2 : 5, y: 1 };

  // A from 2, so «the number under B» and «one too many» are never the same
  const from = randomBetween(2, 4);
  const brokenLength = randomBetween(2, 6 - from);
  const isTurned = randomBetween(0, 1) === 1;
  const line = randomBetween(2, 6);
  const at = (number) =>
    isTurned ? { x: line, y: 1 + number } : { x: 1 + number, y: line };

  return {
    place: {
      a: placeA,
      ruler: { x: 1, y: placeA.y >= 4 ? 2 : 5, vertical: false },
      ends: names(),
    },
    guided: {
      a: guidedA,
      length: guidedLength,
      ruler: { ...guidedA, vertical: false },
      ends: names(),
    },
    lineUp: {
      a,
      length,
      isUpright,
      ruler: { ...parked, vertical: !isUpright },
      ends: names(),
    },
    broken: {
      a: at(from),
      b: at(from + brokenLength),
      from,
      length: brokenLength,
      ruler: { ...at(0), vertical: isTurned },
      ends: names(),
    },
    review: { a: at(from), b: at(from + brokenLength), ends: names() },
  };
}

/**
 * Where the box for each point's letter goes: right above it. Boxes of points
 * close together move apart sideways, so they never overlap, and stay inside
 * the board.
 * @param {{ x: number, y: number }[]} points - The points, in px.
 * @param {number} size - Side of a box, in px.
 * @param {{ width: number, height: number }} board - Size of the board, in px.
 * @returns {{ x: number, y: number }[]} The center of each box, by point.
 */
export function letterSpots(points, size, board) {
  const step = size + 4;
  const spots = points.map(({ x, y }) => ({
    x,
    // Below, if there is no room above
    y: y - size < size / 2 ? y + size : y - size,
  }));
  const fromLeft = [...spots].sort((a, b) => a.x - b.x);
  // Left to right, each one clear of the one before
  fromLeft.forEach((spot, i) => {
    if (i > 0) spot.x = Math.max(spot.x, fromLeft[i - 1].x + step);
  });
  // Right to left, back inside the board
  let limit = board.width - size / 2;
  for (const spot of [...fromLeft].reverse()) {
    spot.x = Math.min(spot.x, limit);
    limit = spot.x - step;
  }
  return spots;
}
