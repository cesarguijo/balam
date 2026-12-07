/**
 * @file Progress ring component (ADR 0053): a circle with one piece per
 * exercise of a class. The done pieces have color.
 */

import { t } from '../../js/i18n/es.js';

/** Space between two pieces, where the whole circle measures 100. */
const GAP = 5;

/**
 * Draws one piece of the circle.
 * @param {string} className - Class that gives its color.
 * @param {number} start - Where it starts, from 0 (top) to 100.
 * @param {number} length - How long it is, up to 100 (the whole circle).
 * @returns {string} SVG circle.
 */
function arc(className, start, length) {
  // pathLength makes the circle measure 100, whatever its size
  return /* HTML */ `<circle
    class="${className}"
    cx="50"
    cy="50"
    r="45"
    pathLength="100"
    stroke-dasharray="${length} ${100 - length}"
    stroke-dashoffset="${-start}"
  />`;
}

/**
 * Draws the ring of a class.
 * @param {number} done - How many exercises are done, e.g. 1.
 * @param {number} total - How many there are, e.g. 3.
 * @returns {string} SVG of the ring.
 * @example
 * progressRing(1, 3); // three pieces, the first one with color
 */
export function progressRing(done, total) {
  const gap = total > 1 ? GAP : 0; // a single piece is the whole circle
  const size = 100 / total;
  const pieces = Array.from({ length: total }, (_value, index) => {
    const start = index * size + gap / 2;
    const track = arc('progress-ring__track', start, size - gap);
    // The color goes on top of the gray, so it can be filled slowly
    return index < done
      ? track + arc('progress-ring__done', start, size - gap)
      : track;
  }).join('');
  return /* HTML */ `
    <svg
      class="progress-ring"
      viewBox="0 0 100 100"
      role="img"
      aria-label="${done} ${t('practice.of')} ${total} ${t('progress-ring.done')}"
    >
      ${pieces}
    </svg>
  `;
}

/**
 * Draws a ring of a single piece that fills up, as decoration: the number
 * goes next to it.
 * @param {number} percent - From 0 to 100.
 * @returns {string} SVG of the ring.
 */
export function percentRing(percent) {
  const filled = Math.min(percent, 100);
  return /* HTML */ `
    <svg class="progress-ring" viewBox="0 0 100 100" aria-hidden="true">
      ${arc('progress-ring__track', 0, 100)}
      ${filled > 0 ? arc('progress-ring__done', 0, filled) : ''}
    </svg>
  `;
}
