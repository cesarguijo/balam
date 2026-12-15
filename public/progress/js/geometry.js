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
 * One tap with the Line tool. The first point tapped is chosen; the second
 * one draws the line through both. Tapping the chosen point again lets it go.
 * Tapping where there is no point changes nothing.
 * @template {{ name: string }} P
 * @param {P | undefined} chosen - The point waiting for its pair, if any.
 * @param {P | undefined} touched - The point tapped now, from `pointNear`.
 * @returns {{ chosen: P | undefined, line: [P, P] | undefined }} The point
 *   still waiting, and the two points of the new line, if there is one.
 */
export function tapForLine(chosen, touched) {
  if (!touched) return { chosen, line: undefined };
  if (!chosen) return { chosen: touched, line: undefined };
  // The same point twice is not a line: a line needs two points
  if (touched.name === chosen.name)
    return { chosen: undefined, line: undefined };
  return { chosen: undefined, line: [chosen, touched] };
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
