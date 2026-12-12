/**
 * @file Moving terms across the equals sign by tapping (ADR 0132). The child
 * taps a term and chooses the sign it arrives with; the app never changes the
 * sign by itself. Pure functions: the screen only draws what they return.
 */

/**
 * @typedef {'left' | 'right'} Side
 * @typedef {'+' | '−'} Sign
 * @typedef {object} Term
 * @property {'a' | 'b' | 'c' | 'd'} id - Where it starts: a and b are on the left, c and d on the right.
 * @property {number} size - Without sign, e.g. 4 for −4x.
 * @property {boolean} isX - True if it has x (a and c).
 * @property {Sign} given - Its sign in the equation as given.
 * @property {Sign} sign - Its sign now.
 * @property {Side} home - Its side in the equation as given.
 * @property {Side} side - Its side now.
 * @property {boolean} moved - True if it crossed the equals sign.
 */

/**
 * The four numbers of `ax + b = cx + d`, with their signs.
 * @typedef {{ a: number, b: number, c: number, d: number }} TransposeNumbers
 */

const NBSP = ' ';

/** @param {number} n @returns {Sign} */
const signOf = (n) => (n < 0 ? '−' : '+');

/** @param {Sign} sign @returns {Sign} */
const opposite = (sign) => (sign === '+' ? '−' : '+');

/**
 * The equation as given, with nothing moved.
 * @param {TransposeNumbers} numbers - E.g. 5, −4, 3 and 6 for 5x − 4 = 3x + 6.
 * @returns {Term[]} The four terms, in order a, b, c, d.
 */
export function startTranspose({ a, b, c, d }) {
  /** @type {[Term['id'], number, boolean, Side][]} */
  const given = [
    ['a', a, true, 'left'],
    ['b', b, false, 'left'],
    ['c', c, true, 'right'],
    ['d', d, false, 'right'],
  ];
  return given.map(([id, n, isX, side]) => ({
    id,
    size: Math.abs(n),
    isX,
    given: signOf(n),
    sign: signOf(n),
    home: side,
    side,
    moved: false,
  }));
}

/**
 * Moves a term to the other side with the sign the child chose. A term that
 * already moved goes back home with its own sign: that is how a mistake is
 * corrected.
 * @param {Term[]} terms - The equation now.
 * @param {Term['id']} id - The term tapped.
 * @param {Sign} sign - The sign it arrives with.
 * @returns {Term[]} The equation after the move; the one it receives does not change.
 */
export function moveTerm(terms, id, sign) {
  return terms.map((term) => {
    if (term.id !== id) return term;
    if (term.moved) {
      return { ...term, side: term.home, sign: term.given, moved: false };
    }
    return {
      ...term,
      side: term.home === 'left' ? 'right' : 'left',
      sign,
      moved: true,
    };
  });
}

/**
 * The terms of one side, in the order they are written: first the ones that
 * stayed, then the ones that arrived.
 * @param {Term[]} terms - The equation now.
 * @param {Side} side - Which side.
 * @returns {Term[]} Its terms.
 */
export function termsOf(terms, side) {
  const here = terms.filter((term) => term.side === side);
  return [...here.filter((t) => !t.moved), ...here.filter((t) => t.moved)];
}

/**
 * A term without its sign: "4", "3x" or "x".
 * @param {Term} term - The term.
 * @returns {string} E.g. "3x".
 */
export function bodyOf({ size, isX }) {
  if (!isX) return String(size);
  return size === 1 ? 'x' : `${size}x`;
}

/**
 * How a term is written on its button. The first term of a side has no sign
 * if it is positive: "5x", "−4"; the others always have it: "+6", "−3x".
 * @param {Term} term - The term.
 * @param {boolean} isFirst - True if it is the first of its side.
 * @returns {string} E.g. "−3x".
 */
export function termText(term, isFirst) {
  const body = bodyOf(term);
  if (isFirst) return term.sign === '−' ? `−${body}` : body;
  return `${term.sign}${body}`;
}

/**
 * One side of the equation written as in the notebook, with hard spaces so it
 * never breaks across lines: "5x − 3x".
 * @param {Term[]} terms - The equation now.
 * @param {Side} side - Which side.
 * @returns {string} The side, or "0" if no term is left.
 */
export function writeSide(terms, side) {
  const here = termsOf(terms, side);
  if (here.length === 0) return '0';
  return here
    .map((term, i) =>
      i === 0 ? termText(term, true) : `${term.sign}${NBSP}${bodyOf(term)}`,
    )
    .join(NBSP);
}

/**
 * The whole equation: "5x − 3x = 6 + 4". It is the answer of the question.
 * @param {Term[]} terms - The equation now.
 * @returns {string} The equation.
 */
export function writeEquation(terms) {
  return `${writeSide(terms, 'left')}${NBSP}=${NBSP}${writeSide(terms, 'right')}`;
}

/**
 * The two moves of the class rule (x to the left, numbers to the right): the
 * term with x on the right and the loose number on the left, each with the
 * opposite sign.
 * @param {TransposeNumbers} numbers - The equation.
 * @returns {{ id: Term['id'], sign: Sign }[]} The moves.
 */
export function correctMoves({ b, c }) {
  return [
    { id: 'c', sign: opposite(signOf(c)) },
    { id: 'b', sign: opposite(signOf(b)) },
  ];
}

/**
 * The equation after some moves, each one with the sign chosen.
 * @param {TransposeNumbers} numbers - The equation.
 * @param {{ id: Term['id'], sign: Sign }[]} moves - What the child does.
 * @returns {string} The equation written.
 */
export function writeMoves(numbers, moves) {
  const done = moves.reduce(
    (terms, { id, sign }) => moveTerm(terms, id, sign),
    startTranspose(numbers),
  );
  return writeEquation(done);
}

/**
 * The right answer: `5x − 4 = 3x + 6` becomes `5x − 3x = 6 + 4`.
 * @param {TransposeNumbers} numbers - The equation.
 * @returns {string} The equation written.
 */
export function transposedEquation(numbers) {
  return writeMoves(numbers, correctMoves(numbers));
}

/**
 * Which mistake an answer is, to tell the child why.
 * - `right`: the answer is the right one.
 * - `only-x`: the term with x moved, the loose number did not.
 * - `only-number`: the loose number moved, the term with x did not.
 * - `sign-x`: both moved, but the term with x kept its sign.
 * - `sign-number`: both moved, but the loose number kept its sign.
 * - `signs`: both moved and neither changed its sign.
 * - `other`: anything else (a term of the wrong side, or a half-done move).
 * @param {TransposeNumbers} numbers - The equation.
 * @param {string} chosen - The equation the child left.
 * @returns {'right' | 'only-x' | 'only-number' | 'sign-x' | 'sign-number' | 'signs' | 'other'}
 */
export function transposeMistake(numbers, chosen) {
  const [x, loose] = correctMoves(numbers);
  const kept = (move) => ({ ...move, sign: opposite(move.sign) });
  const cases = /** @type {const} */ ([
    ['right', [x, loose]],
    ['only-x', [x]],
    ['only-number', [loose]],
    ['sign-x', [kept(x), loose]],
    ['sign-number', [x, kept(loose)]],
    ['signs', [kept(x), kept(loose)]],
  ]);
  const found = cases.find(
    ([, moves]) => writeMoves(numbers, [...moves]) === chosen,
  );
  return found ? found[0] : 'other';
}
