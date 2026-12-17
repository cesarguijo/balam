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
