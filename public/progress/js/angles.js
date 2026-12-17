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
