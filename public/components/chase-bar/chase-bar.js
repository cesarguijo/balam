/**
 * @file Chase bar component (ADR 0146): the drawing of a catch-up problem.
 * Two rows that start at the same edge, one for each traveller. Each box is
 * one time unit and shows what is travelled in it. The first one has a head
 * start of `h` boxes; when the second one catches up, both rows end at the
 * same point. Style-only: HTML and CSS, no drawing code.
 *
 * It is a new component, not a flag of `sharing-bar`: that one has equal
 * boxes and dots; in this one the width of a box is the speed.
 */

import { t } from '../../js/i18n/es.js';

/**
 * @typedef {object} ChaseBar
 * @property {[string, string]} names - The one who leaves first, then the
 *   one who leaves later.
 * @property {number} v1 - Speed of the first one: what one box of its row is.
 * @property {number} v2 - Speed of the second one, faster.
 * @property {number} h - Time units of head start.
 * @property {number} x - Time units of the second one until it catches up.
 * @property {number} d - What the second one takes from the gap each time unit.
 * @property {string} unit - Distance unit, e.g. "km".
 * @property {string} speedUnit - Speed unit, e.g. "km/h": written beside each
 *   name, so the number in a box has its unit.
 * @property {string} times - The time unit in plural, e.g. "horas".
 * @property {string} headTime - The head start with its unit, e.g. "2 horas".
 * @property {'none' | 'head' | 'gap' | 'both' | 'x' | 'first' | 'second'} focus
 *   - Which part has the outline (ADR 0130): the head start, the first hour
 *   both travel, both rows, the x of the second one, or one row.
 * @property {boolean} toScale - Stages 1 and 2: every box drawn, as wide as
 *   its speed, so both rows end at the same edge. Without it, "…" in each
 *   group and a brace "x horas" (stage 3 on): drawing every box would give
 *   the answer.
 * @property {{ time: number, gap: number }[]} [gap] - Stage 2: the table of
 *   the gap, under the drawing.
 */

/**
 * The drawing in a card, with the button that plays it.
 * @param {ChaseBar} bar - What to draw.
 * @returns {string} HTML.
 * @example
 * chaseBar({ names: ['Ana', 'Luis'], v1: 30, v2: 50, h: 2, x: 3, d: 20,
 *   unit: 'km', times: 'horas', headTime: '2 horas', focus: 'head',
 *   toScale: true });
 */
export function chaseBar(bar) {
  return /* HTML */ `
    <div class="chase-bar__stage">
      ${chaseDrawing(bar)} ${bar.gap ? gapTable(bar) : ''}
      <button class="button button--tertiary chase-bar__play" type="button">
        <span class="button__body">${t('chase-bar.play')}</span>
      </button>
    </div>
  `;
}

/**
 * Only the drawing, with no card and no button: for the notebook example.
 * Made of spans, so it can go inside a paragraph.
 * @param {ChaseBar} bar - What to draw.
 * @returns {string} HTML.
 */
export function chaseDrawing(bar) {
  const { names, v1, v2, h, x, times, headTime, speedUnit, focus, toScale } =
    bar;
  // From stage 3 the rest of each row has the brace "x horas"
  const xLabel = toScale ? '' : t('chase-bar.during').replace('{times}', times);
  const head = group({
    speed: v1,
    count: h,
    known: true,
    toScale,
    focus: focus === 'head',
    label: t('chase-bar.before').replace('{time}', headTime),
  });
  const rest = (speed, focusBrace) =>
    group({
      speed,
      count: x,
      known: toScale,
      toScale,
      focusFirst: focus === 'gap',
      focusBrace,
      label: xLabel,
    });
  // The name and, at its right, the speed with its unit. The hours of each
  // one are not written: from stage 3 they would give the answer
  const row = (name, speed, groups, isFocus) => /* HTML */ `
    <span class="chase-bar__row${isFocus ? ' chase-bar__row--focus' : ''}">
      <span class="chase-bar__head">
        <span class="chase-bar__name">${name}</span>
        <span class="chase-bar__speed">${speed}\u00a0${speedUnit}</span>
      </span>
      <span class="chase-bar__track">${groups}</span>
    </span>
  `;
  const both = focus === 'both';
  // The rail on each side is the place both start and the point where they
  // meet. Its words are only in the stages to scale: after them the rail is
  // enough
  const ends = toScale
    ? `<span class="chase-bar__ends"><span>${t('chase-bar.start')}</span><span>${t('chase-bar.meet')}</span></span>`
    : '';
  return /* HTML */ `
    <span class="chase-bar" aria-hidden="true">
      <span class="chase-bar__rail">
        ${row(names[0], v1, head + rest(v1, false), both || focus === 'first')}
        ${row(names[1], v2, rest(v2, focus === 'x'), both || focus === 'second')}
      </span>
      ${ends}
    </span>
  `;
}

/**
 * One group of boxes of a row, with its brace under it.
 * - To scale: every box, each one as wide as `speed` (`flex-grow`), so the
 *   group is as wide as what is travelled in it.
 * - Not to scale: the group fills its share of the row. Up to 3 known boxes
 *   are all drawn; more, or an unknown number, are two boxes, "…" and one.
 * @param {object} options - The group.
 * @param {number} options.speed - What one box is.
 * @param {number} options.count - How many boxes.
 * @param {boolean} options.known - The number of boxes can be shown.
 * @param {boolean} options.toScale - Widths are the speeds.
 * @param {boolean} [options.focus] - The whole group has the outline.
 * @param {boolean} [options.focusFirst] - Only its first box has the outline.
 * @param {boolean} [options.focusBrace] - Only its brace has the outline.
 * @param {string} options.label - Text of the brace; empty, no brace.
 * @returns {string} HTML.
 */
function group({
  speed,
  count,
  known,
  toScale,
  focus,
  focusFirst,
  focusBrace,
  label,
}) {
  const box = (i) =>
    `<span class="chase-bar__box${focusFirst && i === 0 ? ' chase-bar__box--focus' : ''}" style="--grow: ${toScale ? speed : 1}">${speed}</span>`;
  const every = toScale || (known && count <= 3);
  const boxes = every
    ? Array.from({ length: count }, (_, i) => box(i)).join('')
    : `${box(0)}${box(1)}<span class="chase-bar__dots">…</span>${box(2)}`;
  const brace = label
    ? `<span class="chase-bar__brace${focusBrace ? ' chase-bar__brace--focus' : ''}">${label}</span>`
    : '';
  return /* HTML */ `<span
    class="chase-bar__group${focus ? ' chase-bar__group--focus' : ''}"
    style="--grow: ${toScale ? speed * count : 1}"
    ><span class="chase-bar__boxes">${boxes}</span>${brace}</span
  >`;
}

/**
 * The table of the gap (stage 2): the time of the second one, and the head
 * start of the first one, `d` less each time unit, until 0.
 * @param {ChaseBar} bar - What to draw; it has `gap`.
 * @returns {string} HTML.
 */
function gapTable({ names, unit, times, d, gap = [] }) {
  // Between rows, "−20": text, not a new colour (ADR 0146)
  const rows = gap
    .map(
      ({ time, gap: left }, i) =>
        `<tr><td>${time}</td><td>${left}${i === 0 ? '' : ` <span class="chase-bar__less">(−${d})</span>`}</td></tr>`,
    )
    .join('');
  const time = t('chase-bar.time')
    .replace('{name}', names[1])
    .replace('{times}', times);
  const ahead = t('chase-bar.gap')
    .replace('{name}', names[0])
    .replace('{unit}', unit);
  return /* HTML */ `
    <table class="chase-bar__table">
      <thead>
        <tr>
          <th scope="col">${time}</th>
          <th scope="col">${ahead}</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

/**
 * When a piece of the drawing slides in (ADR 0146): first the head start of
 * the first one, alone; then one piece in each row at the same time, as each
 * time unit passes. Pure, so it can be tested.
 * @param {number} headPieces - Pieces in the head-start group.
 * @param {number} index - Position of the piece in its group, from 0.
 * @param {boolean} isHead - The piece is in the head-start group.
 * @returns {number} Its turn, from 0.
 * @example
 * chaseTurn(2, 0, false); // 2: the first hour both travel comes after the head start
 */
export function chaseTurn(headPieces, index, isHead) {
  return isHead ? index : headPieces + index;
}

/**
 * Plays how the drawing was made: the head start alone, then one box in each
 * row at the same time. With `prefers-reduced-motion` the final drawing stays.
 * It can be played again as many times as wanted.
 * @param {HTMLElement} drawing - The `.chase-bar` figure.
 */
export function playChase(drawing) {
  for (const one of drawing.getAnimations({ subtree: true })) one.cancel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const step = 500;
  const [first, second] = drawing.querySelectorAll('.chase-bar__track');
  const pieces = (groupElement) => [
    ...groupElement.querySelectorAll('.chase-bar__box, .chase-bar__dots'),
  ];
  const [headGroup, firstRest] = first.querySelectorAll('.chase-bar__group');
  const [secondRest] = second.querySelectorAll('.chase-bar__group');
  const headPieces = pieces(headGroup);
  const slide = (piece, turn, track) => {
    const edge = track.getBoundingClientRect().left;
    const away = `translateX(${edge - piece.getBoundingClientRect().left}px)`;
    piece.animate(
      [
        { opacity: 0, transform: away },
        { opacity: 1, transform: 'none' },
      ],
      { duration: step, delay: turn * step, easing: 'ease-out', fill: 'both' },
    );
  };
  headPieces.forEach((piece, i) =>
    slide(piece, chaseTurn(headPieces.length, i, true), first),
  );
  for (const [rest, track] of [
    [firstRest, first],
    [secondRest, second],
  ]) {
    pieces(rest).forEach((piece, i) =>
      slide(piece, chaseTurn(headPieces.length, i, false), track),
    );
  }
  // The braces show up at the end, so the drawing does not answer early
  const end = (headPieces.length + pieces(secondRest).length) * step;
  for (const brace of drawing.querySelectorAll('.chase-bar__brace')) {
    brace.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200,
      delay: end,
      fill: 'both',
    });
  }
}
