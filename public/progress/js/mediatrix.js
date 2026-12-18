// Pure logic of the perpendicular bisector of a side of a triangle with ruler
// and compass (class 79, exercise 3.3, ADR 0168).

/** Triangle names of the practice. The book's one, ABC, is left out. */
const names = ['PQR', 'DEF', 'KLM'];

/**
 * @typedef {{ x: number, y: number }} Point
 * @typedef {{ letters: string, top: number, slant: number, lean: -1 | 1 }} MediatrixNumbers
 *   - `top` is the place in `letters` of the vertex drawn above; the asked
 *   side joins the other two.
 */

/**
 * The triangle of one screen.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {MediatrixNumbers}
 * @example
 * mediatrixNumbers((from) => from); // { letters: 'PQR', top: 0, slant: -16, lean: -1 }
 */
export function mediatrixNumbers(randomBetween) {
  return {
    letters: names[randomBetween(0, names.length - 1)],
    top: randomBetween(0, 2),
    slant: 8 * randomBetween(-2, 2),
    lean: randomBetween(0, 1) === 0 ? -1 : 1,
  };
}

/**
 * The places of the two ends of the asked side in the letters.
 * @param {number} top - The place of the vertex above.
 * @returns {[number, number]} Left end first.
 * @example
 * askedEnds(0); // [1, 2]
 */
export function askedEnds(top) {
  return [(top + 1) % 3, (top + 2) % 3];
}

/**
 * Where the three vertices go on the board. The asked side is a little below
 * the centre, so the arcs cross above and below it.
 * @param {{ width: number, height: number }} size - Of the board, in px.
 * @param {MediatrixNumbers} numbers
 * @returns {(Point & { name: string })[]} In the order of the letters.
 */
export function triangleCorners(size, { letters, top, slant, lean }) {
  const length = Math.round(Math.min(size.width, size.height) * 0.42);
  const middle = { x: size.width / 2, y: size.height * 0.55 };
  const radians = (slant * Math.PI) / 180;
  // Half the side, to the right of the middle (y grows downwards)
  const half = {
    x: (Math.cos(radians) * length) / 2,
    y: (-Math.sin(radians) * length) / 2,
  };
  const [left, right] = askedEnds(top);
  const corners = [];
  corners[left] = { x: middle.x - half.x, y: middle.y - half.y };
  corners[right] = { x: middle.x + half.x, y: middle.y + half.y };
  corners[top] = {
    x: middle.x + lean * length * 0.35,
    y: middle.y - length * 0.95,
  };
  return corners.map((point, place) => ({
    name: letters[place],
    x: Math.round(point.x),
    y: Math.round(point.y),
  }));
}

/**
 * The arc «Trazar arco» draws from one end of a side: toward the other end,
 * wide enough to pass over the two places where the arcs will cross.
 * @param {Point} centre - The end with the needle.
 * @param {Point} other - The other end of the side.
 * @param {number} opening - Radius, in px.
 * @returns {{ centre: Point, opening: number, from: number, to: number }} In
 *   radians, as the screen sees them.
 */
export function mediatrixArc(centre, other, opening) {
  const distance = Math.hypot(other.x - centre.x, other.y - centre.y);
  const direction = Math.atan2(other.y - centre.y, other.x - centre.x);
  // At the crossing: cos(angle) = half the side / opening
  const half = Math.acos(Math.min(1, distance / 2 / opening)) + 0.25;
  return { centre, opening, from: direction - half, to: direction + half };
}

/**
 * Where two circles cross, even with different openings.
 * @param {{ centre: Point, opening: number }} first
 * @param {{ centre: Point, opening: number }} second
 * @returns {Point[]} The upper one on the screen first; empty if they do not
 *   cross twice.
 * @example
 * circleCrossings(
 *   { centre: { x: 0, y: 0 }, opening: 5 },
 *   { centre: { x: 6, y: 0 }, opening: 5 },
 * ); // [{ x: 3, y: -4 }, { x: 3, y: 4 }]
 */
export function circleCrossings(first, second) {
  const dx = second.centre.x - first.centre.x;
  const dy = second.centre.y - first.centre.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0) return [];
  // From the first centre, along the side, to the foot of the common chord
  const along =
    (first.opening ** 2 - second.opening ** 2 + distance ** 2) / (2 * distance);
  const squared = first.opening ** 2 - along ** 2;
  if (squared <= 0) return [];
  const height = Math.sqrt(squared);
  const foot = {
    x: first.centre.x + (dx * along) / distance,
    y: first.centre.y + (dy * along) / distance,
  };
  const up = { x: (-dy * height) / distance, y: (dx * height) / distance };
  return [
    { x: foot.x + up.x, y: foot.y + up.y },
    { x: foot.x - up.x, y: foot.y - up.y },
  ].sort((a, b) => a.y - b.y);
}

/**
 * Checks what the pupil built: the line through the crossings is the
 * perpendicular bisector only if the needle was on the ends of the asked side,
 * with the same opening on both.
 * @param {{ asked: [number, number], ends: number[], openings: number[] } | undefined} drawn
 *   Places of the vertices and the openings of the two arcs; `undefined` if
 *   there is no line.
 * @returns {'right' | 'wrong-side' | 'wrong-opening' | 'wrong'}
 * @example
 * checkMediatrix({ asked: [1, 2], ends: [2, 1], openings: [90, 90] }); // 'right'
 */
export function checkMediatrix(drawn) {
  if (!drawn) return 'wrong';
  const { asked, ends, openings } = drawn;
  if (!asked.every((place) => ends.includes(place))) return 'wrong-side';
  return Math.abs(openings[0] - openings[1]) < 1 ? 'right' : 'wrong-opening';
}

// Class 79, exercise 3.2 (ADR 0169): the perpendicular from a point P outside
// the line m. One arc from P cuts m twice (A and B); then the same bisector
// of 3.3 is drawn on those two cuts.

/**
 * The point P above the line m, of one screen.
 * @param {(from: number, to: number) => number} randomBetween
 * @returns {{ slant: number, shift: number }} `slant` tilts m in degrees;
 *   `shift` moves the foot of P left (-1), at the centre (0) or right (1).
 * @example
 * pointLineNumbers((from) => from); // { slant: -16, shift: -1 }
 */
export function pointLineNumbers(randomBetween) {
  return {
    slant: 8 * randomBetween(-2, 2),
    shift: randomBetween(-1, 1),
  };
}

/**
 * P and the line m on the board. m crosses near the middle, P is above it.
 * @param {{ width: number, height: number }} size - Of the board, in px.
 * @param {{ slant: number, shift: number, below?: boolean }} numbers - With
 *   `below`, P goes under m (case b of class 80) and m is a little higher.
 * @returns {{ point: Point & { name: string }, line: [Point, Point] }}
 */
export function pointLineCorners(size, { slant, shift, below = false }) {
  const radians = (slant * Math.PI) / 180;
  const along = { x: Math.cos(radians), y: Math.sin(radians) };
  // Up from m, perpendicular to it (y grows downwards, so y is negative)
  const side = below ? -1 : 1;
  const up = { x: side * along.y, y: -side * along.x };
  const halfLine = size.width * 0.42;
  // Near the centre: the arcs of A and B cross below m too
  const middle = { x: size.width / 2, y: size.height * (below ? 0.45 : 0.55) };
  const foot = {
    x: middle.x + shift * size.width * 0.15 * along.x,
    y: middle.y + shift * size.width * 0.15 * along.y,
  };
  const height = Math.min(size.width, size.height) * 0.3;
  const round = (p) => ({ x: Math.round(p.x), y: Math.round(p.y) });
  return {
    point: {
      name: 'P',
      ...round({ x: foot.x + up.x * height, y: foot.y + up.y * height }),
    },
    line: [
      round({
        x: middle.x - along.x * halfLine,
        y: middle.y - along.y * halfLine,
      }),
      round({
        x: middle.x + along.x * halfLine,
        y: middle.y + along.y * halfLine,
      }),
    ],
  };
}

/**
 * The foot of the perpendicular from a point to the line through a and b.
 * @param {Point} point
 * @param {Point} a
 * @param {Point} b
 * @returns {Point}
 * @example
 * footOn({ x: 2, y: 5 }, { x: 0, y: 0 }, { x: 10, y: 0 }); // { x: 2, y: 0 }
 */
export function footOn(point, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy);
  return { x: a.x + t * dx, y: a.y + t * dy };
}

/**
 * Where a circle cuts a line, the left cut first. Empty if it does not reach.
 * @param {Point} centre
 * @param {number} opening - Radius, in px.
 * @param {Point} a - A point of the line.
 * @param {Point} b - Another point of it.
 * @returns {Point[]}
 * @example
 * lineCrossings({ x: 0, y: 0 }, 5, { x: -10, y: 3 }, { x: 10, y: 3 });
 * // [{ x: -4, y: 3 }, { x: 4, y: 3 }]
 */
export function lineCrossings(centre, opening, a, b) {
  const foot = footOn(centre, a, b);
  const distance = Math.hypot(centre.x - foot.x, centre.y - foot.y);
  if (opening <= distance) return [];
  const half = Math.sqrt(opening ** 2 - distance ** 2);
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const step = {
    x: ((b.x - a.x) / length) * half,
    y: ((b.y - a.y) / length) * half,
  };
  return [
    { x: foot.x - step.x, y: foot.y - step.y },
    { x: foot.x + step.x, y: foot.y + step.y },
  ].sort((p, q) => p.x - q.x);
}

/**
 * The arc from P that passes over both cuts of the line (as `mediatrixArc`).
 * @param {Point} point - P, the needle.
 * @param {Point} foot - The foot of P on the line.
 * @param {number} opening - Radius, in px; at least the distance to the line.
 * @returns {{ centre: Point, opening: number, from: number, to: number }}
 */
export function pointArc(point, foot, opening) {
  const distance = Math.hypot(foot.x - point.x, foot.y - point.y);
  const direction = Math.atan2(foot.y - point.y, foot.x - point.x);
  // The cuts are seen at cos(angle) = distance / opening, on each side
  const half = Math.acos(Math.min(1, distance / opening)) + 0.25;
  return {
    centre: point,
    opening,
    from: direction - half,
    to: direction + half,
  };
}

/**
 * The smallest opening of the arc from P: a bit more than the distance to the
 * line, so A and B are far enough apart to work with.
 * @param {number} distance - From P to the line, in px.
 * @returns {number}
 */
export function pointArcMinimum(distance) {
  return Math.ceil(distance * 1.15);
}

/**
 * The most the arc from P can open: small enough that both cuts stay on the
 * board, even with P at a side.
 * @param {number} distance - From P to the line, in px.
 * @param {number} width - Of the board, in px.
 * @returns {number}
 */
export function pointBiggestOpening(distance, width) {
  return Math.round(Math.min(distance * 1.35, width * 0.45));
}

/**
 * Checks the perpendicular: the line through the two crossings must pass
 * through P, and both arcs must have the same opening.
 * @param {{ point: Point, through: [Point, Point], openings: number[] } | undefined} drawn
 * @returns {'right' | 'wrong' | 'wrong-opening'}
 * @example
 * checkPerpendicular({
 *   point: { x: 0, y: 0 },
 *   through: [{ x: 0, y: 3 }, { x: 0, y: -3 }],
 *   openings: [90, 90],
 * }); // 'right'
 */
export function checkPerpendicular(drawn) {
  if (!drawn) return 'wrong';
  const { point, through, openings } = drawn;
  if (Math.abs(openings[0] - openings[1]) >= 1) return 'wrong-opening';
  const distance = distanceToLine(point, through[0], through[1]);
  return distance < 6 ? 'right' : 'wrong';
}

/**
 * How far a point is from the line through a and b, in px.
 * @param {Point} point
 * @param {Point} a
 * @param {Point} b
 * @returns {number}
 */
export function distanceToLine(point, a, b) {
  const foot = footOn(point, a, b);
  return Math.hypot(point.x - foot.x, point.y - foot.y);
}

/**
 * The most the compass can open for the arcs of A and B: a little under AB,
 * and never so much that the two crossings leave the board.
 * @param {Point} a
 * @param {Point} b
 * @param {number} height - Of the board, in px.
 * @returns {number}
 * @example
 * cutBiggestOpening({ x: 0, y: 100 }, { x: 60, y: 100 }, 200); // 57
 */
export function cutBiggestOpening(a, b, height) {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const middle = (a.y + b.y) / 2;
  // How far above or below AB a crossing can be, with a margin for the dot
  const room = Math.min(middle, height - middle) - 16;
  return Math.floor(Math.min(length * 0.95, Math.hypot(length / 2, room)));
}

/**
 * The short arc from A or B in exercise 3.2: only where the two arcs cross,
 * on the other side of AB from P. P is already a point of the perpendicular,
 * so one crossing is enough.
 * @param {Point} centre - The cut with the needle.
 * @param {Point} other - The other cut.
 * @param {Point} point - P.
 * @param {number} opening - Radius, in px; at least half of AB.
 * @returns {{ centre: Point, opening: number, from: number, to: number }} In
 *   radians, as the screen sees them.
 */
export function farSideArc(centre, other, point, opening) {
  const dx = other.x - centre.x;
  const dy = other.y - centre.y;
  // At the crossing: cos(angle) = half of AB / opening
  const turn = Math.acos(Math.min(1, Math.hypot(dx, dy) / 2 / opening));
  // Positive if P is on the side a positive turn goes to
  const sideOfPoint = dx * (point.y - centre.y) - dy * (point.x - centre.x);
  const crossing = Math.atan2(dy, dx) + (sideOfPoint > 0 ? -turn : turn);
  return { centre, opening, from: crossing - 0.4, to: crossing + 0.4 };
}

// Class 79, exercise 3.4 (ADR 0170): the point O at the same distance from
// three points. It is where the bisectors of two of their segments cross.

/**
 * The three points of one screen. They lie on a circle around the middle of
 * the board, so O is always there and the construction fits.
 * @param {(from: number, to: number) => number} randomBetween
 * @returns {{ letters: string, angles: number[] }} `angles` in degrees, as in
 *   math: lower right, top and lower left (the book's figure).
 * @example
 * threePointNumbers((from) => from); // { letters: 'PQR', angles: [340, 80, 190] }
 */
export function threePointNumbers(randomBetween) {
  return {
    letters: names[randomBetween(0, names.length - 1)],
    angles: [350, 90, 200].map((base) => base + 5 * randomBetween(-2, 2)),
  };
}

/**
 * Where the three points go on the board.
 * @param {{ width: number, height: number }} size - Of the board, in px.
 * @param {{ letters: string, angles: number[] }} numbers
 * @returns {(Point & { name: string })[]} In the order of the letters.
 */
export function threeCorners(size, { letters, angles }) {
  const radius = Math.min(size.width, size.height) * 0.3;
  return angles.map((degrees, place) => {
    const radians = (degrees * Math.PI) / 180;
    return {
      name: letters[place],
      x: Math.round(size.width / 2 + radius * Math.cos(radians)),
      y: Math.round(size.height / 2 - radius * Math.sin(radians)),
    };
  });
}

/**
 * The point at the same distance from a, b and c: the centre of the circle
 * through them. The three must not be on one line.
 * @param {Point} a
 * @param {Point} b
 * @param {Point} c
 * @returns {Point}
 * @example
 * circumcentre({ x: 0, y: 0 }, { x: 6, y: 0 }, { x: 0, y: 8 }); // { x: 3, y: 4 }
 */
export function circumcentre(a, b, c) {
  const [bx, by] = [b.x - a.x, b.y - a.y];
  const [cx, cy] = [c.x - a.x, c.y - a.y];
  const twice = 2 * (bx * cy - by * cx);
  const [toB, toC] = [bx * bx + by * by, cx * cx + cy * cy];
  return {
    x: a.x + (cy * toB - by * toC) / twice,
    y: a.y + (bx * toC - cx * toB) / twice,
  };
}

/**
 * The most the compass can open on a segment of three points: more would take
 * a crossing off the board.
 * @param {Point} a
 * @param {Point} b
 * @returns {number} In px.
 */
export function threeBiggestOpening(a, b) {
  return Math.floor(Math.hypot(b.x - a.x, b.y - a.y) * 0.8);
}

/**
 * A short arc from one end, only where it will cross the arc of the other end.
 * @param {Point} centre - The end with the needle.
 * @param {Point} other - The other end of the segment.
 * @param {number} opening - Radius, in px; at least half the segment.
 * @param {-1 | 1} turn - Which of the two crossings.
 * @returns {{ centre: Point, opening: number, from: number, to: number }} In
 *   radians, as the screen sees them.
 */
export function crossingArc(centre, other, opening, turn) {
  const distance = Math.hypot(other.x - centre.x, other.y - centre.y);
  const direction = Math.atan2(other.y - centre.y, other.x - centre.x);
  const crossing =
    direction + turn * Math.acos(Math.min(1, distance / 2 / opening));
  return { centre, opening, from: crossing - 0.2, to: crossing + 0.2 };
}

/**
 * Checks O: each bisector needs the same opening on both of its ends, and the
 * pupil has to tap where the two cross.
 * @param {{ openings: number[][], found: boolean } | undefined} drawn -
 *   The two openings of each bisector drawn.
 * @returns {'right' | 'wrong' | 'wrong-opening'}
 * @example
 * checkCircumcentre({ openings: [[90, 90], [80, 80]], found: true }); // 'right'
 */
export function checkCircumcentre(drawn) {
  if (!drawn) return 'wrong';
  const { openings, found } = drawn;
  const differ = openings.some(([one, two]) => Math.abs(one - two) >= 1);
  if (differ) return 'wrong-opening';
  return found && openings.length === 2 ? 'right' : 'wrong';
}

// Class 80, exercise 5: the distance from P to the line m is PO, where O is
// the foot of the perpendicular. Same figure as 3.2, plus one tap on O.

/**
 * The figure of one screen.
 * @param {(from: number, to: number) => number} randomBetween
 * @returns {{ slant: number, shift: number, below: boolean }} `below` is only
 *   used by the screen without help (see `isPointBelow`).
 * @example
 * distanceNumbers((from) => from); // { slant: -16, shift: -1, below: false }
 */
export function distanceNumbers(randomBetween) {
  return {
    ...pointLineNumbers(randomBetween),
    below: randomBetween(0, 1) === 1,
  };
}

/**
 * The book's two cases: the worked example has P above m (case a), the screen
 * with steps has P below (case b) and the last one is by chance.
 * @param {'watch' | 'steps' | 'task'} help - From `compassHelp`.
 * @param {boolean} chance - `below` of `distanceNumbers`.
 * @returns {boolean} Whether P goes below m.
 * @example
 * isPointBelow('steps', false); // true
 */
export function isPointBelow(help, chance) {
  if (help === 'watch') return false;
  return help === 'steps' || chance;
}

/**
 * The crossing of the arcs on the other side of m from P: the one farthest
 * from it.
 * @param {Point} point - P.
 * @param {Point[]} crossings - From `circleCrossings`.
 * @returns {Point | undefined}
 * @example
 * farCrossing({ x: 0, y: 0 }, [{ x: 0, y: 1 }, { x: 0, y: 9 }]); // { x: 0, y: 9 }
 */
export function farCrossing(point, crossings) {
  const away = (one) => Math.hypot(one.x - point.x, one.y - point.y);
  return [...crossings].sort((a, b) => away(b) - away(a))[0];
}

/**
 * Checks the distance: the perpendicular first, then which end the pupil took
 * for the segment from P: its foot O, or a slanted one to A or B.
 * @param {{ point: Point, through: [Point, Point], openings: number[], tapped?: 'foot' | 'cut' } | undefined} drawn
 * @returns {'right' | 'wrong' | 'wrong-opening' | 'oblique'}
 * @example
 * checkDistance(undefined); // 'wrong'
 */
export function checkDistance(drawn) {
  const perpendicular = checkPerpendicular(drawn);
  if (perpendicular !== 'right') return perpendicular;
  return drawn.tapped === 'foot' ? 'right' : 'oblique';
}
