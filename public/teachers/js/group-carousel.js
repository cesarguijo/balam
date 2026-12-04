/**
 * @file The group carousel of the teacher's list: one panel per group, side
 * by side, scrolled sideways by the browser with CSS scroll snap. This only
 * tells which panel is in view, to mark its tab. Pure, tested in Node.
 */

/**
 * Gives the panel in view: the one closest to the carousel's scroll.
 * @param {number} scrollLeft - How far the carousel is scrolled, in pixels.
 * @param {number} width - The width of one panel (the carousel's width).
 * @param {number} count - How many panels there are.
 * @returns {number} The panel's position, from 0.
 */
export function panelIndex(scrollLeft, width, count) {
  if (width <= 0 || count === 0) return 0;
  return Math.min(count - 1, Math.max(0, Math.round(scrollLeft / width)));
}
