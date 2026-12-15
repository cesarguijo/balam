/**
 * @file Sharing bar component (ADR 0145): the drawing of a sharing problem.
 * Two rows that end at the same line, the bag. What is left over sits inside
 * the line; what is short sticks out of it, with a dashed border. Not to
 * scale. Style-only: HTML and CSS, no drawing code.
 *
 * It is a new component, not a flag of `money-bar`: that one is a total on top
 * of one row of groups; this one is two rows and a line. They only share the
 * look of a box.
 */

import { t } from '../../js/i18n/es.js';
import { sharingDotCases } from '../../progress/js/sharing.js';

/**
 * @typedef {object} SharingBar
 * @property {number} x - How many children. With `boxDots`, 2 draws two boxes
 *   (a number tried); more draws two boxes, "…" and the last one.
 * @property {boolean} [dots] - Show dots (stages 1 and 2) instead of boxes with
 *   numbers: for each case, the bag and one container for each child.
 * @property {boolean} [boxDots] - Without `dots`: boxes with the dots of stages
 *   1 and 2 instead of the number: all the same width, one row under the other,
 *   the leftover outside them, and "x niños" over all of them. The step before
 *   the numbers.
 * @property {boolean} [label] - With `boxDots`: draw "x niños" over the boxes.
 *   Default true; the example with a number tried does not have it.
 * @property {number} [dotColumns] - With `boxDots`: dots per row inside a box.
 *   Default 2; the notebook example, with more dots, uses 3.
 * @property {boolean} [start] - With dots: the drawing before sharing, the bag
 *   full and the containers empty, until the button plays it. So the child
 *   reads the story first. Without it, the final drawing.
 * @property {string} [things] - With dots: what is shared, e.g. "lápices".
 * @property {number} a - Each child gets this in the short case.
 * @property {number} b - Each child gets this in the left-over case.
 * @property {number} s - What is left over.
 * @property {number} f - What is short.
 * @property {boolean} shortFirst - The short row goes on top.
 * @property {'none' | 'label' | 'over' | 'short' | 'both'} focus - Which part
 *   has the outline. With dots it also says which cases are drawn: 'over' or
 *   'short' only that one (count), 'both' the two (discover).
 * @property {string} people - Who receives it, e.g. "niños".
 */

/**
 * @param {SharingBar} bar - What to draw.
 * @returns {string} HTML.
 * @example
 * sharingBar({ a: 8, b: 7, s: 4, f: 3, shortFirst: true, focus: 'both',
 *   people: 'niños' });
 */
export function sharingBar(bar) {
  const drawing = sharingDrawing(bar);
  // One card: the drawing and the button that plays it are one thing
  return /* HTML */ `
    <div class="sharing-bar__stage">
      ${drawing}
      <button class="button button--tertiary sharing-bar__play" type="button">
        <span class="button__body">${t('sharing-bar.play')}</span>
      </button>
    </div>
  `;
}

/**
 * Only the drawing, with no card and no button: for the notebook example.
 * It is made of spans, not a <figure>, so it can go inside a paragraph.
 * @param {SharingBar} bar - What to draw.
 * @returns {string} HTML.
 */
export function sharingDrawing(bar) {
  if (bar.dots) return sharingDots(bar);
  return bar.boxDots ? sharingBoxesWithDots(bar) : sharingBoxes(bar);
}

/**
 * Dots (stages 1 and 2): for each case, the bag with the dots that stay in it,
 * and one container for each child, numbered.
 * @param {SharingBar} bar - What to draw.
 * @returns {string} HTML.
 */
function sharingDots(bar) {
  const cases = sharingDotCases(bar)
    .map((one) => dotCase(one, bar.things))
    .join('');
  const start = bar.start ? ' sharing-bar--start' : '';
  return /* HTML */ `
    <span class="sharing-bar sharing-bar--dots${start}" aria-hidden="true">
      ${cases}
    </span>
  `;
}

/**
 * One way of sharing with dots. The bag empties one dot at a time and fills
 * container 1, then 2, then 3: `--i` is the turn of a dot, the same for the
 * dot that leaves the bag and the dot that arrives in a container. The CSS
 * turns that into a delay; there is no drawing code.
 * @param {import('../../progress/js/sharing.js').DotCase} one - The case.
 * @param {string} things - What is shared, e.g. "lápices".
 * @returns {string} HTML.
 */
function dotCase(one, things) {
  const { left, given, missing, width, outlineBag, outlineMissing } = one;
  const dot = (kind, turn) =>
    `<span class="sharing-bar__dot${kind}" style="--i: ${turn}"></span>`;
  const moved = given.reduce((sum, n) => sum + n, 0);
  // The bag: the dots that stay, then the ones that go. The last one leaves
  // first, so the bag empties from the right.
  // The outline shows up at the end, so the drawing does not answer early
  const staying = '<span class="sharing-bar__dot"></span>'.repeat(left);
  const outline = outlineBag ? ' sharing-bar__left--focus' : '';
  const stay =
    left > 0
      ? `<span class="sharing-bar__left${outline}" style="--i: ${moved}">${staying}</span>`
      : '';
  let leaving = '';
  for (let turn = moved - 1; turn >= 0; turn--) {
    leaving += dot(' sharing-bar__dot--leaving', turn);
  }
  // The containers, each `width` dots wide. The missing dots show up last.
  let containers = '';
  let turn = 0;
  for (const [index, count] of given.entries()) {
    const isLast = index === given.length - 1;
    const empty = isLast ? missing : 0;
    let slots = '';
    for (let k = 0; k < count; k++) {
      slots += dot(' sharing-bar__dot--arriving', turn);
      turn++;
    }
    if (empty > 0) {
      // Each empty dot takes its own place, like any other dot
      const focus = outlineMissing ? ' sharing-bar__dot--focus' : '';
      slots +=
        `<span class="sharing-bar__dot sharing-bar__dot--empty${focus}"></span>`.repeat(
          empty,
        );
    }
    slots +=
      '<span class="sharing-bar__dot sharing-bar__dot--blank"></span>'.repeat(
        width - count - empty,
      );
    containers += /* HTML */ ` <span class="sharing-bar__container">
      <span class="sharing-bar__slots">${slots}</span>
      <span class="sharing-bar__number">${index + 1}</span>
    </span>`;
  }
  return /* HTML */ `
    <span class="sharing-bar__case" style="--n: ${moved}">
      <span class="sharing-bar__bag">
        <span class="sharing-bar__bag-label"
          >${t('sharing-bar.bag').replace('{things}', things)}</span
        >
        <span class="sharing-bar__bag-dots">${stay}${leaving}</span>
      </span>
      <span class="sharing-bar__containers" style="--count: ${given.length}"
        >${containers}</span
      >
    </span>
  `;
}

/**
 * Boxes with the number inside (stage 3 on): the same two rows that end at
 * the line of the bag.
 * @param {SharingBar} bar - What to draw.
 * @returns {string} HTML.
 */
function sharingBoxes({ a, b, s, f, shortFirst, focus, people }) {
  const outline = (name) =>
    focus === name || focus === 'both' ? ' sharing-bar__row--focus' : '';
  // Two equal boxes, "…", one equal box: the same for every child
  const boxes = (amount) =>
    `<span class="sharing-bar__box">${amount}</span>`.repeat(2) +
    '<span class="sharing-bar__dots">…</span>' +
    `<span class="sharing-bar__box">${amount}</span>`;
  const over = `
    <span class="sharing-bar__row${outline('over')}">
      <span class="sharing-bar__inside">
        ${boxes(b)}
        <span class="sharing-bar__box sharing-bar__box--extra">${t('sharing-bar.over')}&nbsp;${s}</span>
      </span>
      <span class="sharing-bar__outside"></span>
    </span>`;
  const short = `
    <span class="sharing-bar__row${outline('short')}">
      <span class="sharing-bar__inside">${boxes(a)}</span>
      <span class="sharing-bar__outside">
        <span class="sharing-bar__box sharing-bar__box--missing">${t('sharing-bar.short')}&nbsp;${f}</span>
      </span>
    </span>`;
  return /* HTML */ `
    <span class="sharing-bar" aria-hidden="true">
      ${shortFirst ? short + over : over + short}
      <span
        class="sharing-bar__label${focus === 'label' ? ' sharing-bar__label--focus' : ''}"
        >x&nbsp;${people}</span
      >
    </span>
  `;
}

/**
 * Boxes with dots (the step before the numbers): the same dots as in stages 1
 * and 2, so the child reads one drawing. Every box is as wide as the others,
 * in the same columns in both rows, so the boxes sit one under the other.
 * What is left over is outside the boxes; what is short is empty dots inside
 * the last box. "x niños" spans all the boxes: the boxes are the children.
 * @param {SharingBar} bar - What to draw.
 * @returns {string} HTML.
 */
function sharingBoxesWithDots({
  x,
  a,
  b,
  s,
  f,
  shortFirst,
  focus,
  people,
  label = true,
  dotColumns = 2,
}) {
  const dot = (kind = '') => `<span class="sharing-bar__dot${kind}"></span>`;
  const box = (filled, empty = 0) =>
    `<span class="sharing-bar__box"><span class="sharing-bar__box-dots">${dot().repeat(filled)}${dot(' sharing-bar__dot--empty').repeat(empty)}</span></span>`;
  // Two equal boxes, "…", the last box: the same for every child. With 2
  // children (a number tried) there are only two boxes
  const two = x === 2;
  const ellipsis = '<span class="sharing-bar__dots">…</span>';
  const inside = (full, last) =>
    two ? full + last : full + full + ellipsis + last;
  // The row the question talks about has the outline (ADR 0130)
  const row = (name, inside, outside = '') =>
    `<span class="sharing-bar__row sharing-bar__row--grid${focus === name || focus === 'both' ? ' sharing-bar__row--focus' : ''}">${inside}${outside}</span>`;
  const over = row(
    'over',
    inside(box(b), box(b)),
    `<span class="sharing-bar__box sharing-bar__box--extra sharing-bar__box--outside"><span class="sharing-bar__box-dots">${dot().repeat(s)}</span><span class="sharing-bar__word">${t('sharing-bar.over')}</span></span>`,
  );
  const short = row('short', inside(box(a), box(a - f, f)));
  const bracket = `sharing-bar__bracket${focus === 'label' ? ' sharing-bar__bracket--focus' : ''}`;
  const brace = label
    ? `<span class="sharing-bar__row sharing-bar__row--grid"><span class="${bracket}">x&nbsp;${people}</span></span>`
    : '';
  return /* HTML */ `
    <span
      class="sharing-bar${two ? ' sharing-bar--two' : ''}"
      style="--dot-columns: ${dotColumns}"
      aria-hidden="true"
    >
      ${shortFirst ? short + over : over + short} ${brace}
    </span>
  `;
}

/**
 * When a dot takes off. The first one leaves at once and the last one lands
 * exactly when the sharing ends, so the whole thing lasts `total` whatever the
 * number of dots.
 * @param {number} turn - Position of the dot, from 0.
 * @param {number} count - How many dots move.
 * @param {number} total - Duration of the sharing, in ms.
 * @param {number} flight - Duration of one dot's flight, in ms.
 * @returns {number} Delay in ms.
 * @example
 * dotDelay(4, 5, 3000, 500); // 2500
 */
export function dotDelay(turn, count, total, flight) {
  return count > 1 ? (turn * (total - flight)) / (count - 1) : 0;
}

/**
 * Plays the sharing: each dot slides from its place in the bag to its place
 * in the container. It measures where each one is (CSS alone cannot know that)
 * and slides it from there: the dot in the container starts over the dot in
 * the bag, which disappears as it takes off, so it looks like the same dot
 * moving. It can be played again as many times as wanted.
 * @param {HTMLElement} drawing - The `.sharing-bar--dots` figure.
 */
export function playSharing(drawing) {
  for (const one of drawing.getAnimations({ subtree: true })) one.cancel();
  drawing.classList.remove('sharing-bar--start');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // The same token as the rest of the app: --sharing-duration
  const total =
    parseFloat(
      getComputedStyle(drawing).getPropertyValue('--sharing-duration'),
    ) || 3000;
  const flight = 500;
  const fill = 'both';
  if (!drawing.classList.contains('sharing-bar--dots')) {
    slideBoxes(drawing, total, flight);
    return;
  }
  for (const one of drawing.querySelectorAll('.sharing-bar__case')) {
    const leaving = [...one.querySelectorAll('.sharing-bar__dot--leaving')];
    const arriving = [...one.querySelectorAll('.sharing-bar__dot--arriving')];
    const turnOf = (dot) => Number(dot.style.getPropertyValue('--i'));
    const byTurn = (list) => list.sort((a, b) => turnOf(a) - turnOf(b));
    byTurn(leaving);
    byTurn(arriving);
    arriving.forEach((dot, turn) => {
      const from = leaving[turn].getBoundingClientRect();
      const to = dot.getBoundingClientRect();
      const delay = dotDelay(turn, arriving.length, total, flight);
      const away = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
      dot.animate(
        [
          { opacity: 1, transform: away },
          { opacity: 1, transform: 'none' },
        ],
        { duration: flight, delay, easing: 'ease-in-out', fill },
      );
      leaving[turn].animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 1,
        delay,
        fill,
      });
    });
    // What answers the question shows up at the end, so it does not answer early
    const end = { duration: 200, delay: total, fill };
    for (const empty of one.querySelectorAll('.sharing-bar__dot--empty')) {
      empty.animate([{ opacity: 0 }, { opacity: 1 }], end);
    }
    const left = one.querySelector('.sharing-bar__left--focus');
    if (left) {
      const color = getComputedStyle(left).outlineColor;
      left.animate(
        [{ outlineColor: 'transparent' }, { outlineColor: color }],
        end,
      );
    }
  }
}

/**
 * The same sharing with boxes (stage 3 on): in each row the pieces slide in
 * from the left edge, where the bag was, one after another: the equal boxes,
 * then what is left over or what is short. Both rows at the same time.
 * @param {HTMLElement} drawing - The `.sharing-bar` figure with boxes.
 * @param {number} total - Duration of the sharing, in ms.
 * @param {number} flight - Duration of one piece's slide, in ms.
 */
function slideBoxes(drawing, total, flight) {
  for (const row of drawing.querySelectorAll('.sharing-bar__row')) {
    const edge = row.getBoundingClientRect().left;
    const pieces = [
      ...row.querySelectorAll('.sharing-bar__box, .sharing-bar__dots'),
    ];
    pieces.forEach((piece, turn) => {
      const away = `translateX(${edge - piece.getBoundingClientRect().left}px)`;
      piece.animate(
        [
          { opacity: 0, transform: away },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: flight,
          delay: dotDelay(turn, pieces.length, total, flight),
          easing: 'ease-in-out',
          fill: 'both',
        },
      );
    });
  }
}
