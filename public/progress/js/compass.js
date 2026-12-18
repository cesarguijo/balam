// Pure logic of the compass of taps (ADR 0165). The compass keeps one opening
// until the pupil changes it, so every arc has the same radius.

/**
 * Where two arcs with the same opening cross. If the compass is opened too
 * little the arcs never meet and the list is empty.
 * Example: centres (0, 0) and (6, 0), opening 5 → (3, −4) and (3, 4),
 * because 3² + 4² = 5².
 * @param {{ x: number, y: number }} first - Centre of the first arc.
 * @param {{ x: number, y: number }} second - Centre of the second arc.
 * @param {number} opening - Radius of both arcs.
 * @returns {{ x: number, y: number }[]} 0, 1 or 2 points, left to right and
 *   then top to bottom.
 */
export function arcCrossings(first, second, opening) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0 || distance > 2 * opening) return [];

  // The crossings sit on the perpendicular bisector of the two centres,
  // `height` away from their midpoint (Pythagoras).
  const height = Math.sqrt(opening ** 2 - (distance / 2) ** 2);
  const middle = { x: first.x + dx / 2, y: first.y + dy / 2 };
  const along = { x: -dy / distance, y: dx / distance };

  const points = [
    { x: middle.x + along.x * height, y: middle.y + along.y * height },
    { x: middle.x - along.x * height, y: middle.y - along.y * height },
  ];
  if (height === 0) return [points[0]];
  return points.sort((a, b) => a.x - b.x || a.y - b.y);
}

/**
 * Where an arc with its centre on the vertex cuts one side of the angle. The
 * touched point only gives the direction of the side, so the cut is always
 * `opening` away from the vertex.
 * Example: vertex (0, 0), side through (30, 40), opening 5 → (3, 4).
 * @param {{ x: number, y: number }} vertex - Centre of the arc.
 * @param {{ x: number, y: number }} side - Any other point of the side.
 * @param {number} opening - Radius of the arc.
 * @returns {{ x: number, y: number } | null} The cut, or `null` if `side` is
 *   the vertex (then there is no direction).
 */
export function arcOnSide(vertex, side, opening) {
  const distance = Math.hypot(side.x - vertex.x, side.y - vertex.y);
  if (distance === 0) return null;
  const scale = opening / distance;
  return {
    x: vertex.x + (side.x - vertex.x) * scale,
    y: vertex.y + (side.y - vertex.y) * scale,
  };
}

/**
 * Whether a ray drawn with the ruler goes through a point, give or take a
 * few pixels (a finger is not exact). The point has to be ahead of the
 * start: a ray has a beginning but no end.
 * @param {{ x: number, y: number }} from - Where the ray starts.
 * @param {{ x: number, y: number }} through - Another point of the ray.
 * @param {{ x: number, y: number }} target - The point it should reach.
 * @param {number} tolerance - How far from the ray still counts, in px.
 * @returns {boolean}
 */
export function rayPassesNear(from, through, target, tolerance) {
  const dx = through.x - from.x;
  const dy = through.y - from.y;
  const length = Math.hypot(dx, dy);
  if (length === 0) return false;

  const tx = target.x - from.x;
  const ty = target.y - from.y;
  // Dot product: how far along the ray the target is (negative = behind).
  const along = (tx * dx + ty * dy) / length;
  // Cross product: how far beside the ray it is.
  const beside = Math.abs(tx * dy - ty * dx) / length;
  return along >= 0 && beside <= tolerance;
}

/**
 * The point where the two arcs that start at the cuts of the sides cross, and
 * the bisector goes through. The pupil may change the opening after the first
 * arc, so the arcs from the cuts can have another opening; if it is the same,
 * the vertex, the two cuts and this point are the corners of a rhombus (the
 * book's property) and the bisector is its diagonal. The arcs also cross on
 * the other side of the cuts; the crossing the angle holds is the one farther
 * from the vertex (with the same opening the other one is the vertex itself).
 * On a straight angle (a line, class 78) both crossings are equally far: the
 * upper one on the screen is taken.
 * Example: sides going right and up, openings 10 and 10 → (10, −10).
 * @param {{ x: number, y: number }} vertex - Where the two sides meet.
 * @param {[{ x: number, y: number }, { x: number, y: number }]} sides - A
 *   point of each side.
 * @param {number} cutsOpening - Radius of the arc centred on the vertex.
 * @param {number} [crossOpening] - Radius of the arcs centred on the cuts;
 *   the same as `cutsOpening` if left out.
 * @returns {{ x: number, y: number } | null} The point, or `null` if there is
 *   none (a side is the vertex or the arcs from the cuts do not reach each
 *   other).
 */
export function bisectorApex(
  vertex,
  sides,
  cutsOpening,
  crossOpening = cutsOpening,
) {
  const first = arcOnSide(vertex, sides[0], cutsOpening);
  const second = arcOnSide(vertex, sides[1], cutsOpening);
  if (!first || !second) return null;

  const fromVertex = (point) =>
    Math.hypot(point.x - vertex.x, point.y - vertex.y);
  const inside = arcCrossings(first, second, crossOpening).filter(
    (point) => fromVertex(point) >= cutsOpening / 1000,
  );
  if (inside.length === 0) return null;
  return inside.reduce((far, point) => {
    const further = fromVertex(point) - fromVertex(far);
    // Equally far, give or take the rounding: the upper one
    if (Math.abs(further) < 1) return point.y < far.y ? point : far;
    return further > 0 ? point : far;
  });
}

/**
 * Whether the ray the pupil drew from the vertex is the bisector: the end
 * result is checked, not each arc (ADR 0165).
 * @param {{ x: number, y: number }} vertex - Where the ray starts.
 * @param {[{ x: number, y: number }, { x: number, y: number }]} sides - A
 *   point of each side of the angle.
 * @param {number} opening - Radius of the arc centred on the vertex.
 * @param {{ x: number, y: number }} through - Another point of the ray.
 * @param {number} tolerance - How far from the apex still counts, in px.
 * @param {number} [crossOpening] - Radius of the arcs from the cuts; the same
 *   as `opening` if left out.
 * @returns {boolean}
 */
export function isBisectorRay(
  vertex,
  sides,
  opening,
  through,
  tolerance,
  crossOpening = opening,
) {
  const apex = bisectorApex(vertex, sides, opening, crossOpening);
  return apex !== null && rayPassesNear(vertex, through, apex, tolerance);
}

/**
 * How far from the apex a ray still counts as the bisector: a quarter of the
 * opening. It stays under `opening · sin(angle)`, the distance from the apex
 * to a side, for every angle of the practice (40° to 160°).
 * @param {number} opening - Radius of every arc, in px.
 * @returns {number} Tolerance in px.
 * @example
 * bisectorTolerance(100); // 25
 */
export function bisectorTolerance(opening) {
  return opening / 4;
}

/**
 * Where the hinge of the drawn compass goes. Both legs have the same length,
 * so the hinge is one of the two points that are a leg away from the needle
 * and from the pencil: the same crossing as two arcs (see `arcCrossings`).
 * Example: legs of 5, feet 6 apart → the hinge is (3, −4) above them.
 * @param {{ x: number, y: number }} needle - The foot that stays on the centre.
 * @param {{ x: number, y: number }} pencil - The foot that draws.
 * @param {number} legLength - Length of each leg, in px.
 * @param {'above' | 'below'} side - Which crossing: the higher one on the
 *   screen (the one on the left if the feet are one above the other), or the
 *   other.
 * @returns {{ x: number, y: number }} The hinge. If the feet are farther apart
 *   than both legs can reach, the compass is stretched flat and the hinge
 *   stays halfway between them.
 */
export function compassHinge(needle, pencil, legLength, side) {
  const crossings = arcCrossings(needle, pencil, legLength);
  if (crossings.length === 0) {
    return {
      x: (needle.x + pencil.x) / 2,
      y: (needle.y + pencil.y) / 2,
    };
  }
  return side === 'above' ? crossings[0] : crossings[crossings.length - 1];
}

/**
 * @typedef {{ x: number, y: number }} Point
 * @typedef {{ centre: Point, opening: number, from: number, to: number }} Arc
 *   - The stretch the pencil drew, in radians as the screen sees them (y
 *   down): from `from` to `to`. `to` is smaller than `from` if it turned back.
 * @typedef {{
 *   needle: Point,
 *   opening: number,
 *   direction: number,
 *   arcs: Arc[],
 * }} Compass - The compass lies on the board: the needle foot on a point, the
 *   pencil foot one `opening` away at the angle `direction` (in radians).
 */

/** The compass cannot close more than this, in px: it must stay graspable. */
export const smallestOpening = 30;

/**
 * A compass that has not drawn anything.
 * @param {Point} needle
 * @param {number} opening - Distance between the feet, in px.
 * @param {number} direction - Where the pencil is, seen from the needle.
 * @returns {Compass}
 */
export function newCompass(needle, opening, direction) {
  return { needle, opening, direction, arcs: [] };
}

/**
 * The opening is set with the slider (a number of px). It stays between the
 * smallest and the biggest the compass can have.
 * Example: 500 with a biggest of 160 → 160.
 * @param {Compass} compass
 * @param {number} opening - What the slider says, in px.
 * @param {number} biggest - The most it can open, in px.
 * @returns {Compass}
 */
export function setOpening(compass, opening, biggest) {
  return {
    ...compass,
    opening: Math.max(smallestOpening, Math.min(biggest, opening)),
  };
}

/**
 * The smallest opening for the arcs of A and B: 3/4 of the distance between
 * them. With less, they cross almost on the vertex or not at all.
 * Example: A and B 100 px apart → 75. It is never more than `biggest`.
 * @param {Point} a
 * @param {Point} b
 * @param {number} biggest - The most the compass can open, in px.
 * @returns {number}
 */
export function smallestCrossOpening(a, b, biggest) {
  return Math.min(biggest, Math.hypot(a.x - b.x, a.y - b.y) * 0.75);
}

/** How close to the line of a side a leg's foot must be to hide it, in px. */
const coveredWidth = 12;

/**
 * Which of the two hinges to draw so the legs do not lie along a side of the
 * angle and hide it. Each hinge is scored by how far its two legs are from the
 * lines of the sides; the better one wins.
 * @param {Point} needle - The foot that stays on the centre.
 * @param {Point} pencil - The foot that draws.
 * @param {number} legLength - Length of each leg, in px.
 * @param {Point} vertex - Where the two sides meet.
 * @param {[Point, Point]} sides - A point of each side.
 * @returns {'above' | 'below'}
 */
export function compassHingeSide(needle, pencil, legLength, vertex, sides) {
  const direction = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  // Gap between two lines, 0 to π/2, whichever way they point
  const gap = (one, other) => {
    const difference = Math.abs(one - other) % Math.PI;
    return Math.min(difference, Math.PI - difference);
  };
  const sideAngles = sides.map((side) => direction(vertex, side));
  // A leg hides a side only if it starts on the side's line: a leg that runs
  // parallel but away from it hides nothing (the gap then counts as 90°)
  const touchesLine = (foot, angle) =>
    Math.abs(
      (foot.x - vertex.x) * Math.sin(angle) -
        (foot.y - vertex.y) * Math.cos(angle),
    ) < coveredWidth;
  const score = (side) => {
    const hinge = compassHinge(needle, pencil, legLength, side);
    const legs = [
      { foot: needle, angle: direction(needle, hinge) },
      { foot: pencil, angle: direction(pencil, hinge) },
    ];
    return Math.min(
      ...legs.flatMap((leg) =>
        sideAngles.map((angle) =>
          touchesLine(leg.foot, angle) ? gap(leg.angle, angle) : Math.PI / 2,
        ),
      ),
    );
  };
  return score('below') > score('above') ? 'below' : 'above';
}

/**
 * Which side of the line needle → pencil the hinge is on, as a sign: +1 or −1
 * (the sign of the cross product, y down). Unlike 'above' / 'below', it does
 * not change while the compass turns, so it can be kept during an animation.
 * @param {Point} needle
 * @param {Point} pencil
 * @param {number} legLength
 * @param {'above' | 'below'} side
 * @returns {1 | -1}
 */
export function hingeTurn(needle, pencil, legLength, side) {
  const hinge = compassHinge(needle, pencil, legLength, side);
  const cross =
    (pencil.x - needle.x) * (hinge.y - needle.y) -
    (pencil.y - needle.y) * (hinge.x - needle.x);
  return cross >= 0 ? 1 : -1;
}

/**
 * The hinge on a given side of the line needle → pencil (see `hingeTurn`).
 * Example: needle (0, 0), pencil (6, 0), legs 5 → (3, 4) for +1 and (3, −4)
 * for −1.
 * @param {Point} needle
 * @param {Point} pencil
 * @param {number} legLength
 * @param {1 | -1} turn
 * @returns {Point}
 */
export function compassHingeTurned(needle, pencil, legLength, turn) {
  const side =
    hingeTurn(needle, pencil, legLength, 'above') === turn ? 'above' : 'below';
  return compassHinge(needle, pencil, legLength, side);
}

const fullTurn = 2 * Math.PI;

/**
 * Where the pencil is: one opening away from the needle, at an angle.
 * Example: needle (10, 10), opening 5, angle 0 → (15, 10).
 * @param {Point} needle
 * @param {number} opening
 * @param {number} angle - In radians, as the screen sees it (y down).
 * @returns {Point}
 */
export function pencilTip(needle, opening, angle) {
  return {
    x: needle.x + opening * Math.cos(angle),
    y: needle.y + opening * Math.sin(angle),
  };
}

/** Extra sweep of the arc on the vertex past each side, in radians. */
const arcPadding = 0.15;

/** Half sweep of an arc from a cut, in radians (about 29° each way). */
const crossHalfSweep = 0.5;

/**
 * The arc «Trazar arco» draws: not the whole circle, only the stretch that is
 * needed (ADR 0165). With the needle on the vertex it goes across the angle,
 * a little past each side; from a cut it goes around the place where it meets
 * the other arc (if they do not meet yet, toward the other cut, so the pupil
 * sees they fall short).
 * Angles are in radians as the screen sees them (y down): from `from` to `to`.
 * @param {Compass} compass
 * @param {Point} vertex - Where the two sides meet.
 * @param {[Point, Point]} sides - A point of each side.
 * @returns {Arc}
 */
export function autoArc(compass, vertex, sides) {
  const { needle, opening } = compass;
  const angleTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  const base = { centre: needle, opening };
  if (Math.hypot(needle.x - vertex.x, needle.y - vertex.y) < 1) {
    const first = angleTo(vertex, sides[0]);
    const turn = angleTo(vertex, sides[1]) - first;
    // The short way round, between −π and π
    const short = Math.atan2(Math.sin(turn), Math.cos(turn));
    // A straight angle has two short ways: take the one that goes up
    const isStraight = Math.PI - Math.abs(short) < 0.05;
    const goesUp = Math.sin(first + Math.PI / 2) < 0;
    const low = isStraight
      ? goesUp
        ? first
        : first - Math.PI
      : short >= 0
        ? first
        : first + short;
    return {
      ...base,
      from: low - arcPadding,
      to: low + (isStraight ? Math.PI : Math.abs(short)) + arcPadding,
    };
  }
  const onVertex = compass.arcs.find(
    (arc) => Math.hypot(arc.centre.x - vertex.x, arc.centre.y - vertex.y) < 1,
  );
  const cutsOpening = onVertex ? onVertex.opening : opening;
  const apex = bisectorApex(vertex, sides, cutsOpening, opening);
  const first = arcOnSide(vertex, sides[0], cutsOpening);
  const second = arcOnSide(vertex, sides[1], cutsOpening);
  let target = vertex;
  if (apex) target = apex;
  else if (first && second) {
    target = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
  }
  const direction = angleTo(needle, target);
  return {
    ...base,
    from: direction - crossHalfSweep,
    to: direction + crossHalfSweep,
  };
}

/**
 * «Trazar arco»: the arc is kept and the pencil stays where it ended.
 * @param {Compass} compass
 * @param {Arc} arc
 * @returns {Compass}
 */
export function addArc(compass, arc) {
  // The pencil stays where the arc ended
  return { ...compass, direction: arc.to, arcs: [...compass.arcs, arc] };
}

/**
 * Where an arc cut a side of the angle, if the pencil went over it. Only an
 * arc with the needle on the vertex cuts the sides in the construction.
 * Example: arc of radius 10 on the vertex over the side going right → (10, 0).
 * @param {Arc} arc
 * @param {Point} vertex
 * @param {Point} side - A point of the side.
 * @returns {Point | null}
 */
export function arcCutOnSide(arc, vertex, side) {
  const onVertex =
    Math.hypot(arc.centre.x - vertex.x, arc.centre.y - vertex.y) < 1;
  if (!onVertex) return null;
  const angle = Math.atan2(side.y - vertex.y, side.x - vertex.x);
  const sweep = arc.to - arc.from;
  // How far from where the arc began, going the way it went
  const away = sweep >= 0 ? angle - arc.from : arc.from - angle;
  const reached = ((away % fullTurn) + fullTurn) % fullTurn;
  if (reached > Math.abs(sweep)) return null;
  return pencilTip(vertex, arc.opening, angle);
}

/**
 * The needle is put on a point: the pencil lies where the pupil has to start
 * turning it. On the vertex it lies on the first side, so the arc crosses the
 * angle from there. On any other point it lies toward the vertex.
 * Example: needle on the vertex, first side going right → the pencil points at 0.
 * @param {Compass} compass
 * @param {Point} spot - The point the needle goes on.
 * @param {Point} vertex
 * @param {[Point, Point]} sides
 * @returns {Compass}
 */
export function placeNeedle(compass, spot, vertex, sides) {
  const angleTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  const onVertex = Math.hypot(spot.x - vertex.x, spot.y - vertex.y) < 1;
  const direction = onVertex
    ? angleTo(vertex, sides[0])
    : angleTo(spot, vertex);
  return { ...compass, needle: spot, direction };
}

/**
 * Where the arcs drawn so far cut the sides of the angle: the points the
 * needle can rest on after the first arc.
 * @param {Arc[]} arcs
 * @param {Point} vertex
 * @param {[Point, Point]} sides
 * @returns {Point[]}
 */
export function cutsOfArcs(arcs, vertex, sides) {
  return arcs.flatMap((arc) =>
    sides.map((side) => arcCutOnSide(arc, vertex, side)).filter(Boolean),
  );
}

/**
 * Whether «Trazar arco» can work: the needle rests on the vertex or on a cut,
 * and that same arc (same centre, same opening) is not drawn already.
 * @param {Compass} compass
 * @param {Point} vertex
 * @param {[Point, Point]} sides
 * @returns {boolean}
 */
export function canDrawArc(compass, vertex, sides) {
  const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1;
  const resting = [vertex, ...cutsOfArcs(compass.arcs, vertex, sides)].some(
    (spot) => near(spot, compass.needle),
  );
  const drawn = compass.arcs.some(
    (arc) =>
      near(arc.centre, compass.needle) &&
      Math.abs(arc.opening - compass.opening) < 0.5,
  );
  return resting && !drawn;
}

/**
 * An angle `from` turned toward `to` by the shortest way, a fraction of it.
 * @param {number} from - Radians.
 * @param {number} to - Radians.
 * @param {number} fraction - 0 is `from`, 1 is `to`.
 * @returns {number}
 */
export function turnBetween(from, to, fraction) {
  const turn = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + turn * fraction;
}

/**
 * The compass on its way from one place to another (animation of «Mover»):
 * the needle goes in a straight line and the pencil turns by the shortest way.
 * @param {Compass} from
 * @param {Compass} to
 * @param {number} fraction - 0 is `from`, 1 is `to`.
 * @returns {{ needle: Point, direction: number }}
 */
export function glideCompass(from, to, fraction) {
  return {
    needle: {
      x: from.needle.x + (to.needle.x - from.needle.x) * fraction,
      y: from.needle.y + (to.needle.y - from.needle.y) * fraction,
    },
    direction: turnBetween(from.direction, to.direction, fraction),
  };
}

/**
 * The compass while it draws an arc (animation of «Trazar arco», second part:
 * the pencil is already on the paper and turns along the arc).
 * @param {Arc} arc - The whole arc, from `autoArc`.
 * @param {number} fraction - 0 is the start of the arc, 1 the end.
 * @returns {{ direction: number, arc: Arc }} Where the pencil is, and the arc
 *   drawn so far.
 */
export function arcGrowth(arc, fraction) {
  const direction = arc.from + (arc.to - arc.from) * fraction;
  return { direction, arc: { ...arc, to: direction } };
}

/**
 * The next point the needle has to go to: the vertex first, then the cut on
 * the first side, then the one on the second.
 * @param {Arc[]} arcs - The arcs drawn so far.
 * @param {Point} vertex
 * @param {[Point, Point]} sides
 * @returns {Point | null} `null` when the needle has been on every one.
 */
export function nextSpot(arcs, vertex, sides) {
  const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1;
  const done = (spot) => arcs.some((arc) => near(arc.centre, spot));
  const spots = [vertex, ...cutsOfArcs(arcs, vertex, sides)];
  return spots.find((spot) => !done(spot)) ?? null;
}
