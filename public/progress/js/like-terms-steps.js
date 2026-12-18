// Like terms solved in two steps: group them in parentheses, then write the
// result (8th grade, class g8-c003, ADR 0175).

import { combineLikeTerms } from './polynomial-sums.js';

/** @typedef {import('./polynomial-sums.js').Term} Term */

/** The term of a tile: 't2' is the third one. */
const termOf = (tile, terms) => terms[Number(tile.slice(1))];

/**
 * For each tile placed, 'wrong' if its parenthesis mixes letters.
 * @param {string[]} tiles - Placed in order: two for each parenthesis.
 * @param {Term[]} terms - The four terms of the polynomial.
 * @returns {('wrong' | null)[]}
 */
export function groupMarks(tiles, terms) {
  return tiles.map((tile, index) => {
    const partner = tiles[index % 2 ? index - 1 : index + 1];
    if (!partner) return null;
    return termOf(tile, terms)[1] === termOf(partner, terms)[1]
      ? null
      : 'wrong';
  });
}

/**
 * Step 1: whether each parenthesis holds two like terms.
 * @param {string[]} tiles
 * @param {Term[]} terms
 * @returns {'right' | 'incomplete' | 'mixed'}
 */
export function checkGroups(tiles, terms) {
  if (tiles.length < terms.length) return 'incomplete';
  return groupMarks(tiles, terms).includes('wrong') ? 'mixed' : 'right';
}

/**
 * @param {string} text - A well formed polynomial, as typed.
 * @returns {Term[]} Its terms, in the order written.
 */
const readTerms = (text) =>
  text.split(/(?=[+−])/).map((part) => {
    const [, sign, digits, letters] = part.match(/^([+−]?)(\d*)([a-z]*)$/);
    const size = digits === '' ? 1 : Number(digits);
    return [sign === '−' ? -size : size, letters];
  });

/**
 * A subtraction written without its parentheses: every term once, each with
 * its sign, in any order.
 * @param {(string | number)[]} keys - Digits, letters and signs.
 * @param {Term[]} terms - With the signs already changed.
 * @returns {'right' | 'form' | 'sign' | 'incomplete' | 'number'}
 */
export function checkRemoved(keys, terms) {
  const text = keys.join('').replace(/^\+/, '');
  if (!/^−?(\d*[a-z]|\d+)([+−](\d*[a-z]|\d+))*$/.test(text)) return 'form';
  const written = readTerms(text);
  if (written.length !== terms.length) return 'incomplete';
  const sorted = (list, size) =>
    list
      .map(([n, l]) => `${size(n)}${l}`)
      .sort()
      .join();
  if (sorted(written, Number) === sorted(terms, Number)) return 'right';
  return sorted(written, Math.abs) === sorted(terms, Math.abs)
    ? 'sign'
    : 'number';
}

/**
 * Step 2: the result typed key by key.
 * @param {(string | number)[]} keys - Digits, letters and signs.
 * @param {Term[]} terms
 * @returns {'right' | 'form' | 'unfinished' | 'letter' | 'number' | 'sign'}
 */
export function checkWritten(keys, terms) {
  const text = keys.join('');
  if (!/^−?\d*[a-z]*([+−]\d*[a-z]*)*$/.test(text) || /[+−]$/.test(text)) {
    return 'form';
  }
  const written = readTerms(text);
  const right = new Map(combineLikeTerms(terms).map(([n, l]) => [l, n]));
  if (written.some(([, letters]) => !right.has(letters))) return 'letter';
  if (new Set(written.map(([, l]) => l)).size < written.length) {
    return 'unfinished';
  }
  if (written.length < right.size) return 'letter';
  if (written.every(([n, l]) => right.get(l) === n)) return 'right';
  return written.every(([n, l]) => Math.abs(right.get(l)) === Math.abs(n))
    ? 'sign'
    : 'number';
}

/**
 * The terms of one letter, typed as one. A «+» in front is fine.
 * @param {(string | number)[]} keys - The keys typed.
 * @param {Term[]} terms - The ones to reduce; all with the same letter.
 * @returns {string} 'right', or the mistake as in `checkWritten`.
 */
export function checkOneLetter(keys, terms) {
  return checkWritten(keys[0] === '+' ? keys.slice(1) : keys, terms);
}

/**
 * The two parentheses of step 1: a box for each term, and the next one to fill
 * stands out.
 * @param {string[]} written - The terms placed, as HTML.
 * @param {('wrong' | null)[]} [marks] - From `groupMarks`.
 * @returns {string} HTML that never breaks in two lines.
 */
export function writeGroups(written, marks = []) {
  const box = (index) => {
    // A tile shows its «+»; first in a parenthesis it is not written
    const term = written[index];
    const text = index % 2 ? term : term?.replace(/^\+/, '');
    const classes = [
      'guided-steps__place',
      index === written.length ? 'guided-steps__place--next' : '',
      marks[index] ? 'guided-steps__term--wrong' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `<span class="${classes}">${text ?? ''}</span>`;
  };
  const group = (index) =>
    `<span>(</span>${box(index)}${box(index + 1)}<span>)</span>`;
  return `<span class="guided-steps__groups">${group(0)}<span>+</span>${group(2)}</span>`;
}

/**
 * The two parentheses once solved, spaced as in the notebook.
 * @param {string[]} written - The four terms placed, as HTML with their sign.
 * @returns {string} HTML that never breaks in two lines.
 */
export function writeSolvedGroups(written) {
  const [first, third] = [written[0], written[2]].map((term) =>
    term.replace(/^\+/, ''),
  );
  const next = (term) =>
    term.startsWith('−')
      ? `−\u00a0${term.slice(1)}`
      : `+\u00a0${term.replace(/^\+/, '')}`;
  const [second, fourth] = [written[1], written[3]].map(next);
  return `<span class="guided-steps__math">(${first}\u00a0${second})\u00a0+\u00a0(${third}\u00a0${fourth})</span>`;
}

/**
 * What has been typed, as it reads in the notebook.
 * @param {(string | number)[]} keys
 * @returns {string} HTML, with the letters in `<i>`.
 */
export function writeTyped(keys) {
  return keys
    .join('')
    .replace(/[a-z]+/g, '<i>$&</i>')
    .replace(/(?!^)[+−]/g, '\u00a0$&\u00a0');
}

/* Removing the parentheses of a sum (class g8-c003, exercise 1.5). The first
   two terms are given; each tile is a term of the second parenthesis with a
   sign: 'p2' is the third term with «+», 'm2' with «−». */

/** Whether the tile has the sign its term has in the polynomial. */
const hasItsSign = (tile, terms) =>
  tile.startsWith('m') === terms[Number(tile.slice(1))][0] < 0;

/**
 * For each tile placed, 'wrong' if its sign changed.
 * @param {string[]} tiles
 * @param {Term[]} terms - The four terms of the sum.
 * @returns {('wrong' | null)[]}
 */
export function openMarks(tiles, terms) {
  return tiles.map((tile) => (hasItsSign(tile, terms) ? null : 'wrong'));
}

/**
 * Whether the second parenthesis was written with its two terms and signs.
 * @param {string[]} tiles
 * @param {Term[]} terms
 * @returns {'right' | 'incomplete' | 'repeated' | 'sign'}
 */
export function checkOpened(tiles, terms) {
  if (tiles.length < 2) return 'incomplete';
  if (tiles[0].slice(1) === tiles[1].slice(1)) return 'repeated';
  return openMarks(tiles, terms).includes('wrong') ? 'sign' : 'right';
}

/** A tile after another term: its sign apart. */
const apart = (term) => `\u00a0${term[0]}\u00a0${term.slice(1)}`;

/**
 * The line without parentheses: what is given and a box for each term left.
 * @param {string} given - The first parenthesis, without it.
 * @param {string[]} written - The tiles placed, as HTML with their sign.
 * @param {('wrong' | null)[]} [marks] - From `openMarks`.
 * @returns {string} HTML that never breaks in two lines.
 */
export function writeOpened(given, written, marks = []) {
  const box = (index) => {
    const classes = [
      'guided-steps__place',
      index === written.length ? 'guided-steps__place--next' : '',
      marks[index] ? 'guided-steps__term--wrong' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `<span class="${classes}">${written[index] ?? ''}</span>`;
  };
  return `<span class="guided-steps__groups"><span>${given}</span>${box(0)}${box(1)}</span>`;
}

/**
 * The same line once solved.
 * @param {string} given
 * @param {string[]} written
 * @returns {string}
 */
export function writeSolvedOpened(given, written) {
  return `<span class="guided-steps__math">${given}${written.map(apart).join('')}</span>`;
}
