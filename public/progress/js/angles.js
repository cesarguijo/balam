// Angles (unit 5, ADR 0165). Pure functions: classify an angle, its complement,
// its supplement, its vertical angle, and the known mistakes pupils make.
// Every angle is in degrees.

/**
 * Stops the work when the angle is not a number above 0 and below `limit`:
 * such an angle has no meaning here.
 * @param {number} degrees
 * @param {number} limit
 * @param {boolean} limitAllowed Whether `limit` itself is a valid angle.
 */
function assertAngle(degrees, limit, limitAllowed) {
  const isBelow = limitAllowed ? degrees <= limit : degrees < limit;
  if (typeof degrees !== 'number' || !(degrees > 0 && isBelow)) {
    throw new RangeError(`Angle must be above 0 and below ${limit}: ${degrees}`);
  }
}

/**
 * The kind of an angle.
 * @param {number} degrees
 * @returns {'acute' | 'right' | 'obtuse' | 'straight'}
 * @example
 * classifyAngle(35); // 'acute'
 */
export function classifyAngle(degrees) {
  assertAngle(degrees, 180, true);
  if (degrees === 90) return 'right';
  if (degrees === 180) return 'straight';
  if (degrees > 90) return 'obtuse';
  return 'acute';
}

/**
 * The angle that added to this one makes 90.
 * @param {number} degrees Less than 90.
 * @returns {number}
 * @example
 * complement(35); // 55
 */
export function complement(degrees) {
  assertAngle(degrees, 90, false);
  return 90 - degrees;
}

/**
 * The angle that added to this one makes 180.
 * @param {number} degrees Less than 180.
 * @returns {number}
 * @example
 * supplement(35); // 145
 */
export function supplement(degrees) {
  assertAngle(degrees, 180, false);
  return 180 - degrees;
}

/**
 * The angle opposite at the vertex: two crossing lines make two pairs of
 * equal angles.
 * @param {number} degrees Less than 180.
 * @returns {number}
 * @example
 * verticalAngle(35); // 35
 */
export function verticalAngle(degrees) {
  assertAngle(degrees, 180, false);
  return degrees;
}

/** What the answer to each kind of question is. */
function rightAnswer(task, degrees) {
  if (task === 'complement') return complement(degrees);
  if (task === 'supplement') return supplement(degrees);
  return degrees; // measure and vertical
}

/** The mistake of answering `180 − angle`, by kind of question. */
const MISTAKE_OF_TASK = {
  complement: 'used-180',
  measure: 'wrong-scale',
  vertical: 'added-to-180',
};

/**
 * Which known mistake a wrong answer is, or `null` when it is right or not a
 * known mistake.
 * @param {'measure' | 'complement' | 'supplement' | 'vertical'} task
 * @param {number} degrees The angle in the question.
 * @param {number} answer What the pupil typed.
 * @returns {'used-180' | 'wrong-scale' | 'added-to-180' | null}
 * @example
 * angleMistake('complement', 35, 145); // 'used-180' (180 − 35)
 */
export function angleMistake(task, degrees, answer) {
  if (answer === rightAnswer(task, degrees)) return null;
  if (answer === 180 - degrees) return MISTAKE_OF_TASK[task] ?? null;
  return null;
}

// ---- Protractor (ADR 0165) ----
// Points are screen points { x, y }: y grows downward. Directions are measured
// counterclockwise, as in maths, so the y difference is flipped.

/**
 * The direction from `from` to `to`, in degrees counterclockwise, from 0 up to
 * (not including) 360. A point to the right is 0, above is 90, to the left 180.
 */
function directionOf(from, to) {
  const degrees = (Math.atan2(from.y - to.y, to.x - from.x) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

/**
 * The angle at `vertex` between the rays towards `a` and `b`.
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}} a
 * @param {{x: number, y: number}} b
 * @returns {number} Degrees, from 0 to 180.
 * @example
 * angleBetween({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 0, y: -10 }); // 90
 */
export function angleBetween(vertex, a, b) {
  const apart = Math.abs(directionOf(vertex, a) - directionOf(vertex, b));
  return apart > 180 ? 360 - apart : apart;
}

/**
 * How far to turn the protractor (counterclockwise) so its baseline lies on
 * the side the pupil tapped. The protractor's half circle must cover the other
 * side: if the other side is above the tapped one, the outer 0 goes on the
 * tapped side (turn = its direction); if it is below, the protractor is
 * turned over (180° more) and the inner 0 goes on the tapped side.
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}} side The side the pupil tapped.
 * @param {{x: number, y: number}} other The other side of the angle.
 * @returns {number} Degrees, from 0 up to (not including) 360.
 * @example
 * protractorTurn({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 5, y: -5 }); // 0
 */
export function protractorTurn(vertex, side, other) {
  const sideDirection = directionOf(vertex, side);
  const otherIsAbove = (directionOf(vertex, other) - sideDirection + 360) % 360 < 180;
  return otherIsAbove ? sideDirection : (sideDirection + 180) % 360;
}

/**
 * The mark of the protractor under the pupil's finger, jumping `step` degrees
 * at a time (so the answer is exact and needs no tolerance). The marks run
 * from 0 on the baseline (direction `turn`) up to 180, counterclockwise.
 * A finger below the baseline goes to the nearer end: 0 or 180.
 * @param {{x: number, y: number}} vertex
 * @param {number} turn Direction of the 0, from `protractorTurn`.
 * @param {{x: number, y: number}} finger
 * @param {number} [step] Degrees between marks.
 * @returns {number} From 0 to 180.
 * @example
 * markUnderFinger({ x: 0, y: 0 }, 0, { x: 50, y: -90 }); // 60 (finger at 60.9°)
 */
export function markUnderFinger(vertex, turn, finger, step = 5) {
  const fromZero = (directionOf(vertex, finger) - turn + 360) % 360;
  if (fromZero > 180) return fromZero > 270 ? 0 : 180;
  return Math.min(180, Math.round(fromZero / step) * step);
}

/**
 * The scale the pupil must read: the one whose 0 lies on the tapped side.
 * `outer` when the protractor is not turned over, `inner` when it is (the
 * pupil who reads the other row gets 180 − angle: the `wrong-scale` mistake).
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}} side The side the pupil tapped.
 * @param {{x: number, y: number}} other The other side of the angle.
 * @returns {'outer' | 'inner'}
 * @example
 * scaleToRead({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 5, y: 5 }); // 'inner'
 */
export function scaleToRead(vertex, side, other) {
  const turnedOver = protractorTurn(vertex, side, other) !== directionOf(vertex, side);
  return turnedOver ? 'inner' : 'outer';
}

// ---- The two taps and the point to drag (ADR 0165) ----

/**
 * Distance from a point to the segment between `from` and `to`.
 * @param {{x: number, y: number}} point
 * @param {{x: number, y: number}} from
 * @param {{x: number, y: number}} to
 * @returns {number}
 */
function distanceToSegment(point, from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  // How far along the segment the point's shadow falls: 0 at `from`, 1 at `to`
  const along = ((point.x - from.x) * dx + (point.y - from.y) * dy) / (dx * dx + dy * dy);
  const clamped = Math.min(1, Math.max(0, along));
  return Math.hypot(point.x - (from.x + clamped * dx), point.y - (from.y + clamped * dy));
}

/**
 * What a tap touches: the vertex, one of the two sides (0 or 1) or nothing.
 * The vertex wins, since both sides start there.
 * @param {{x: number, y: number}} finger
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}[]} sides The far end of each side.
 * @param {number} reach How close counts as touching, in px.
 * @returns {'vertex' | 0 | 1 | null}
 * @example
 * touchedPart({ x: 5, y: 3 }, { x: 0, y: 0 }, [{ x: 100, y: 0 }, { x: 0, y: -100 }], 20); // 'vertex'
 */
export function touchedPart(finger, vertex, sides, reach) {
  if (Math.hypot(finger.x - vertex.x, finger.y - vertex.y) <= reach) return 'vertex';
  const near = sides.findIndex((end) => distanceToSegment(finger, vertex, end) <= reach);
  return near === -1 ? null : near;
}

/**
 * The two taps that place the protractor. The vertex comes first: a tap on a
 * side before it, or anything that is not the next thing, changes nothing.
 * @param {{ step: 'vertex' | 'side' | 'placed', side: 0 | 1 | null }} placement
 * @param {'vertex' | 0 | 1 | null} touched From `touchedPart`.
 * @returns {{ step: 'vertex' | 'side' | 'placed', side: 0 | 1 | null }}
 * @example
 * placementAfterTap({ step: 'vertex', side: null }, 'vertex'); // { step: 'side', side: null }
 */
export function placementAfterTap(placement, touched) {
  if (placement.step === 'vertex' && touched === 'vertex') {
    return { step: 'side', side: null };
  }
  if (placement.step === 'side' && (touched === 0 || touched === 1)) {
    return { step: 'placed', side: touched };
  }
  return placement;
}

/**
 * Where the 0 of the scale to read is, in words the pupil sees on the screen:
 * the side the pupil tapped points that way.
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}} side The side the pupil tapped.
 * @returns {'right' | 'left' | 'up' | 'down'}
 * @example
 * zeroDirection({ x: 0, y: 0 }, { x: 100, y: -20 }); // 'right'
 */
export function zeroDirection(vertex, side) {
  const dx = side.x - vertex.x;
  const dy = side.y - vertex.y;
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left';
  return dy < 0 ? 'up' : 'down';
}

/**
 * The number the pupil reads at a mark (from `markUnderFinger`): the outer
 * band counts from the mark, the inner band from the other end.
 * @param {number} mark From 0 to 180.
 * @param {'outer' | 'inner'} zeroOn The scale to read (from `scaleToRead`).
 * @returns {number}
 * @example
 * readingAtMark(65, 'inner'); // 115
 */
export function readingAtMark(mark, zeroOn) {
  return zeroOn === 'outer' ? mark : 180 - mark;
}

/**
 * The point `distance` from the vertex that lies on a mark of the protractor
 * (the opposite of `markUnderFinger`).
 * @param {{x: number, y: number}} vertex
 * @param {number} turn Direction of the 0, from `protractorTurn`.
 * @param {number} mark From 0 to 180.
 * @param {number} distance
 * @returns {{x: number, y: number}}
 * @example
 * pointAtMark({ x: 0, y: 0 }, 0, 90, 50); // { x: 0, y: -50 } (up, as 90 is)
 */
export function pointAtMark(vertex, turn, mark, distance) {
  const radians = ((turn + mark) * Math.PI) / 180;
  return {
    x: vertex.x + distance * Math.cos(radians),
    y: vertex.y - distance * Math.sin(radians),
  };
}

/**
 * Whether the whole protractor (half circle and the strip under its baseline)
 * lies inside the board. Its extremes are the corners of the strip, the
 * vertex and the points of the arc that face right, up, left or down.
 * @param {{x: number, y: number}} vertex
 * @param {number} turn Degrees, from `protractorTurn`.
 * @param {number} radius
 * @param {number} strip Height of the strip under the baseline.
 * @param {{width: number, height: number}} size The board.
 * @returns {boolean}
 * @example
 * protractorFits({ x: 136, y: 250 }, 0, 128, 12, { width: 272, height: 272 }); // true
 */
export function protractorFits(vertex, turn, radius, strip, size) {
  const radians = (turn * Math.PI) / 180;
  // The protractor is drawn flat and turned: this is that turn
  const turned = (flatX, flatY) => ({
    x: vertex.x + flatX * Math.cos(radians) + flatY * Math.sin(radians),
    y: vertex.y - flatX * Math.sin(radians) + flatY * Math.cos(radians),
  });
  const extremes = [
    vertex,
    turned(-radius, 0),
    turned(radius, 0),
    turned(-radius, strip),
    turned(radius, strip),
  ];
  for (const facing of [0, 90, 180, 270]) {
    const fromZero = (facing - turn + 360) % 360;
    if (fromZero <= 180) extremes.push(pointAtMark(vertex, turn, fromZero, radius));
  }
  return extremes.every(
    ({ x, y }) => x >= 0 && x <= size.width && y >= 0 && y <= size.height,
  );
}

/**
 * Whether the protractor fits whichever side the pupil taps: each one gives a
 * different turn. For the screen or template that picks the positions.
 * @param {{x: number, y: number}} vertex
 * @param {{x: number, y: number}} first One side of the angle.
 * @param {{x: number, y: number}} second The other side.
 * @param {number} radius
 * @param {number} strip
 * @param {{width: number, height: number}} size
 * @returns {boolean}
 */
export function angleFits(vertex, first, second, radius, strip, size) {
  return (
    protractorFits(vertex, protractorTurn(vertex, first, second), radius, strip, size) &&
    protractorFits(vertex, protractorTurn(vertex, second, first), radius, strip, size)
  );
}
