/**
 * @file Compare bar component (ADR 0147): the drawing of a comparison problem.
 * Two rows that start at the same edge: the short one is a bar, the long one
 * is the same bar plus an extra piece. A brace under both says what they make
 * together. Style-only: HTML and CSS, no drawing code.
 *
 * It is a new component, not a flag of `chase-bar`: that one has boxes per
 * time unit; this one has two bars and one piece that sticks out.
 */

import { t } from '../../js/i18n/es.js';

/**
 * @typedef {object} CompareBar
 * @property {[string, string]} names - The short one, then the long one,
 *   without article: "cinta amarilla".
 * @property {[string, string]} [colors] - The color of each row, as the name
 *   says: 'yellow', 'green', 'blue', 'red', 'white' or 'black'. Without it,
 *   both are the neutral blue.
 * @property {number} x - The short amount.
 * @property {number} d - The difference: what the extra piece is.
 * @property {number | '?'} [total] - What both make together; "?" when it is
 *   the question (stage 1); without it, no brace.
 * @property {string} unit - "cm" or "lempiras".
 * @property {'none' | 'short' | 'long' | 'both' | 'together'} focus - Which
 *   row has the outline (ADR 0130): the one the question talks about. Only
 *   one outline at a time: 'together' is the row of both ribbons side by side.
 * @property {boolean} toScale - Stage 1 and 2: the widths come from
 *   `widths`, so the long one sticks out by the difference. Without it, one
 *   width for both and a piece of fixed width, labelled with x and d (the
 *   drawing does not give the answer away).
 * @property {string} [label] - What is written in the short bar, and in the
 *   short part of the long one: the trial number (stage 1) or "x". It wins
 *   over `letters`.
 * @property {boolean} [letters] - Show the x on the short bar. Default: only
 *   when it is not to scale. In the small problem the drawing is always to
 *   scale, and the letters come from the unknown on.
 * @property {boolean} cut - Stage 2: the extra piece is cut off and two
 *   equal bars are left.
 * @property {{ long: number, short: number, extra: number }} [widths] - The
 *   width of each part, as a percentage of the long bar (to scale only).
 */

// Not to scale: the short bar is 3 parts, the piece 2 more. Side by side, the
// piece is a quarter of the row: at 320 px it is wide enough for "+14"
// (ADR 0147)
const NOT_TO_SCALE = { short: 60, extra: 40 };

/**
 * The drawing in a card.
 * @param {CompareBar} bar - What to draw.
 * @returns {string} HTML.
 * @example
 * compareBar({ names: ['cinta amarilla', 'cinta verde'], x: 45, d: 10,
 *   total: 100, unit: 'cm', focus: 'long', toScale: false, cut: false });
 */
export function compareBar(bar) {
  return /* HTML */ `
    <div class="compare-bar__stage">${compareDrawing(bar)}</div>
  `;
}

/**
 * Only the drawing, with no card: for the notebook example. Made of spans, so
 * it can go inside a paragraph.
 * @param {CompareBar} bar - What to draw.
 * @returns {string} HTML.
 */
export function compareDrawing(bar) {
  const { names, d, total, unit, focus, toScale, cut } = bar;
  const widths = toScale && bar.widths ? bar.widths : NOT_TO_SCALE;
  // The letters are only in the stages that are not to scale: to scale, the
  // short bar would show the answer
  const shortLabel = bar.label ?? ((bar.letters ?? !toScale) ? 'x' : '');
  const row = (name, content, isFocus, color) => /* HTML */ `
    <span
      class="compare-bar__row${isFocus ? ' compare-bar__row--focus' : ''}${color ? ` compare-bar__row--${color}` : ''}"
    >
      <span class="compare-bar__name">${name}</span>
      <span class="compare-bar__track">${content}</span>
    </span>
  `;
  // One scale for the three rows, so a ribbon is as wide in each one: the
  // short one is `short` parts, the long one 100 parts, and the row holds both
  const parts = widths.short + 100;
  const shortShare = (widths.short * 100) / parts;
  const extraShare = (widths.extra * 100) / parts;
  const shortBar = `<span class="compare-bar__bar" style="--width: ${shortShare}">${shortLabel}</span>`;
  const extra = `<span class="compare-bar__extra${cut ? ' compare-bar__extra--cut' : ''}" style="--width: ${extraShare}">+${d}</span>`;
  // Both ribbons one after the other: this is "juntas". Each one is a share of
  // the row, and its pieces share the ribbon
  const ribbon = (share, color, content) =>
    `<span class="compare-bar__ribbon${color ? ` compare-bar__row--${color}` : ''}" style="--width: ${share}">${content}</span>`;
  const joined = (color, content, share) => ribbon(share, color, content);
  const together =
    total === undefined
      ? ''
      : `<span class="compare-bar__row${focus === 'together' ? ' compare-bar__row--focus' : ''}"><span class="compare-bar__track">${joined(
          bar.colors?.[0],
          `<span class="compare-bar__bar" style="--width: 100">${shortLabel}</span>`,
          shortShare,
        )}${joined(
          bar.colors?.[1],
          `<span class="compare-bar__bar" style="--width: ${widths.short}">${shortLabel}</span><span class="compare-bar__extra${cut ? ' compare-bar__extra--cut' : ''}" style="--width: ${widths.extra}">+${d}</span>`,
          100 - shortShare,
        )}</span></span>`;
  const brace =
    total === undefined
      ? ''
      : `<span class="compare-bar__brace">${t(
          unit === 'cm'
            ? 'compare-bar.together-length'
            : 'compare-bar.together-money',
        ).replace(
          '{total}',
          total === '?' ? '?' : `${total}\u00a0${unit}`,
        )}</span>`;
  return /* HTML */ `
    <span class="compare-bar" aria-hidden="true">
      <span class="compare-bar__rows">
        ${row(
          names[0],
          shortBar,
          focus === 'both' || focus === 'short',
          bar.colors?.[0],
        )}
        ${row(
          names[1],
          shortBar + extra,
          focus === 'both' || focus === 'long',
          bar.colors?.[1],
        )}
        ${together}
      </span>
      ${brace}
    </span>
  `;
}
