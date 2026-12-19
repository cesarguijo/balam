/**
 * @file Illustrations: small drawings that explain an idea in a practice
 * question. Drawn in code so they use the design tokens. No text inside:
 * the screen writes the labels.
 */

import { notebook, notebookTable } from '../notebook/notebook.js';
import { t } from '../../js/i18n/i18n.js';
import { LINE_MARGIN } from '../../progress/js/number-line.js';
import { divisionCells } from '../../progress/js/long-division.js';
import { veeCells } from '../../progress/js/vee.js';
import {
  groupsAfter,
  heightGroups,
  pileColumns,
} from '../../progress/js/piles.js';

/**
 * Turns minutes from now into the angle of the minute hand, in degrees
 * clockwise from the 12. Each minute is 6 degrees (360 ÷ 60).
 * @param {number} minutes Minutes from now: negative is before, positive after.
 * @returns {number} Angle from 0 to 359.
 * @example
 * getHandAngle(15); // 90, the hand points to the 3
 * getHandAngle(-20); // 240, the hand points to the 8
 */
export function getHandAngle(minutes) {
  const minuteOnTheClock = ((minutes % 60) + 60) % 60;
  return minuteOnTheClock * 6;
}

/**
 * The arrow over each clock, already drawn: an arc and its arrowhead.
 * Before turns back (to the left), after turns forward (to the right).
 */
const arrows = {
  before: /* HTML */ `
    <path d="M85 18.7A50 50 0 0 0 10.8 70.7" />
    <polyline points="15 61.6 10.8 70.7 3.7 63.6" />
  `,
  now: '',
  after: /* HTML */ `
    <path d="M35 18.7A50 50 0 0 1 109.2 70.7" />
    <polyline points="105 61.6 109.2 70.7 116.3 63.6" />
  `,
};

/**
 * Draws a clock whose hand shows some minutes before or after now. The
 * color and the arrow say the sign: before is negative, after is positive.
 * @param {number} minutes Minutes from now, such as -20, 0 or 15.
 * @returns {string} SVG of the clock.
 * @example
 * clock(-20); // 20 minutes before now
 */
export function clock(minutes) {
  let time = 'now';
  if (minutes < 0) time = 'before';
  if (minutes > 0) time = 'after';

  return /* HTML */ `
    <svg
      class="illustration illustration--${time}"
      viewBox="0 0 120 110"
      aria-hidden="true"
    >
      <circle class="illustration__clock-face" cx="60" cy="62" r="40" />
      <path
        class="illustration__clock-ticks"
        d="M60 28v6M88 62h6M60 90v6M26 62h6"
      />
      <line
        class="illustration__clock-hand"
        x1="60"
        y1="62"
        x2="60"
        y2="36"
        transform="rotate(${getHandAngle(minutes)} 60 62)"
      />
      <circle class="illustration__clock-center" cx="60" cy="62" r="5" />
      <g class="illustration__clock-arrow">${arrows[time]}</g>
    </svg>
  `;
}

/**
 * Writes minutes from now with their sign, as the lessons do: after is
 * positive (+) and before is negative (-). Now has no sign.
 * @param {number} minutes Minutes from now, such as -20, 0 or 15.
 * @returns {string} The number with its sign.
 * @example
 * getSignedMinutes(15); // '+15'
 * getSignedMinutes(-20); // '-20'
 */
export function getSignedMinutes(minutes) {
  if (minutes > 0) return `+${minutes}`;
  return String(minutes);
}

/**
 * Draws several clocks side by side, each with its label below: "Ahora"
 * for now, or the minutes with their sign.
 * @param {number[]} minutesList Minutes from now of each clock.
 * @returns {string} HTML of the row of clocks.
 * @example
 * clockRow([-20, 0, 15]);
 */
export function clockRow(minutesList) {
  const clocks = minutesList.map((minutes) => {
    let time = 'now';
    if (minutes < 0) time = 'before';
    if (minutes > 0) time = 'after';

    let label = t('illustration.now');
    if (minutes !== 0) {
      label = `${getSignedMinutes(minutes)} ${t('illustration.minutes')}`;
    }

    return /* HTML */ `
      <li class="clock-row__item">
        ${clock(minutes)}
        <span class="clock-row__label clock-row__label--${time}">${label}</span>
      </li>
    `;
  });

  return /* HTML */ `<ul class="clock-row">
    ${clocks.join('')}
  </ul>`;
}

/**
 * Draws a number line with arrows over some numbers. Only 0 and +1 have a
 * label: writing them all would give the answer away.
 * @param {object} line
 * @param {number} line.from - First number, e.g. -5.
 * @param {number} line.to - Last number, e.g. 5.
 * @param {{ at: number, label?: string }[]} line.arrows - Where each arrow points.
 * @returns {string} SVG of the line.
 * @example
 * numberLineArrows({ from: -5, to: 5, arrows: [{ at: -2 }] });
 */
export function numberLineArrows({ from, to, arrows }) {
  const step = 22; // space between two numbers
  const width = (to - from + 2) * step;
  const x = (number) => (number - from + 1) * step;

  const ticks = [];
  for (let n = from; n <= to; n += 1) ticks.push(`M${x(n)} 54v12`);
  const drawnArrows = arrows
    .map(
      ({ at, label = '' }) => /* HTML */ `
        <path
          class="illustration__line-arrow"
          d="M${x(at)} 24v22m-6 -7l6 7l6 -7"
        />
        <text class="illustration__line-label" x="${x(at)}" y="18">
          ${label}
        </text>
      `,
    )
    .join('');

  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} 92"
      role="img"
      aria-label="${t('illustration.number-line')}"
    >
      <path
        class="illustration__line"
        d="M4 60H${width - 4}${ticks.join('')}"
      />
      <text class="illustration__line-label" x="${x(0)}" y="86">0</text>
      <text class="illustration__line-label" x="${x(1)}" y="86">+1</text>
      ${drawnArrows}
    </svg>
  `;
}

/**
 * Draws a number line marked every `step`, with points on it. As in
 * `numberLineArrows`, only 0 and +1 have a label: the child has to count.
 * @param {object} line
 * @param {number} line.from - First number, e.g. -3.
 * @param {number} line.to - Last number, e.g. 3.
 * @param {number} line.step - Space between two marks, e.g. 0.5.
 * @param {{ at: number, label?: string, kind?: 'chosen' | 'right' }[]} [line.points]
 *   - `chosen` is the child's point (a ring); `right`, the correct one.
 * @returns {string} SVG of the line.
 * @example
 * numberLinePoints({ from: -3, to: 3, step: 0.5, points: [{ at: 1.5 }] });
 */
export function numberLinePoints({ from, to, step, points = [] }) {
  const unit = 44; // space between two whole numbers
  const width = (to - from + 2 * LINE_MARGIN) * unit;
  const x = (number) => (number - from + LINE_MARGIN) * unit;

  const ticks = [];
  for (let n = from; n <= to; n += step) {
    ticks.push(Number.isInteger(n) ? `M${x(n)} 54v12` : `M${x(n)} 56v8`);
  }
  const drawnPoints = points
    .map(
      ({ at, label = '', kind = 'right' }) => /* HTML */ `
        <circle
          class="illustration__point illustration__point--${kind}"
          cx="${x(at)}"
          cy="60"
          r="${kind === 'chosen' ? 11 : 8}"
        />
        <text class="illustration__line-label" x="${x(at)}" y="34">
          ${label}
        </text>
      `,
    )
    .join('');

  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} 92"
      role="img"
      aria-label="${t('illustration.number-line')}"
    >
      <path
        class="illustration__line"
        d="M4 60H${width - 4}${ticks.join('')}"
      />
      <text class="illustration__line-label" x="${x(0)}" y="86">0</text>
      <text class="illustration__line-label" x="${x(1)}" y="86">+1</text>
      ${drawnPoints}
    </svg>
  `;
}

/**
 * Draws dots in rows, to see a multiplication or a division: 3 rows of 4
 * are 12. Dots keep their size, so fewer columns leave space at the sides.
 * With `more`, a second group in the same rows, in another color: 3 rows of 2
 * and 3 rows of 4. Apart, with a gap; `joined`, they are 3 rows of 6 (ADR 0097).
 * @param {object} array
 * @param {number} array.rows - e.g. 3.
 * @param {number} array.columns - Dots in each row, e.g. 4; at most 9.
 * @param {number} [array.more] - Dots of the second group in each row; with
 *   the gap, columns + more is at most 8.
 * @param {boolean} [array.joined] - True to draw both groups together.
 * @returns {string} SVG of the dots.
 * @example
 * dotArray({ rows: 3, columns: 4 });
 * dotArray({ rows: 3, columns: 2, more: 4, joined: true });
 */
export function dotArray({ rows, columns, more = 0, joined = false }) {
  const gap = 24; // space between two dots
  const width = 9 * gap;
  const space = more > 0 && !joined ? 1 : 0;
  const left = (width - (columns + space + more) * gap) / 2;
  const dots = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns + more; column += 1) {
      const isSecond = column >= columns;
      const x = left + (column + (isSecond ? space : 0) + 0.5) * gap;
      const y = (row + 0.5) * gap;
      const kind = isSecond ? ' illustration__dot--second' : '';
      dots.push(
        `<circle class="illustration__dot${kind}" cx="${x}" cy="${y}" r="8" />`,
      );
    }
  }
  const rowsOf = (count) => `${rows} ${t('illustration.rows-of')} ${count}`;
  const label =
    more > 0
      ? `${rowsOf(columns)} ${t('illustration.and')} ${rowsOf(more)}${joined ? ` = ${rowsOf(columns + more)}` : ''}`
      : rowsOf(columns);
  // Room around the dots for the labels: columns on top, rows on the left
  const top = 24;
  const side = 36;
  const rowsLabelX = 16;
  const rowsLabelY = top + (rows * gap) / 2;
  // One label over each group of columns (just one if there is no second group)
  const groups =
    more > 0
      ? [
          { count: columns, center: left + (columns * gap) / 2 },
          {
            count: more,
            center: left + (columns + space + more / 2) * gap,
          },
        ]
      : [{ count: columns, center: left + (columns * gap) / 2 }];
  const columnLabels = groups
    .map(
      ({ count, center }) =>
        `<text class="illustration__dots-label" x="${side + center}" y="14">${count} ${t('illustration.columns')}</text>`,
    )
    .join('');
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width + side} ${top + rows * gap}"
      role="img"
      aria-label="${label}"
    >
      ${columnLabels}
      <text
        class="illustration__dots-label"
        x="${rowsLabelX}"
        y="${rowsLabelY}"
        transform="rotate(-90 ${rowsLabelX} ${rowsLabelY})"
      >
        ${rows} ${t('illustration.rows')}
      </text>
      <g transform="translate(${side} ${top})">${dots.join('')}</g>
    </svg>
  `;
}

/**
 * Draws one bar for each grade, over or under a line at the reference: what a
 * grade is over or under it, as the book does (ADR 0098).
 * @param {object} data
 * @param {number} data.reference - The grade to compare with, e.g. 70.
 * @param {number[]} data.grades - e.g. [64, 80, 70, 66]; at most 6 from the reference.
 * @param {boolean} [data.hideGrades] - True to leave the grades out, when the
 *   child has to find one.
 * @returns {string} SVG of the bars.
 * @example
 * referenceBars({ reference: 70, grades: [64, 80, 70, 66] });
 */
export function referenceBars({ reference, grades, hideGrades = false }) {
  const unit = 6; // pixels for each point over or under
  const diffs = grades.map((grade) => grade - reference);
  // Room over and under the line: the longest bar (at least 6 points) and
  // the label at its end
  const reach = Math.max(6, ...diffs.map(Math.abs)) * unit;
  const top = 22; // room for the grades
  const middle = top + reach + 20;
  const width = 300; // always the same, so one bar is not stretched to fill
  const left = 56; // room for the reference label
  const step = 60; // between two bars
  const barWidth = 28;
  // The bars go in the middle of the space left of the label
  const space = width - left - 16;
  const first = left + (space - ((grades.length - 1) * step + barWidth)) / 2;
  const bars = diffs
    .map((diff, index) => {
      const height = Math.abs(diff) * unit;
      const x = first + index * step;
      const center = x + barWidth / 2;
      const isUnder = diff < 0;
      const kind = isUnder ? ' illustration__bar--under' : '';
      const labelY = isUnder ? middle + height + 14 : middle - height - 6;
      const sign = diff > 0 ? `+${diff}` : `${diff}`;
      const gradeLabel = hideGrades
        ? ''
        : `<text class="illustration__dots-label" x="${center}" y="14">${grades[index]}%</text>`;
      return `
        ${gradeLabel}
        <rect class="illustration__bar${kind}" x="${x}" y="${isUnder ? middle : middle - height}" width="${barWidth}" height="${height}" />
        <text class="illustration__dots-label" x="${center}" y="${labelY}">${sign}</text>
      `;
    })
    .join('');
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} ${middle + reach + 20}"
      role="img"
      aria-label="${t('illustration.reference-bars')}"
    >
      <line
        class="illustration__reference"
        x1="${left - 8}"
        y1="${middle}"
        x2="${width - 8}"
        y2="${middle}"
      />
      <text class="illustration__dots-label" x="24" y="${middle + 4}">
        ${reference}%
      </text>
      ${bars}
    </svg>
  `;
}

/**
 * Tables put together in a row, with the people sitting around them: 2 above
 * and 2 below each table, and one at each end (in another color, so the child
 * sees that the ends do not multiply).
 * @param {{ tables: number }} data - How many tables, from 1 to 9.
 * @returns {string} HTML of the drawing.
 * @example
 * seatTables({ tables: 2 }); // 10 people
 */
export function seatTables({ tables }) {
  const tableWidth = 28;
  const tableHeight = 20;
  const side = 20; // room at each end for the person sitting there
  const radius = 4;
  const gap = 8; // between a table and the people above or below it
  const top = radius + 2;
  const middle = top + radius + gap + tableHeight / 2;
  const width = side * 2 + tables * tableWidth;
  const height = middle * 2;
  const circle = (x, y, kind = '') =>
    `<circle class="illustration__guest${kind}" cx="${x}" cy="${y}" r="${radius}" />`;
  const around = Array.from({ length: tables }, (_, index) => {
    const x = side + index * tableWidth;
    const above = top;
    const below = height - top;
    return `
      <rect class="illustration__table" x="${x + 1}" y="${middle - tableHeight / 2}" width="${tableWidth - 2}" height="${tableHeight}" rx="3" />
      ${circle(x + tableWidth * 0.3, above)}
      ${circle(x + tableWidth * 0.7, above)}
      ${circle(x + tableWidth * 0.3, below)}
      ${circle(x + tableWidth * 0.7, below)}
    `;
  }).join('');
  const ends = [side / 2, width - side / 2]
    .map((x) => circle(x, middle, ' illustration__guest--end'))
    .join('');
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} ${height}"
      role="img"
      aria-label="${t('illustration.seat-tables')}"
    >
      ${around} ${ends}
    </svg>
  `;
}

/**
 * A regular polygon with the measure written on every side, flat side down.
 * @param {{ sides: number, letter: string }} data - How many sides it has and
 *   the letter that measures each one.
 * @returns {string} HTML of the drawing.
 * @example
 * regularPolygon({ sides: 5, letter: 'y' });
 */
export function regularPolygon({ sides, letter }) {
  const center = 100;
  const radius = 56;
  const point = (angle, distance) => [
    (center + distance * Math.cos(angle)).toFixed(1),
    (center + distance * Math.sin(angle)).toFixed(1),
  ];
  const step = (2 * Math.PI) / sides;
  // Half a step from the bottom, so the lowest side is horizontal
  const corners = Array.from({ length: sides }, (_, index) =>
    point(Math.PI / 2 + step / 2 + index * step, radius),
  );
  // Each label goes outside the middle of its side
  const labels = Array.from({ length: sides }, (_, index) => {
    const [x, y] = point(Math.PI / 2 + step * (index + 1), radius + 20);
    return `<text class="illustration__side" x="${x}" y="${y}">${letter} cm</text>`;
  }).join('');
  return /* HTML */ `
    <svg
      class="illustration illustration--polygon"
      viewBox="0 0 200 200"
      role="img"
      aria-label="${t('illustration.regular-polygon')}"
    >
      <polygon class="illustration__polygon" points="${corners.join(' ')}" />
      ${labels}
    </svg>
  `;
}

/**
 * A box in 3D with the measure of its three edges: the length in front, and
 * the same letter for the width and the height, as in the book.
 * @param {{ length: number, letter: string }} data - The length in cm and the
 *   letter of the other two measures.
 * @returns {string} HTML of the drawing.
 * @example
 * rectangularBox({ length: 20, letter: 'b' });
 */
export function rectangularBox({ length, letter }) {
  // Front face, then the top and the side go back to the upper right
  const faces = [
    '20,70 140,70 140,130 20,130',
    '20,70 60,40 180,40 140,70',
    '140,70 180,40 180,100 140,130',
  ]
    .map(
      (points) =>
        `<polygon class="illustration__polygon" points="${points}" />`,
    )
    .join('');
  const label = (x, y, text) =>
    `<text class="illustration__side" x="${x}" y="${y}">${text} cm</text>`;
  return /* HTML */ `
    <svg
      class="illustration illustration--polygon"
      viewBox="0 0 240 160"
      role="img"
      aria-label="${t('illustration.rectangular-box')}"
    >
      ${faces} ${label(80, 147, length)} ${label(182, 128, letter)}
      ${label(209, 70, letter)}
    </svg>
  `;
}

/**
 * The book's table of prices: what 1, 2 and 3 things cost, and then a letter
 * that stands for any number of them (ADR 0099).
 * @param {{ headers: string[], price: number, letter: string }} data - The
 *   titles of the two columns, the price of one and the letter.
 * @returns {string} HTML of the table.
 * @example
 * priceTable({ headers: ['Cuadernos', 'Precio'], price: 20, letter: 'n' });
 */
export function priceTable({ headers, price, letter }) {
  const box = `<var>${letter}</var>`;
  const rows = [1, 2, 3, box].map((amount) => [
    String(amount),
    `${price} × ${amount}`,
  ]);
  return notebookTable(t('illustration.price-table'), { headers, rows });
}

/** The number line of the worked example, which the lesson calls by name. */
const EXAMPLE_LINE = {
  from: -5,
  to: 5,
  arrows: [
    { at: -4, label: 'A' },
    { at: 3, label: 'C' },
  ],
};

/** The boxes of the number sets, the biggest first. */
const SET_KINDS = ['rational', 'integer', 'natural'];

/**
 * Draws the number sets as boxes inside boxes, as the book does: the natural
 * numbers inside the integers, and these inside the rationals.
 * @param {{ value?: string, kind?: string }} [data] - A number and the box
 * where it goes, e.g. `{ value: '-15', kind: 'integer' }`. Without it, empty.
 * @returns {string}
 */
function nestedSets({ value, kind } = {}) {
  // From the inside out: each box wraps the smaller one
  const boxes = SET_KINDS.reduceRight((inside, name) => {
    const number =
      name === kind
        ? `<strong class="nested-sets__number">${value}</strong>`
        : '';
    return /* HTML */ `
      <div class="nested-sets__box nested-sets__box--${name}">
        <p class="nested-sets__title">
          ${t(`illustration.set-${name}`)} ${number}
        </p>
        ${inside}
      </div>
    `;
  }, '');
  return `<div class="nested-sets">${boxes}</div>`;
}

/**
 * A number line with one arrow for each jump: the first starts at 0 and each
 * one starts where the last ended (ADR 0067). A dot marks where they end.
 * @param {object} data
 * @param {number} data.from - First number of the line.
 * @param {number} data.to - Last number of the line.
 * @param {number[]} [data.jumps] - Up to two, e.g. [-2, 6].
 * @param {number} [data.unknown] - The arrow asked: it shows "?".
 * @param {boolean} [data.level] - All the arrows at the same height, for any
 *   number of equal ones (ADR 0080).
 * @param {number} [data.start] - Where the first arrow starts, 0 if missing.
 * @param {boolean} [data.rewind] - The walk happened before: the start shows
 *   "?", the end says "now" and dashed arrows below go back in time.
 * @param {number} [data.back] - With `rewind`, how many dashed arrows: one
 *   per minute, from the end. All of them if missing.
 * @param {boolean} [data.now] - Writes "now" over the start of a walk
 *   forward (over its end, with `rewind`).
 * @param {boolean} [data.isGrowing] - The last arrow is new: it grows.
 * @returns {string} SVG.
 */
function numberLineJumps({
  from,
  to,
  jumps = [],
  unknown,
  level,
  start: first = 0,
  rewind,
  isGrowing,
  now,
  back = jumps.length,
}) {
  const step = 24;
  const width = (to - from + 2 * LINE_MARGIN) * step;
  const x = (number) => (number - from + LINE_MARGIN) * step;
  const heights = level ? jumps.map(() => 48) : [48, 22];

  const ticks = [];
  const numbers = [];
  for (let n = from; n <= to; n += 1) {
    ticks.push(`M${x(n)} 58v12`);
    numbers.push(
      `<text class="illustration__line-number" x="${x(n)}" y="90">${n > 0 ? '+' : ''}${n}</text>`,
    );
  }

  let end = first;
  const arrows = jumps.map((jump, i) => {
    const start = end;
    end += jump;
    if (jump === 0) return '';
    const head = Math.sign(jump) * 7;
    const sign = jump > 0 ? '+' : '';
    const grows =
      isGrowing && !rewind && i === jumps.length - 1
        ? ' illustration__line-arrow_growing'
        : '';
    return `
      <path class="illustration__line-arrow${grows}" pathLength="1" d="M${x(start)} ${heights[i]}H${x(end)}m${-head} -6l${head} 6l${-head} 6" />
      <text class="illustration__line-label" x="${x(start + jump / 2)}" y="${heights[i] - 8}">${i === unknown ? '?' : sign + jump}</text>`;
  });

  // Dashed, below the line: it is time going back, not somebody walking
  const nowLabel =
    now || rewind
      ? `<text class="illustration__line-label" x="${x(rewind ? end : first)}" y="16">${t('illustration.now')}</text>`
      : '';
  // One dashed arrow for each minute back, below the line: it is time going
  // back, not somebody walking
  const minutesBack = jumps.slice(0, back).map((jump, i) => {
    const tip = end - jump * (i + 1);
    const head = Math.sign(jump) * 7;
    const middle = x(tip + jump / 2);
    return `
      <path class="illustration__line-rewind" d="M${x(tip + jump)} 106H${x(tip)}" />
      <path class="illustration__line-rewind-head" d="M${x(tip) + head} 99l${-head} 7l${head} 7" />
      <text class="illustration__line-label" x="${middle}" y="128">${t('illustration.ago')}</text>
      <text class="illustration__line-label" x="${middle}" y="144">${i + 1} ${t('illustration.min')}</text>`;
  });
  const past = rewind
    ? `
      <text class="illustration__line-label" x="${x(first)}" y="16">?</text>
      <circle class="illustration__line-start" cx="${x(first)}" cy="64" r="6" />
      ${minutesBack.join('')}`
    : '';

  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} ${rewind ? 152 : 96}"
      role="img"
      aria-label="${t('illustration.number-line')}"
    >
      <path
        class="illustration__line"
        d="M4 64H${width - 4}${ticks.join('')}"
      />
      ${numbers.join('')} ${arrows.join('')}
      <circle class="illustration__line-tip" cx="${x(end)}" cy="64" r="6" />
      ${nowLabel} ${past}
    </svg>
  `;
}

/**
 * A line with no numbers, only the sides (ADR 0081): West (-) on the left, East
 * (+) on the right. One long arrow shows the whole walk, from one side to the
 * other, and a dot in its middle with "now" below it.
 * @param {object} data
 * @param {number} data.direction - 1 if she walks East, -1 if West.
 * @param {number} [data.side] - The answer: a dot goes on that side, 1 or -1.
 * @returns {string} SVG.
 */
function numberLineSides({ direction, side }) {
  const step = 24;
  const reach = 5;
  const width = (2 * reach + 2 * LINE_MARGIN) * step;
  const x = (units) => (units + reach + LINE_MARGIN) * step;
  const head = direction * 7;
  const answerDot = side
    ? `<circle class="illustration__line-tip" cx="${x(side * 3)}" cy="64" r="6" />`
    : '';
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} 96"
      role="img"
      aria-label="${t('illustration.number-line')}"
    >
      <path class="illustration__line" d="M4 64H${width - 4}" />
      <text class="illustration__line-number" x="${x(-reach + 1)}" y="90">
        ${t('illustration.west')} (-)
      </text>
      <text class="illustration__line-number" x="${x(reach - 1)}" y="90">
        ${t('illustration.east')} (+)
      </text>
      <path
        class="illustration__line-arrow"
        pathLength="1"
        d="M${x(-direction * 4)} 48H${x(direction * 4)}m${-head} -6l${head} 6l${-head} 6"
      />
      <circle class="illustration__line-start" cx="${x(0)}" cy="64" r="6" />
      <text class="illustration__line-number" x="${x(0)}" y="90">
        ${t('illustration.now')}
      </text>
      ${answerDot}
    </svg>
  `;
}

/**
 * Writes a word under each sign of a text (ADR 0081): under "(-)" in
 * "(-) × (-) = (+)", the words in order. The rest of the text stays as it is.
 * @param {string} text - E.g. "(-) × (-) = (+)" or "(+)".
 * @param {string[]} words - One for each sign, e.g. ['Oeste', 'antes', 'Este'].
 * @returns {string} HTML.
 * @example
 * signsWithWords('(+)', ['Este']);
 */
export function signsWithWords(text, words) {
  let next = 0;
  const parts = text.split(/(\([+\-?]\))/).map((part) => {
    if (!/^\([+\-?]\)$/.test(part)) {
      return part.trim()
        ? `<span class="sign-law__operator">${part.trim()}</span>`
        : '';
    }
    const word = words[next] ?? '';
    next += 1;
    return /* HTML */ `<span class="sign-law__part">
      <span class="sign-law__sign">${part}</span>
      <span class="sign-law__word">${word}</span>
    </span>`;
  });
  return `<span class="sign-law">${parts.join('')}</span>`;
}

/**
 * A law of signs with a word under each sign (ADR 0081), e.g. (-) × (-) = (+)
 * with "Oeste", "antes", "Este" below.
 * @param {object} data
 * @param {string[]} data.signs - The three signs, e.g. ['-', '-', '?'].
 * @param {string[]} data.words - The word under each one.
 * @returns {string} HTML.
 */
function signLaw({ signs, words }) {
  const [first, second, result] = signs;
  const law = signsWithWords(`(${first}) × (${second}) = (${result})`, words);
  return `<p class="sign-law__line">${law}</p>`;
}

/**
 * A number line and a mirror standing on 0 (ADR 0083): multiplying by -1 flips
 * the arrow to the other side, as in a mirror. Before the mirror is placed
 * (`placed: false`) the line has only the side of the arrow. Then a glass
 * covers the other side and, as a real mirror, shows in it the rest of the
 * line and the flipped arrow. The numbers stay under the glass, readable.
 * @param {object} line
 * @param {number} line.from - First number, e.g. -5.
 * @param {number} line.to - Last number, e.g. 5.
 * @param {number} line.at - Where the arrow points, e.g. 3.
 * @param {boolean} [line.placed] - False before the mirror is put. Default true.
 * @returns {string} SVG.
 * @example
 * numberLineMirror({ from: -5, to: 5, at: 3 });
 */
function numberLineMirror({ from, to, at, placed = true }) {
  const step = 26;
  const width = (to - from + 2) * step;
  const x = (number) => (number - from + 1) * step;
  const side = at > 0 ? 1 : -1;
  const arrow = (number, kind) =>
    `<path class="${kind}" d="M${x(number)} 30v24m-6 -7l6 7l6 -7" />`;
  // One side of the line, with its marks and numbers
  const half = (sign, kind) => {
    const end = sign > 0 ? width - 4 : 4;
    const marks = [];
    const labels = [];
    for (let n = from; n <= to; n += 1) {
      if (n * sign < 0) continue;
      marks.push(`M${x(n)} 64v12`);
      const text = n > 0 ? `+${n}` : String(n);
      labels.push(
        `<text class="illustration__line-number" x="${x(n)}" y="98">${text}</text>`,
      );
    }
    return `<path class="${kind}" d="M${x(0)} 70H${end}${marks.join('')}" />${labels.join('')}`;
  };
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${width} 106"
      role="img"
      aria-label="${t('illustration.number-line')}"
    >
      ${half(side, 'illustration__line')}
      ${placed ? mirrorGlass(x(0), width, side) : ''}
      ${placed ? half(-side, 'illustration__line-mirrored') : ''}
      ${arrow(at, 'illustration__line-arrow')}
      ${placed ? arrow(-at, 'illustration__line-reflection') : ''}
      ${placed ? mirrorShine(x(0), width, side) : ''}
    </svg>
  `;
}

/**
 * Where the glass of `numberLineMirror` is: from 0 to the end of the line on
 * the side without the arrow.
 * @param {number} zero - x of 0.
 * @param {number} width - Width of the drawing.
 * @param {number} side - Side of the arrow: 1 or -1.
 * @returns {{ left: number, size: number }}
 */
function glassBox(zero, width, side) {
  return side > 0
    ? { left: 4, size: zero - 4 }
    : { left: zero, size: width - 4 - zero };
}

/**
 * The glass of the mirror, under the reflection.
 * @param {number} zero - x of 0.
 * @param {number} width - Width of the drawing.
 * @param {number} side - Side of the arrow: 1 or -1.
 * @returns {string} SVG.
 */
function mirrorGlass(zero, width, side) {
  const { left, size } = glassBox(zero, width, side);
  return /* HTML */ `
    <rect
      class="illustration__mirror-glass"
      x="${left}"
      y="4"
      width="${size}"
      height="78"
      rx="4"
    />
  `;
}

/**
 * The shine and the name of the mirror, over the reflection: that is what
 * makes it look like it is behind glass.
 * @param {number} zero - x of 0.
 * @param {number} width - Width of the drawing.
 * @param {number} side - Side of the arrow: 1 or -1.
 * @returns {string} SVG.
 */
function mirrorShine(zero, width, side) {
  const { left, size } = glassBox(zero, width, side);
  // Near the far end of the glass, leaning away from 0
  const lean = -side;
  const start = side > 0 ? left + 14 : left + size - 14;
  return /* HTML */ `
    <path
      class="illustration__mirror-shine"
      d="M${start} 66l${lean * -28} -48M${start + lean * -16} 66l${lean * -14} -24"
    />
    <text class="illustration__mirror-label" x="${left + size / 2}" y="20">
      ${t('illustration.mirror')}
    </text>
  `;
}

/**
 * Draws a long division of whole numbers as the CNB writes it (ADR 0090):
 * the divisor on the left and the quotient on top.
 * @param {object} data
 * @param {number} data.dividend - e.g. 17.
 * @param {number} data.divisor - e.g. 5.
 * @param {number} [data.pieces] - How many pieces to draw (see
 *   `divisionCells`), to ask about the next one; all by default.
 * @param {boolean} [data.decimals] - True to go on after the point.
 * @returns {string} HTML of the drawing.
 * @example
 * longDivisionDrawing({ dividend: 17, divisor: 5 });
 */
export function longDivisionDrawing({ dividend, divisor, pieces, decimals }) {
  const { cells, columns, quotient, remainder } = divisionCells(
    dividend,
    divisor,
    { shown: pieces, decimals },
  );
  // A drawing still being solved must not read the answer aloud
  const left =
    remainder === 0 ? '' : `, ${t('illustration.remainder')} ${remainder}`;
  const label =
    pieces === undefined
      ? `${dividend} ÷ ${divisor} = ${quotient}${left}`
      : `${dividend} ÷ ${divisor}`;
  return /* HTML */ `
    <div
      class="long-division"
      style="--_columns: ${columns}"
      role="img"
      aria-label="${label}"
    >
      <span class="long-division__bracket"></span>
      ${cells
        .map(
          ({ text, row, column, kind }) =>
            `<span class="long-division__cell long-division__cell--${kind}" style="grid-area: ${row} / ${column}">${text}</span>`,
        )
        .join('')}
    </div>
  `;
}

/**
 * Draws an operation as the notebook writes it with a V (ADR 0096): two
 * lines join the numbers that are operated, and the result goes under the
 * point where they meet.
 * @param {object} data
 * @param {string[]} data.tokens - The pieces of the operation.
 * @param {import('../../progress/js/vee.js').VeeJoin[][]} data.steps - Its steps.
 * @param {number} [data.shown] - How many steps to draw; all by default.
 * @param {boolean} [data.unknown] - True to ask for the last result with "?".
 * @returns {string} HTML of the drawing.
 * @example
 * veeDrawing({ tokens: ['3', '+', '4', '×', '5'], steps: [[{ op: 3, result: '20' }]], shown: 1 });
 */
export function veeDrawing({ tokens, steps, shown, unknown }) {
  const { cells, rows, units } = veeCells(tokens, steps, { shown, unknown });
  // A drawing still being solved must not read the answer aloud
  const isSolved = !unknown && (shown ?? steps.length) === steps.length;
  const last = steps[steps.length - 1]?.[0].result;
  const label = `${tokens.join(' ')}${isSolved && last ? ` = ${last}` : ''}`;
  // The two lines of a V, from the center of each number to the tip
  const lines = ({ width, left, right, tip }) =>
    `<svg class="vee__lines" viewBox="0 0 ${width} 1" preserveAspectRatio="none" aria-hidden="true"><path d="M${left} 0L${tip} 1M${right} 0L${tip} 1"/></svg>`;
  // Each column is as wide as its digits (`units`), so the lines can meet
  const columns = units
    .map((unit) => `calc(${unit} * var(--vee-unit))`)
    .join(' ');
  return /* HTML */ `
    <div
      class="vee"
      style="grid-template-columns: ${columns}; --_pairs: ${(rows - 1) / 2}"
      role="img"
      aria-label="${label}"
    >
      ${cells
        .map(({ text, row, column, span, kind, lines: cellLines }) => {
          // A parenthesis sticks to its number, as it is written
          const side = /^[([]$/.test(text)
            ? ' vee__cell--open'
            : /^[)\]]$/.test(text)
              ? ' vee__cell--close'
              : '';
          return `<span class="vee__cell vee__cell--${kind}${side}" style="grid-area: ${row} / ${column} / auto / span ${span}">${kind === 'vee' ? lines(cellLines) : text}</span>`;
        })
        .join('')}
    </div>
  `;
}

// What each cell of a part bar can show, on a 24 × 32 box
const PEN =
  '<g transform="rotate(35 12 16)"><rect x="9" y="1" width="6" height="7" rx="2"/><path d="M16 3h2v11h-2z"/><path d="M9 9h6v12H9z"/><path d="M9 22h6v3H9z" opacity="0.6"/><path d="M9.5 26h5L12 31z"/></g>';
const PERSON =
  '<circle cx="12" cy="7" r="5"/><path d="M3 31v-9a9 8 0 0 1 18 0v9z"/>';
const CHILD =
  '<circle cx="12" cy="14" r="4"/><path d="M6 31v-6a6 6 0 0 1 12 0v6z"/>';
const PART_ICONS = {
  'blue-pen': PEN,
  'red-pen': PEN,
  adult: PERSON,
  child: CHILD,
  // Ten sticks tied together, and one stick alone
  ten:
    Array.from(
      { length: 10 },
      (_, index) => `<path d="M${2 + index * 2} 3v26h1V3z"/>`,
    ).join('') + '<path d="M1 15h22v3H1z"/>',
  unit: '<path d="M11 3h2v26h-2z"/>',
};

// Points down at a cut of the ribbon
const SCISSORS =
  '<svg class="part-bars__scissors" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="3"/><circle cx="18" cy="5" r="3"/><path d="M8 7l8 15M16 7L8 22"/></svg>';

/**
 * Two parts drawn as bars of equal cells, one under the other (exercise 1.16).
 * "···" stands for the cells a letter does not let us count.
 * @param {{ rows: { cells: string[], caption: string, icon?: string, rest?: boolean }[] }} data -
 *   The rows; `icon` is what each cell shows (a name in PART_ICONS, or
 *   'ribbon'); with `rest`, the last cell is the long part that is left over.
 * @returns {string} HTML of the drawing.
 * @example
 * partBars({ rows: [{ cells: ['4', '4'], caption: '2 azules' }] });
 */
export function partBars({ rows }) {
  const cell = (text, icon, isRest) => {
    const isMore = text === '···';
    const kinds = [
      'part-bars__cell',
      isMore ? 'part-bars__cell--more' : '',
      isRest ? 'part-bars__cell--rest' : '',
      icon ? `part-bars__cell--${icon}` : '',
    ];
    const drawing =
      !isMore && PART_ICONS[icon]
        ? `<svg class="part-bars__icon" viewBox="0 0 24 32" aria-hidden="true">${PART_ICONS[icon]}</svg>`
        : '';
    const cut = icon === 'ribbon' && !isRest ? SCISSORS : '';
    return `<span class="${kinds.filter(Boolean).join(' ')}">${drawing}${text}${cut}</span>`;
  };
  const bars = rows
    .map(
      ({ cells, caption, icon, rest }) => `
        <div class="part-bars__row${icon === 'ribbon' ? ' part-bars__row--ribbon' : ''}">
          <div class="part-bars__cells">
            ${cells.map((text, index) => cell(text, icon, rest && index === cells.length - 1)).join('')}
          </div>
          <p class="part-bars__caption">${caption}</p>
        </div>`,
    )
    .join('');
  return /* HTML */ `<div class="part-bars">${bars}</div>`;
}

/**
 * A whole made of two parts, e.g. the day's salary: pay and bonus (exercise
 * 1.17). The part with `isVariable` holds the letter, and the one with `isNew`
 * the number that took its place: both have the same color.
 * @param {{ title: string, parts: { text: string, label: string, isVariable?: boolean, isNew?: boolean }[], result?: string }} data -
 *   What the whole is, its parts and, once known, its value.
 * @returns {string} HTML of the drawing.
 * @example
 * valueBar({ title: 'Salario', parts: [{ text: '250', label: 'a: pago' }] });
 */
export function valueBar({ title, parts, result }) {
  const cells = parts
    .map(
      ({ text, label, isVariable, isNew }) => `
        <div class="value-bar__part">
          <span class="value-bar__cell${isVariable || isNew ? ' value-bar__cell--variable' : ''}${isNew ? ' value-bar__cell--new' : ''}">${text}</span>
          <span>${label}</span>
        </div>`,
    )
    .join('');
  return /* HTML */ `
    <div class="value-bar">
      <p class="value-bar__title">${title}</p>
      <div class="value-bar__parts">${cells}</div>
      ${result ? `<p class="value-bar__result">${result}</p>` : ''}
    </div>
  `;
}

/**
 * An expression with one spot marked: the letter, or the number that took its
 * place (exercise 1.18).
 * @param {{ title?: string, before: string, slot: string, after?: string, isNew?: boolean, result?: string }} data -
 *   The text before the spot, what is in it and, once known, the value.
 * @returns {string} HTML of the drawing.
 * @example
 * slotExpression({ title: 'Si x = −5', before: '8 − 3 × ', slot: '(−5)', isNew: true });
 */
export function slotExpression({ title, before, slot, after, isNew, result }) {
  return /* HTML */ `
    <div class="value-bar">
      ${title ? `<p class="value-bar__title">${title}</p>` : ''}
      <p class="value-bar__expression">
        ${before}<span
          class="value-bar__slot value-bar__cell--variable${isNew ? ' value-bar__cell--new' : ''}"
          >${slot}</span
        >${after ?? ''}
      </p>
      ${result ? `<p class="value-bar__result">${result}</p>` : ''}
    </div>
  `;
}

/**
 * Two expressions added in vertical form: one column for each kind of term
 * (exercise 2.6 of unit 2).
 * @param {{ title?: string, rows: string[][], result?: string[] }} data - Each
 *   row has the letter term and the number. A '?' is still to be found.
 * @returns {string} HTML of the drawing.
 * @example
 * columnSum({ title: 'En columnas', rows: [['5x', '+ 3'], ['8x', '− 2']] });
 */
export function columnSum({ title, rows, result, headers, steps }) {
  if (steps) return columnSteps({ rows, result, headers, steps });
  const cells = (row) => row.map((text) => `<span>${text}</span>`).join('');
  const [first, second] = rows;
  return /* HTML */ `
    <div class="value-bar">
      ${title ? `<p class="value-bar__title">${title}</p>` : ''}
      <div class="column-sum">
        <span></span>${cells(first)} <span>+)</span>${cells(second)}
        ${
          result
            ? `<span class="column-sum__line"></span><span></span>${cells(result)}`
            : ''
        }
      </div>
    </div>
  `;
}

/**
 * The same sum built one step at a time, as on the board: the first row, the
 * second one and then each column. What is still to come is an empty box.
 * @param {{ rows: string[][], result: string[], headers: string[],
 *   steps: { name: string, title: string,
 *   mark: 'row0' | 'row1' | 'col0' | 'col1', notes: string[],
 *   answer?: string }[] }} data - Four steps, and the name of each column.
 * @returns {string} HTML of the drawing.
 */
function columnSteps({ rows, result, headers, steps }) {
  // `from` is the step that writes the cell
  const cell = (text, from, places, kind = '') => {
    const hidden = from ? ' column-sum__cell--hidden' : '';
    const marked = places.split(' ').includes(steps[0].mark)
      ? ' term-boxes__like'
      : '';
    return `<span class="column-sum__cell${kind}${hidden}${marked}" data-from="${from}" data-places="${places}"><span>${text}</span></span>`;
  };
  const [first, second] = rows;
  const only = (i) => (i ? ' hidden' : '');
  return /* HTML */ `
    <div class="term-boxes term-boxes--card column-steps">
      ${steps
        .map(
          (step, i) =>
            `<div class="column-steps__top"${only(i)}><p class="column-steps__name">${step.name}</p><p class="term-boxes__title">${step.title}</p></div>`,
        )
        .join('')}
      <div class="column-sum column-sum--steps">
        <span></span>
        ${headers.map((text) => `<span class="column-sum__header">${text}</span>`).join('')}
        <span></span>
        ${first.map((text, i) => cell(text, 0, `row0 col${i}`)).join('')}
        <span>+)</span>
        ${second.map((text, i) => cell(text, 1, `row1 col${i}`)).join('')}
        <span class="column-sum__line"></span>
        <span></span>
        ${result.map((text, i) => cell(text, 2 + i, `col${i}`, ' column-sum__cell--result')).join('')}
      </div>
      ${steps
        .map(
          ({ mark, notes, answer }, i) =>
            `<div class="term-boxes__step term-boxes__step--answer" data-mark="${mark}"${only(i)}>${notes.map((note) => `<p class="term-boxes__note">${note}</p>`).join('')}${answer ? `<p class="term-boxes__answer">${answer}</p>` : ''}</div>`,
        )
        .join('')}
    </div>
  `;
}

/**
 * A sum in columns that is being answered: the column in turn is marked and
 * its result is written in the box under it.
 * @param {{ headers: string[], rows: string[][], results: string[],
 *   active: number }} data - The name of each column, the two rows, what goes
 *   under each column, and the column in turn (-1 for none).
 * @returns {string} HTML of the panel.
 */
export function columnPanel({ headers, rows, results, active }) {
  const cell = (text, col, kind = '') =>
    `<span class="column-sum__cell${kind}${col === active ? ' term-boxes__like' : ''}">${text}</span>`;
  const [first, second] = rows;
  return /* HTML */ `
    <div class="column-sum column-sum--steps">
      <span></span>
      ${headers.map((text) => `<span class="column-sum__header">${text}</span>`).join('')}
      <span></span>
      ${first.map((text, col) => cell(text, col)).join('')}
      <span>+)</span>
      ${second.map((text, col) => cell(text, col)).join('')}
      <span class="column-sum__line"></span>
      <span></span>
      ${results.map((text, col) => cell(text, col, ' column-sum__cell--answer')).join('')}
    </div>
  `;
}

/**
 * A fraction with the spot under the line marked (exercise 1.20).
 * @param {{ top: string, slot: string, isNew?: boolean, result?: string }} data -
 *   The number on top, what is under the line and what follows the fraction.
 * @returns {string} HTML of the drawing.
 * @example
 * slotFraction({ top: '15', slot: '−3', result: '= −5' });
 */
export function slotFraction({ top, slot, isNew, result }) {
  return /* HTML */ `
    <div class="value-bar">
      <p class="value-bar__expression value-bar__fraction">
        <span class="value-bar__top">${top}</span>
        <span
          class="value-bar__slot value-bar__cell--variable${isNew ? ' value-bar__cell--new' : ''}"
          >${slot}</span
        >
      </p>
      ${result ? `<p class="value-bar__result">${result}</p>` : ''}
    </div>
  `;
}

/**
 * Piles and holes (ADR 0116): each term is a row of blocks of the size of its
 * letter, piles above the ground if it is positive and holes below it if it
 * is negative. A number alone is a block of height 1. Once solved, a pile and
 * the hole under it fill each other.
 * @param {{ title?: string, terms: { coefficient: number | string, letter: string }[], trayFrom?: number, isMirrored?: boolean, placed?: boolean, equation?: string, isUnnamed?: boolean, isApart?: boolean, isStacked?: boolean, stackName?: string, isSolved?: boolean, showSizes?: boolean, exampleUnits?: number, moved?: number | 'all', result?: string }} data -
 *   The terms in the order of the expression (the coefficient may come as
 *   text from a template; the letter is '' for a number), whether to write the
 *   sides of one block and, once solved, the result. Terms on the same side
 *   show as framed groups until solved; two of the same height join into one.
 *   With `trayFrom` (the parenthesis), the terms from that position on are
 *   drawn apart in a tray; with `isApart`, every term keeps its own frame.
 *   With `isMirrored` (a − in front, ADR 0118), the tray terms come already
 *   reflected: the tray shows them as written and a mirror under it shows the
 *   reflection (`placed: false` before the mirror is put). Tray and mirror go
 *   away on the first move. `isUnnamed` hides the reflected terms.
 *   With `isStacked`, every term is a copy: one row on top of the other, so
 *   the pile gets taller (or the hole deeper), as in a times (ADR 0119).
 *   `stackName` writes the whole pile ("6x") instead of its layers, to ask
 *   how much is in each one (ADR 0120).
 *   `equation` is the step in symbols, shown once the tray is emptied. Each
 *   block says its term (`data-term`), so it can slide to its new place.
 *   `moved` is how many blocks the child has moved (ADR 0117), or 'all'. With
 *   `exampleUnits`, a worked example goes beside the block: that many unit
 *   squares.
 * @returns {string} HTML of the drawing.
 * @example
 * pilesAndHoles({ terms: [{ coefficient: 1, letter: 'x' }, { coefficient: -6, letter: 'x' }] });
 */
export function pilesAndHoles({
  title,
  terms,
  trayFrom,
  isMirrored = false,
  placed = true,
  equation,
  isUnnamed = false,
  isApart = false,
  isStacked = false,
  stackName,
  isSolved = false,
  showSizes = false,
  exampleUnits,
  moved,
  result,
}) {
  const heights = heightGroups(terms, moved ?? 0);
  // Once the blocks move, only what is real stays: no tray and no ghost
  const hasTray = trayFrom !== undefined && !moved && !isSolved;
  const isInTray = (term) => hasTray && term >= trayFrom;
  // The tray as written has no term: only its reflection moves on
  const block = (term, side, isFilled, isKeyed) => {
    if (term === null) return '<span class="piles__slot"></span>';
    const { letter } = terms[term];
    const filled = isFilled ? ' piles__block--filled' : '';
    const key = isKeyed ? ` data-term="${term}"` : '';
    return `<span class="piles__block piles__block--${side} piles__block--${letter || 'one'}${filled}"${key}>${letter || '1'}</span>`;
  };
  const column = (
    pile,
    hole,
    isFilled,
    extraClass = '',
    height = '',
    isKeyed = true,
  ) => `
    <span class="piles__column${extraClass}"${height}>
      ${block(pile, 'pile', isFilled, isKeyed)}${block(hole, 'hole', isFilled, isKeyed)}
    </span>`;
  // One frame for each term still apart, in its place of the expression
  // `sign` −1 draws a tray term as it was before the mirror
  const framed = ({ indices, coefficients, taps }, sign = 1) => {
    const sizes =
      coefficients.length === 2
        ? groupsAfter(coefficients, taps)
        : coefficients;
    const isJoined = sizes.length < coefficients.length;
    return sizes.map((size, position) => {
      const term = indices[position];
      const side = size * sign > 0 ? 'pile' : 'hole';
      const blocks = Array.from({ length: Math.abs(size) }, (_, index) => {
        // Once joined, a small gap still shows the two parts
        const first = Math.abs(coefficients[0]);
        const isSecondPart = isJoined && index === first;
        // A block that already moved is still the second term's
        const source = position === 0 && index >= first ? indices[1] : term;
        return column(
          side === 'pile' ? source : null,
          side === 'hole' ? source : null,
          false,
          isSecondPart ? ' piles__column--apart' : '',
          '',
          sign === 1,
        );
      }).join('');
      // The child still has to say what the two parts make
      const label = isJoined
        ? sumText(coefficients, terms[term].letter)
        : termText(size * sign, terms[term].letter);
      const isHidden = isUnnamed && sign === 1 && isInTray(term);
      const name = isHidden ? '?' : label;
      const html = `<span class="piles__group"><span class="piles__frame">${blocks}</span><span>${name}</span></span>`;
      return { term, html };
    });
  };
  // Piles right above the holes of the same height
  const inColumns = ({ indices, coefficients, taps }) => {
    const toTerm = (position) => (position === null ? null : indices[position]);
    const html = pileColumns(coefficients)
      .map(({ pile, hole, isCancelled }, index) => {
        // The height is written beside the first block, outside the row
        const height =
          showSizes && index === 0
            ? ` data-height="${terms[0].letter || '1'}"`
            : '';
        const isFilled = isCancelled && (isSolved || index < taps);
        return column(toTerm(pile), toTerm(hole), isFilled, '', height);
      })
      .join('');
    // With two heights, each one keeps its blocks together
    return [
      {
        term: indices[0],
        html:
          heights.length === 1
            ? html
            : `<span class="piles__height">${html}</span>`,
      },
    ];
  };
  // Before and right after leaving the tray, nothing cancels yet
  const keepsApart = isApart || hasTray;
  const parts = heights
    .flatMap((height) => {
      const [first, second] = height.coefficients;
      const isSameSide =
        second === undefined
          ? heights.length > 1
          : Math.sign(first) === Math.sign(second);
      return keepsApart || (isSameSide && !isSolved)
        ? framed(height)
        : inColumns(height);
    })
    .sort((one, other) => one.term - other.term);
  const join = (list) => list.map(({ html }) => html).join('');
  const tray = (list) => `<span class="piles__tray">${join(list)}</span>`;
  // The tray as written and, once put, the mirror with its reflection
  const mirrored = () => {
    const written = heights
      .flatMap((height) => framed(height, -1))
      .filter(({ term }) => isInTray(term))
      .sort((one, other) => one.term - other.term);
    const glass = placed
      ? `<span class="piles__mirror">
          <span class="piles__mirror-label">${t('illustration.mirror')}</span>
          <span class="piles__terms">${join(parts.filter(({ term }) => isInTray(term)))}</span>
        </span>`
      : '';
    return `<span class="piles__reflected">${tray(written)}${glass}</span>`;
  };
  // The copies, one row on top of the other. `sign` −1 draws them as they
  // were before the mirror
  const stacked = (sign, isNamed, whole) => {
    const sizes = terms.map(({ coefficient }) => Number(coefficient) * sign);
    const side = sizes[0] > 0 ? 'pile' : 'hole';
    const layers = sizes
      .map((size, term) => {
        const blocks = block(term, side, false, false).repeat(Math.abs(size));
        return `<span class="piles__layer">${blocks}</span>`;
      })
      .join('');
    // "4a + 4a" or "−4a − 4a"
    const name = sizes
      .map((size, term) => termText(size, terms[term].letter))
      .join(' + ')
      .replaceAll('+ −', '− ');
    return `<span class="piles__group"><span class="piles__layers piles__layers--${side}">${layers}</span><span>${isNamed ? (whole ?? name) : '?'}</span></span>`;
  };
  // Two kinds of blocks (exercise 2.11): a stack for each one, over or under
  // the same ground, with its name on the other side of it
  const sidedStacks = (sign, isNamed) => {
    const letters = [...new Set(terms.map(({ letter }) => letter))];
    const sides = letters.map((letter, position) => {
      const copies = terms.filter((term) => term.letter === letter);
      const sizes = copies.map(({ coefficient }) => Number(coefficient) * sign);
      const side = sizes[0] > 0 ? 'pile' : 'hole';
      const first = terms.findIndex((term) => term.letter === letter);
      const layers = sizes
        .map(
          (size) =>
            `<span class="piles__layer">${block(first, side, false, false).repeat(Math.abs(size))}</span>`,
        )
        .join('');
      const name = sizes
        .map((size) => termText(size, letter))
        .join(' + ')
        .replaceAll('+ −', '− ');
      const rows = side === 'pile' ? [1, 2] : [2, 1];
      const column = `grid-column: ${position + 1}; grid-row:`;
      return `<span class="piles__layers piles__layers--${side}" style="${column} ${rows[0]}">${layers}</span>
        <span class="piles__side-name" style="${column} ${rows[1]}">${isNamed ? name : '?'}</span>`;
    });
    return `<span class="piles__sides">${sides.join('')}</span>`;
  };
  const stackedDrawing = () => {
    const isTwoKinds = new Set(terms.map(({ letter }) => letter)).size > 1;
    const draw = isTwoKinds ? sidedStacks : stacked;
    if (!isMirrored) return draw(1, true, stackName);
    const glass = placed
      ? `<span class="piles__mirror">
          <span class="piles__mirror-label">${t('illustration.mirror')}</span>
          ${draw(1, !isUnnamed)}
        </span>`
      : '';
    return `<span class="piles__reflected">${trayList(draw(-1, true, stackName))}${glass}</span>`;
  };
  const trayList = (html) => `<span class="piles__tray">${html}</span>`;
  const drawn = !hasTray
    ? join(parts)
    : `${join(parts.filter(({ term }) => !isInTray(term)))}
        ${
          // The mirror stands for the − sign; only + is written
          isMirrored
            ? mirrored()
            : `<span class="piles__parenthesis">
                <span class="piles__sign">+</span>
                ${tray(parts.filter(({ term }) => isInTray(term)))}
              </span>`
        }`;
  const coefficients = terms.map(({ coefficient }) => Number(coefficient));
  const columns = pileColumns(coefficients);
  // The reflection turns piles into holes, so it needs the room under too
  const hasHoles =
    (isMirrored && hasTray) || columns.some(({ hole }) => hole !== null);
  // The sides of the rectangle: one per block at the base, the letter as the height
  const base = showSizes ? `<p class="piles__base">${columns.length}</p>` : '';
  const drawing = /* HTML */ `
    <div
      class="piles__field"
      role="img"
      aria-label="${t('illustration.piles')}"
    >
      ${isStacked ? stackedDrawing() : drawn}
    </div>
    ${base}
    ${equation && !hasTray ? `<p class="piles__result piles__equation">${equation}</p>` : ''}
    ${result ? `<p class="piles__result">${result}</p>` : ''}
  `;
  const compared = exampleUnits
    ? `<div class="piles__compare">
        <div>${unitSquares(exampleUnits)}</div>
        <div>${drawing}</div>
      </div>`
    : drawing;
  return /* HTML */ `
    <div class="piles${hasHoles ? ' piles--with-holes' : ''}">
      ${title ? `<p class="piles__title">${title}</p>` : ''} ${compared}
    </div>
  `;
}

/**
 * @param {number} coefficient - E.g. −5.
 * @param {string} letter - E.g. 'x'.
 * @returns {string} The term as the book writes it, e.g. "−5x" or "x".
 */
function termText(coefficient, letter) {
  const sign = coefficient < 0 ? '−' : '';
  const size = Math.abs(coefficient);
  return `${sign}${size === 1 && letter ? '' : size}${letter}`;
}

/**
 * @param {number[]} coefficients - The two terms, e.g. [3, 4].
 * @param {string} letter - E.g. 'x'.
 * @returns {string} The sum still to work out, e.g. "3x + 4x = ?".
 */
function sumText([first, second], letter) {
  const sign = second < 0 ? '−' : '+';
  const parts = [
    termText(first, letter),
    sign,
    termText(Math.abs(second), letter),
    '= ?',
  ];
  // No line break inside the expression
  return parts.join(' ').replaceAll(' ', '\u00a0');
}

/**
 * The worked example beside the block x: a rectangle of base 1 made of unit
 * squares that can be counted.
 * @param {number} count - How many squares tall it is.
 * @returns {string} HTML of the example and its multiplication.
 */
function unitSquares(count) {
  const squares = '<span class="piles__square"></span>'.repeat(count);
  return /* HTML */ `
    <div class="piles__field">
      <span class="piles__column" data-height="${count}">
        <span class="piles__stack">${squares}</span
        ><span class="piles__slot"></span>
      </span>
    </div>
    <p class="piles__base">1</p>
    <p class="piles__result">1 × ${count} = ${count}</p>
  `;
}

/**
 * Loaves of bread that are cut in half after a moment, to see how many halves
 * come out (ADR 0121). With reduced motion they are already cut.
 * @param {{ count: number }} data - From 3 to 5 loaves.
 * @returns {string} SVG of the loaves.
 */
export function breadHalves({ count }) {
  const slot = 68; // wider between loaves than between halves
  const half = (side, crust) => `
    <g class="illustration__bread-half illustration__bread-half--${side}">
      <path class="illustration__bread" d="${crust}" />
      <line class="illustration__bread-cut" x1="22" y1="8" x2="22" y2="40" />
    </g>`;
  const loaf =
    half('left', 'M22 8C8 8 0 14 0 22C0 26 2 27 4 28V40H22') +
    half('right', 'M22 8C36 8 44 14 44 22C44 26 42 27 40 28V40H22');
  const loaves = Array.from(
    { length: count },
    (_, i) => `<g transform="translate(${i * slot + 12} 0)">${loaf}</g>`,
  ).join('');
  return /* HTML */ `
    <svg
      class="illustration"
      viewBox="0 0 ${count * slot} 48"
      role="img"
      aria-label="${count} ${t('illustration.bread-halves')}"
    >
      ${loaves}
    </svg>
  `;
}

/**
 * The parts of an expression, one box each, so they can be seen and counted
 * (ADR 0174): terms, or the letters a monomial multiplies.
 * @param {{ title?: string, boxes: string[], captions?: string[], mark?: number | number[], notes?: string[] }} data -
 *   `captions` go under each box, `mark` is the box, or boxes, the text names
 *   (from 0) and `notes` are the rule, under the drawing.
 * @returns {string} HTML of the boxes.
 * @example
 * termBoxes({ boxes: ['6x²', '−5x'], captions: ['1', '2'] });
 */
export function termBoxes({
  title,
  boxes,
  captions,
  mark,
  notes = [],
  steps,
  card,
  after,
}) {
  // In steps the figure is always a card, with each caption inside its box
  const isCard = Boolean(steps) || card;
  const marked = [steps ? steps[0].mark : mark].flat();
  const writeNotes = (lines) =>
    lines.map((line) => `<p class="term-boxes__note">${line}</p>`).join('');
  // In steps, a caption keeps its place until its box is looked at
  const captionOf = (i) => {
    if (!captions) return '';
    const hidden =
      steps && !marked.includes(i) ? ' term-boxes__caption--hidden' : '';
    return `<span class="term-boxes__caption${hidden}">${captions[i]}</span>`;
  };
  const termOf = (box, i) =>
    after?.[i]
      ? `<span><span class="term-boxes__before">${box}</span><span class="term-boxes__after" hidden>${after[i]}</span></span>`
      : `<span>${box}</span>`;
  // A template gives empty boxes for the letters a smaller exponent lacks
  const items = boxes
    .filter(Boolean)
    .map(
      (box, i) => `
        <li class="term-boxes__item">
          <span class="term-boxes__box${marked.includes(i) ? ' term-boxes__box--marked' : ''}">${isCard ? `${termOf(box, i)}${captionOf(i)}` : box}</span>
          ${isCard ? '' : captionOf(i)}
        </li>`,
    )
    .join('');
  return /* HTML */ `
    <div
      class="term-boxes${isCard ? ' term-boxes--card' : ''}${steps ? ' term-boxes--steps' : ''}"
    >
      ${title ? `<p class="term-boxes__title">${title}</p>` : ''}
      ${(steps ?? [])
        .filter((step) => step.title)
        .map(
          (step, i) =>
            `<p class="term-boxes__title term-boxes__title--step"${i ? ' hidden' : ''}>${step.title}</p>`,
        )
        .join('')}
      <ul class="term-boxes__list">
        ${items}
      </ul>
      ${writeNotes(notes)}
      ${(steps ?? [])
        .map(
          (step, i) =>
            `<div class="term-boxes__step${step.answer ? ' term-boxes__step--answer' : ''}" data-mark="${step.mark}"${i ? ' hidden' : ''}>${writeNotes(step.notes)}${step.answer ? `<p class="term-boxes__answer">${step.answer}</p>` : ''}</div>`,
        )
        .join('')}
    </div>
  `;
}

/**
 * Whether a solved example is shown one step at a time, with «Siguiente».
 * @param {{ name: string, steps?: object[] }} drawing
 * @returns {boolean}
 */
export function goesInSteps({ name, steps }) {
  return name === 'worked-steps' || name === 'distribution' || Boolean(steps);
}

/**
 * Where each piece is drawn: the number before the parenthesis, `3(3x + 4y)`,
 * or a fraction behind it, `(12x − 8y) × (−¼)`. The arcs start at the number.
 */
const DISTRIBUTION = {
  before: {
    height: 80,
    factorBox: { x: 24, width: 32, height: 34 },
    terms: [
      { x: 108, width: 52, arc: 'M40 36 Q74 2 106 30' },
      { x: 200, width: 52, arc: 'M40 36 Q120 -12 198 30' },
    ],
    tip: (x) => `M${x} 34 L${x - 11} 29 L${x - 3} 22 Z`,
    symbols: [
      [66, '('],
      [154, '+'],
      [238, ')'],
    ],
  },
  behind: {
    height: 96,
    factorBox: { x: 184, width: 80, height: 52 },
    terms: [
      { x: 50, width: 64, arc: 'M224 36 Q140 -16 54 30' },
      { x: 120, width: 64, arc: 'M224 36 Q175 2 124 30' },
    ],
    tip: (x) => `M${x} 34 L${x + 11} 29 L${x + 3} 22 Z`,
    symbols: [
      [10, '('],
      [160, ')'],
      [174, '×'],
    ],
  },
};

/** A letter of a term, curved and in its colour, inside an SVG text. */
const svgTerm = (term) =>
  term.replace(
    /<i>(.*?)<\/i>/g,
    '<tspan class="distribution__letter">$1</tspan>',
  );

/**
 * The number that multiplies: `3`, or a fraction like `(−1/3)`. Without a sign
 * the fraction has no parenthesis, `× 3/4`, as in the book.
 */
const svgFactor = (factor, bottom, top, sign) => {
  if (!bottom) return `<text x="40" y="62">${factor}</text>`;
  const open = sign ? `<text x="204" y="62">(${sign}</text>` : '';
  const close = sign ? '<text x="252" y="62">)</text>' : '';
  return `${open}
    <text x="230" y="50">${top}</text>
    <path class="distribution__bar" d="M220 56 H240" />
    <text x="230" y="78">${bottom}</text>
    ${close}`;
};

/**
 * A number that multiplies each term of a parenthesis, one term a step: an arrow
 * shows which, and each row appears with its step.
 * @param {{ factor?: string, bottom?: string, top?: string, sign?: string,
 *   note: string, result: string, terms: { term: string, times: string,
 *   product: string, why?: string[] }[] }} data - Two
 *   terms; `times` is «3 × 3x» and `product` is «9x». With `bottom` the number
 *   is a fraction behind the parenthesis, −1/bottom unless `top` and `sign`
 *   say otherwise (`sign: ''` for a positive one); without it, `factor`,
 *   before. `why` explains a product, only while its step is the current one.
 * @returns {string} HTML with one card for each step; `showNextStep` moves on.
 */
export function distribution({
  factor,
  bottom,
  top = '1',
  sign = '−',
  note,
  result,
  terms,
}) {
  const card = (step) => {
    const layout = DISTRIBUTION[bottom ? 'behind' : 'before'];
    const isEnd = step === terms.length;
    const marked = (i) => isEnd || i === step;
    const box = ({ x, width, height = 34 }) =>
      `<rect class="distribution__box" x="${x}" y="${bottom ? 32 : 38}" width="${width}" height="${height}" rx="8" />`;
    const drawing = terms
      .map(({ term }, i) => {
        const { x, width, arc } = layout.terms[i];
        const arrow = marked(i)
          ? `<path class="distribution__arc" d="${arc}" /><path class="distribution__tip" d="${layout.tip(x)}" />`
          : '';
        const mark = marked(i)
          ? box({ x: x - width / 2, width, height: bottom ? 40 : 34 })
          : '';
        return `${mark}${arrow}<text x="${x}" y="62">${svgTerm(term)}</text>`;
      })
      .join('');
    const row = (label, text, isNow, why = []) =>
      `<li class="distribution__row${isNow ? ' distribution__row--now' : ''}"><span class="distribution__label">${label}</span><span>${text}</span>${isNow ? why.map((line) => `<span class="distribution__why">${line}</span>`).join('') : ''}</li>`;
    return /* HTML */ `
      <div class="distribution__step" ${step ? 'hidden' : ''}>
        <p class="distribution__head">
          <span class="distribution__chip"
            >${t('illustration.step')} ${step + 1} ${t('illustration.of')}
            ${terms.length + 1}</span
          >
          <span>${note}</span>
        </p>
        <svg
          class="distribution__expression"
          viewBox="0 0 270 ${layout.height}"
          role="img"
        >
          ${box(layout.factorBox)}${drawing}${svgFactor(factor, bottom, top, sign)}
          ${layout.symbols
            .map(([x, symbol]) => `<text x="${x}" y="62">${symbol}</text>`)
            .join('')}
        </svg>
        <ul class="distribution__rows">
          ${terms
            .slice(0, step + 1)
            .map(({ times, product, why }, i) =>
              row(
                `${t('illustration.step')} ${i + 1}`,
                `${times}\u00a0=\u00a0${product}`,
                i === step,
                why,
              ),
            )
            .join('')}
          ${isEnd ? row(t('illustration.result'), result, true) : ''}
        </ul>
      </div>
    `;
  };
  const cards = Array.from({ length: terms.length + 1 }, (_, step) =>
    card(step),
  );
  return `<div class="distribution">${cards.join('')}</div>`;
}

/**
 * @param {Element} figure - A `distribution`.
 * @returns {boolean} True when there is still something to see.
 */
function showNextDistribution(figure) {
  const steps = [...figure.querySelectorAll('.distribution__step')];
  const next = steps.findIndex((step) => !step.hasAttribute('hidden')) + 1;
  steps[next - 1].setAttribute('hidden', '');
  steps[next].removeAttribute('hidden');
  return next < steps.length - 1;
}

/**
 * Solved examples as numbered steps, one card each (ADR 0174). Only the first
 * step of the first example shows: `showNextStep` uncovers the rest, so little
 * is read at once.
 * @param {{ expression?: string, steps?: object[], examples?: object[] }} data -
 *   One example (`expression` and `steps`) or several in `examples`. A step
 *   has a `title`, `lines` (expressions) and a `note`; what it talks about goes
 *   in `.worked-steps__like`. With `isFocus`, the step being read is framed.
 * @returns {string} HTML of the examples.
 * @example
 * workedSteps({ expression: '7m − 2m', steps: [{ title: 'Resta', lines: ['5m'] }] });
 */
export function workedSteps(data) {
  if (data.isPaged) return pagedSteps(data);
  const step = ({ title, lines, note }, index) => `
    <li class="worked-steps__step"${index ? ' hidden' : ''}>
      <p class="worked-steps__title">${title}</p>
      ${lines.map((line) => `<p class="worked-steps__line">${line}</p>`).join('')}
      ${note ? `<p class="worked-steps__note">${note}</p>` : ''}
    </li>`;
  return (data.examples ?? [data])
    .map(
      ({ expression, steps }, index) => /* HTML */ `
        <div
          class="worked-steps${data.isFocus ? ' worked-steps--focus' : ''}"
          ${index ? ' hidden' : ''}
        >
          ${expression ? `<p class="worked-steps__expression">${expression}</p>` : ''}
          <ol class="worked-steps__list">
            ${steps.map(step).join('')}
          </ol>
        </div>
      `,
    )
    .join('');
}

/**
 * One step per page (exercise 1.11): the step before goes away, so only one is
 * read at a time. Each page has the expression as it is now, with what the
 * step looks at marked. On top, «Lo que ya hiciste»: the `done` of each step
 * before, a few words each, so the page says where it comes from.
 * @param {{ steps: object[], isFocus?: boolean }} data - A step may also have
 *   a `badge` next to its title («15 ÷ 5 = 3») and a `result` under it.
 * @returns {string} HTML of the example.
 */
function pagedSteps({ steps, isFocus }) {
  /** The steps before this page, one short tag each, numbered as they were. */
  const done = (index) => {
    const tags = steps
      .slice(0, index)
      .map(
        (step, number) => /* HTML */ `
          <li class="worked-steps__done-tag">
            <span class="worked-steps__done-number">${number + 1}</span>
            ${step.done}
          </li>
        `,
      )
      .join('');
    return /* HTML */ `
      <div class="worked-steps__done">
        <p class="worked-steps__done-title">${t('worked-example.done')}</p>
        <ol class="worked-steps__done-list">
          ${tags}
        </ol>
      </div>
    `;
  };
  const page = (
    { expression, title, badge, lines, note, result },
    index,
  ) => /* HTML */ `
    <li class="worked-steps__page" ${index ? ' hidden' : ''}>
      <p class="worked-steps__count">
        ${t('worked-example.step')} ${index + 1} ${t('practice.of')}
        ${steps.length}
      </p>
      ${index ? done(index) : ''}
      <p class="worked-steps__expression">${expression}</p>
      <div class="worked-steps__step">
        <p class="worked-steps__head">
          <span class="worked-steps__title">${title}</span>
          ${badge ? `<span class="worked-steps__badge">${badge}</span>` : ''}
        </p>
        <div class="worked-steps__box">
          ${lines.map((line) => `<p class="worked-steps__line">${line}</p>`).join('')}
        </div>
        ${note ? `<p class="worked-steps__note">${note}</p>` : ''}
      </div>
      ${result ? `<p class="worked-steps__result">${result}</p>` : ''}
    </li>
  `;
  return /* HTML */ `
    <div
      class="worked-steps worked-steps--paged${isFocus ? ' worked-steps--focus' : ''}"
    >
      <ol class="worked-steps__list">
        ${steps.map(page).join('')}
      </ol>
    </div>
  `;
}

/**
 * The next page of `pagedSteps` takes the place of the one before.
 * @param {Element} example
 * @returns {boolean} True when there is still something to see.
 */
function showNextPage(example) {
  const pages = [...example.querySelectorAll('.worked-steps__page')];
  const next = pages.findIndex((page) => !page.hasAttribute('hidden')) + 1;
  pages[next - 1].setAttribute('hidden', '');
  pages[next].removeAttribute('hidden');
  return next < pages.length - 1;
}

/**
 * Looks at the next box: it gets marked, its caption shows and its note takes
 * the place of the one before.
 * @param {Element} figure - A `term-boxes` drawn in steps.
 * @returns {boolean} True when there is still something to see.
 */
function showNextBox(figure) {
  const steps = [...figure.querySelectorAll('.term-boxes__step')];
  const next = steps.findIndex((step) => !step.hasAttribute('hidden')) + 1;
  steps[next - 1].setAttribute('hidden', '');
  steps[next].removeAttribute('hidden');
  const titles = figure.querySelectorAll('.term-boxes__title--step');
  if (titles.length) {
    titles[next - 1].setAttribute('hidden', '');
    titles[next].removeAttribute('hidden');
  }
  const marked = steps[next].getAttribute('data-mark').split(',').map(Number);
  figure.querySelectorAll('.term-boxes__box').forEach((box, i) => {
    const isMarked = marked.includes(i);
    box.classList.toggle('term-boxes__box--marked', isMarked);
    if (!isMarked) return;
    box
      .querySelector('.term-boxes__caption')
      ?.classList.remove('term-boxes__caption--hidden');
    box.querySelector('.term-boxes__before')?.setAttribute('hidden', '');
    box.querySelector('.term-boxes__after')?.removeAttribute('hidden');
  });
  return next < steps.length - 1;
}

/**
 * Writes the next part of a column sum and marks what it talks about.
 * @param {Element} figure - A column sum drawn in steps.
 * @returns {boolean} True when there is still something to see.
 */
function showNextColumn(figure) {
  const steps = [...figure.querySelectorAll('.term-boxes__step')];
  const next = steps.findIndex((step) => !step.hasAttribute('hidden')) + 1;
  const titles = figure.querySelectorAll('.column-steps__top');
  [steps, titles].forEach((list) => {
    list[next - 1].setAttribute('hidden', '');
    list[next].removeAttribute('hidden');
  });
  const mark = steps[next].getAttribute('data-mark');
  figure.querySelectorAll('.column-sum__cell').forEach((cell) => {
    if (Number(cell.getAttribute('data-from')) <= next) {
      cell.classList.remove('column-sum__cell--hidden');
    }
    const places = cell.getAttribute('data-places').split(' ');
    cell.classList.toggle('term-boxes__like', places.includes(mark));
  });
  return next < steps.length - 1;
}

/**
 * Uncovers the next step; after the last one, the next example takes the place
 * of this one.
 * @param {ParentNode} root - Where the examples are.
 * @returns {boolean} True when there is still something to see.
 */
export function showNextStep(root) {
  const boxes = root.querySelector('.term-boxes--steps');
  if (boxes) return showNextBox(boxes);
  const distributed = root.querySelector('.distribution');
  if (distributed) return showNextDistribution(distributed);
  const columns = root.querySelector('.column-steps');
  if (columns) return showNextColumn(columns);
  let example = root.querySelector('.worked-steps:not([hidden])');
  if (example.matches('.worked-steps--paged')) return showNextPage(example);
  const step = example.querySelector('.worked-steps__step[hidden]');
  if (step) {
    step.removeAttribute('hidden');
  } else if (example.nextElementSibling?.matches('.worked-steps')) {
    example.setAttribute('hidden', '');
    example = example.nextElementSibling;
    example.removeAttribute('hidden');
  }
  return Boolean(
    example.querySelector('.worked-steps__step[hidden]') ||
    example.nextElementSibling?.matches('.worked-steps'),
  );
}

/**
 * The expression does not change, only the number that goes in (exercise 1.17).
 * @param {{ headers: string[], rows: string[][] }} data - The two columns.
 * @returns {string} HTML of the table.
 * @example
 * valueTable({ headers: ['a', 'a + 150'], rows: [['200', '350']] });
 */
export function valueTable({ headers, rows }) {
  return notebookTable(t('illustration.value-table'), { headers, rows });
}

/**
 * A balance with pieces on each pan: the figure of a task, and the board of the
 * balance practice. `tilt` is -1 (left heavier), 0 or 1 (right heavier).
 * @param {{ left: string[], right: string[], tilt?: number, change?: number[], groups?: number | number[], animated?: boolean }} balance - The
 *   pieces on each pan, written as they show ('x', '1'), and the net change of
 *   each pan: the last pieces added are marked, and each one taken away leaves
 *   a dotted ghost where it was. With `groups`, each x has its own box and the
 *   ones are shared in that many equal boxes (3x = 9: three boxes of three);
 *   a pair `[left, right]` gives each pan its own count. With `animated`, the
 *   boxes part as the drawing appears.
 * @returns {string} HTML of the drawing.
 * @example
 * balanceDrawing({ left: ['x', '1'], right: ['1', '1', '1', '1'] });
 */
/**
 * The pieces of a pan in equal boxes, as many as `count`: each x alone, or the
 * ones shared out. A box grows in columns of three.
 * @param {string[]} list - The pieces.
 * @param {number} centre - Where the pan is.
 * @param {number} count - How many boxes.
 * @returns {string} SVG of the boxes with their pieces.
 */
function groupedPieces(list, centre, count) {
  if (count === 0 || list.length === 0) return '';
  const size = 14;
  const step = size + 2;
  const pad = 3;
  const space = 4;
  const per = Math.ceil(list.length / count);
  const rows = Math.min(per, 3);
  const width = Math.ceil(per / 3) * step - 2 + 2 * pad;
  const total = count * width + (count - 1) * space;
  return Array.from({ length: count }, (_, g) => {
    const left = centre - total / 2 + g * (width + space);
    const top = 71 - (rows - 1) * step - size - pad;
    const box = `<rect class="scale__group" x="${left}" y="${top}" width="${width}" height="${(rows - 1) * step + size + 2 * pad}" rx="6" />`;
    const pieces = list
      .slice(g * per, (g + 1) * per)
      .map((text, i) => {
        const x = left + pad + Math.floor(i / 3) * step;
        const y = 71 - size - (i % 3) * step;
        const kind = text === 'x' ? ' scale__piece--x' : '';
        return `<rect class="scale__piece scale__piece--grouped${kind}" x="${x}" y="${y}" width="${size}" height="${size}" rx="3" /><text class="scale__text scale__text--small" x="${x + size / 2}" y="${y + 11}">${text}</text>`;
      })
      .join('');
    // When it is shared out, each box starts this far back, with the pieces
    // all together, and then moves apart (like the loaves, ADR 0121)
    const from = -(g - (count - 1) / 2) * (2 * pad + space - 2);
    return `<g class="scale__share" style="--_from: ${from}px">${box}${pieces}</g>`;
  }).join('');
}

export function balanceDrawing({
  left,
  right,
  tilt = 0,
  change = [0, 0],
  groups = 0,
  animated = false,
}) {
  // One number shares out both pans alike; a pair gives each pan its own
  const [leftGroups, rightGroups] = Array.isArray(groups)
    ? groups
    : [groups, groups];
  // The pieces sit on the tray, four to a row, growing upwards
  const pieces = (list, centre, added) => {
    // Pieces and ghosts share the same grid of places
    const place = (i) => ({
      x: centre - 36 + (i % 4) * 19,
      y: 54 - Math.floor(i / 4) * 19,
    });
    const drawn = list.map((text, i) => {
      const { x, y } = place(i);
      const kind = text === 'x' ? ' scale__piece--x' : '';
      const isNew = added > 0 && i >= list.length - added;
      const fresh = isNew ? ' scale__piece--new' : '';
      return `<rect class="scale__piece${kind}${fresh}" x="${x}" y="${y}" width="17" height="17" rx="3" /><text class="scale__text${isNew ? ' scale__text--new' : ''}" x="${x + 8.5}" y="${y + 12.5}">${text}</text>`;
    });
    const ghosts = Array.from({ length: Math.max(0, -added) }, (_, i) => {
      const { x, y } = place(list.length + i);
      return `<rect class="scale__ghost" x="${x}" y="${y}" width="17" height="17" rx="3" />`;
    });
    return [...drawn, ...ghosts].join('');
  };
  // The tray rests on an end of the beam: no strings, so it takes little height
  // Boxes need a wider tray
  const isGrouped = Boolean(leftGroups || rightGroups);
  const half = isGrouped ? 48 : 42;
  const pan = (side, centre, list, added, count) => `
    <g class="scale__pan scale__pan--${side}">
      <path class="scale__tray" d="M${centre - half} 72H${centre + half}l-8 8H${centre - half + 8}Z" />
      ${count === undefined ? pieces(list, centre, added) : groupedPieces(list, centre, count)}
    </g>`;
  const state = tilt === 0 ? 'level' : 'uneven';
  return /* HTML */ `
    <div
      class="scale${animated ? ' scale--sharing' : ''}"
      data-state="${state}"
      style="--tilt: ${tilt}"
    >
      <svg class="scale__drawing" viewBox="0 0 240 100" aria-hidden="true">
        <path class="scale__stand" d="M120 72V92M94 94H146" />
        <line class="scale__beam" x1="60" y1="72" x2="180" y2="72" />
        ${pan('left', 60, left, change[0], isGrouped ? leftGroups : undefined)}
        ${pan('right', 180, right, change[1], isGrouped ? rightGroups : undefined)}
        <circle class="scale__pivot" cx="120" cy="72" r="6" />
      </svg>
    </div>
  `;
}

/**
 * The two steps of solving `times x = ones` on a balance, one under the other:
 * all the x against all the ones, and then one x against its share. Each x and
 * each share is in its own box (exercise 1.3 of unit 3).
 * @param {{ times: number, ones: number }} equation - How many x and how many ones.
 * @returns {string} HTML of the drawing.
 * @example
 * balanceSteps({ times: 3, ones: 9 }); // 3x = 9, then x = 3
 */
export function balanceSteps({ times, ones }) {
  const many = (text, count) => Array.from({ length: count }, () => text);
  const steps = [
    {
      label: t('illustration.step-1'),
      left: many('x', times),
      right: many('1', ones),
      groups: times,
    },
    {
      label: t('illustration.step-2'),
      left: ['x'],
      right: many('1', ones / times),
      groups: 1,
    },
  ];
  return steps
    .map(
      ({ label, left, right, groups }) => /* HTML */ `
        <figure class="scale-step">
          <figcaption class="scale-step__label">${label}</figcaption>
          ${balanceDrawing({ left, right, groups })}
        </figure>
      `,
    )
    .join('');
}

/**
 * Each illustration named in the lesson files and how to draw it.
 * The minutes match the worked example text.
 */
/**
 * A segment with a point on it, as the notebook draws the data: the whole
 * below, the known part above and «?» on the part to find. The middle point
 * goes where the lengths say.
 * @param {{ points: string[], whole: number, known: number }} data - The
 *   three letters in order; `known` is the right part.
 * @returns {string} SVG.
 */
function segmentPartsFigure({
  places,
  points,
  whole,
  known,
  isMidpoint = false,
  ...more
}) {
  if (places) return segmentPointsFigure({ places, whole, ...more });
  const [a, b, c] = points;
  const middle = 220 - (200 * known) / whole;
  // The midpoint: its length on both halves, with the same tick mark, and the
  // whole is what we look for
  const left = isMidpoint ? known : '?';
  const total = isMidpoint ? '?' : whole;
  const ticks = isMidpoint ? 'M70 32v16M170 32v16' : '';
  return /* HTML */ `
    <svg
      class="illustration illustration--segment"
      viewBox="0 0 240 110"
      role="img"
      aria-label="${
        isMidpoint
          ? `${a}${b} = ${known}, ${b}${c} = ${known}, ${a}${c} = ?`
          : `${a}${c} = ${whole}, ${b}${c} = ${known}`
      }"
    >
      <path d="M20 40H220M20 72v16M220 72v16M20 80H220${ticks}" />
      <circle cx="20" cy="40" r="4" />
      <circle cx="${middle}" cy="40" r="4" />
      <circle cx="220" cy="40" r="4" />
      <text x="${(20 + middle) / 2}" y="22">${left}</text>
      <text x="${(middle + 220) / 2}" y="22">${known}</text>
      <text x="20" y="64">${a}</text>
      <text x="${middle}" y="64">${b}</text>
      <text x="220" y="64">${c}</text>
      <text x="120" y="104">${total}</text>
    </svg>
  `;
}

/** Where the segment with several points is drawn, and its braces. */
const SEGMENT = { line: 50, above: 42, below: 84, row: 34, curl: 5 };

/**
 * A curly brace from x1 to x2, as the book draws a length. `base` is the
 * side next to the segment; the tip points away from it.
 * @param {number} x1 - Where it starts.
 * @param {number} x2 - Where it ends.
 * @param {number} base - Height of its two ends.
 * @param {1 | -1} way - 1 points down, -1 points up.
 * @returns {string} SVG path.
 */
function brace(x1, x2, base, way) {
  // A short part gets small curls, so the brace still fits
  const curl = Math.min(SEGMENT.curl, (x2 - x1) / 4);
  const middle = (x1 + x2) / 2;
  const down = way * curl;
  return `<path class="illustration__brace" d="M${x1} ${base}q0 ${down} ${curl} ${down}H${middle - curl}q${curl} 0 ${curl} ${down}q0 ${-down} ${curl} ${-down}H${x2 - curl}q${curl} 0 ${curl} ${-down}" />`;
}

/**
 * A segment with several points, each at its real distance from the first,
 * as in the book: a brace with its length over each part. Under the
 * segment go other segments (a side, or the two halves) and then the whole.
 * @param {object} data
 * @param {[string, number][]} data.places - Letter and distance of each
 *   point, in order; the first and last are the ends.
 * @param {number} [data.hidden] - The part with «?» instead of its length.
 * @param {boolean} [data.whole] - True to put the whole under it.
 * @param {[number, number][]} [data.braces] - Other segments under it, by
 *   the places of their ends.
 * @param {number} [data.halved] - The place of the midpoint: both halves get
 *   the same tick mark, and their length under them.
 * @returns {string} SVG.
 */
function segmentPointsFigure({ places, hidden, whole, braces = [], halved }) {
  const last = places.length - 1;
  const xOf = (place) => 20 + (200 * places[place][1]) / places[last][1];
  const name = ([from, to]) => places[from][0] + places[to][0];
  const size = ([from, to]) => places[to][1] - places[from][1];
  const parts = places.slice(1).map((_, index) => [index, index + 1]);
  const halves =
    halved === undefined
      ? []
      : [
          [0, halved],
          [halved, last],
        ];
  // Under the segment, by rows: the halves or other segments, then the whole
  const rows = [[...halves, ...braces], whole ? [[0, last]] : []].filter(
    (row) => row.length,
  );
  const said = (segment, text) => `${name(segment)} = ${text}`;
  const drawn = [];
  const labels = [];
  parts.forEach((part, index) => {
    const text = index === hidden ? '?' : size(part);
    const [x1, x2] = part.map(xOf);
    drawn.push(
      brace(x1, x2, SEGMENT.above, -1),
      `<text x="${(x1 + x2) / 2}" y="24">${text}</text>`,
    );
    labels.push(said(part, text));
  });
  rows.forEach((row, index) => {
    const base = SEGMENT.below + index * SEGMENT.row;
    for (const segment of row) {
      const [x1, x2] = segment.map(xOf);
      drawn.push(
        brace(x1, x2, base, 1),
        `<text x="${(x1 + x2) / 2}" y="${base + 26}">${size(segment)}</text>`,
      );
      labels.push(said(segment, size(segment)));
    }
  });
  // The same tick mark in the middle of each half: they measure the same
  const ticks = halves.map((half) => {
    const x = (xOf(half[0]) + xOf(half[1])) / 2;
    return `<path class="illustration__tick" d="M${x} ${SEGMENT.line - 7}v14" />`;
  });
  const points = places.map((_, place) => {
    const x = xOf(place);
    return `<circle cx="${x}" cy="${SEGMENT.line}" r="4" /><text x="${x}" y="${SEGMENT.line + 24}">${places[place][0]}</text>`;
  });
  const height = SEGMENT.below + rows.length * SEGMENT.row;
  return /* HTML */ `
    <svg
      class="illustration illustration--segment"
      viewBox="0 0 240 ${height}"
      role="img"
      aria-label="${labels.join(', ')}"
    >
      <path d="M20 ${SEGMENT.line}H220" />
      ${ticks.join('')} ${points.join('')} ${drawn.join('')}
    </svg>
  `;
}

/**
 * A segment with points between its ends, only their letters, as in the book
 * (class 72, exercise 5). The points are evenly spaced, so the middle one of
 * three is the midpoint.
 * @param {{ points: string[] }} data - The letters, in order.
 * @returns {string} SVG.
 */
function segmentLettersFigure({ points }) {
  const last = points.length - 1;
  const dots = points.map((letter, index) => {
    const x = 20 + (200 * index) / last;
    return `<circle cx="${x}" cy="20" r="4" /><text x="${x}" y="44">${letter}</text>`;
  });
  return /* HTML */ `
    <svg
      class="illustration illustration--segment"
      viewBox="0 0 240 56"
      role="img"
      aria-label="${points.join(', ')}"
    >
      <path d="M20 20H220" />
      ${dots.join('')}
    </svg>
  `;
}

/**
 * A plane, drawn as a parallelogram with its letter inside, as in the book.
 * @returns {string} SVG.
 */
function planeFigure() {
  return /* HTML */ `
    <svg
      class="illustration illustration--segment"
      viewBox="0 0 240 120"
      role="img"
      aria-label="Un paralelogramo con la letra P"
    >
      <path d="M60 20H220L180 100H20Z" />
      <text x="175" y="46">P</text>
    </svg>
  `;
}

/**
 * Loose points with their names, as the book draws them to ask whether they
 * are collinear. No line: drawing it is what the student has to do.
 * @param {{ points: [string, number, number][] }} data - Name, x and y of each
 *   one, in a 240 × 120 drawing.
 * @returns {string} SVG.
 */
export function loosePoints({ points }) {
  const dots = points.map(
    ([name, x, y]) =>
      `<circle cx="${x}" cy="${y}" r="4" /><text x="${x}" y="${y - 10}">${name}</text>`,
  );
  return /* HTML */ `
    <svg
      class="illustration illustration--segment"
      viewBox="0 0 240 120"
      role="img"
      aria-label="Puntos ${points.map(([name]) => name).join(', ')}"
    >
      ${dots.join('')}
    </svg>
  `;
}

/** A point at `radius` from `centre`, in the direction `degrees` (counter-clockwise, as in maths). */
function polar(centre, radius, degrees) {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: Math.round((centre.x + radius * Math.cos(radians)) * 10) / 10,
    y: Math.round((centre.y - radius * Math.sin(radians)) * 10) / 10,
  };
}

/** The arc that marks an angle: from the direction `from` to `from + size`. */
function angleArc(centre, radius, from, size, tone) {
  const start = polar(centre, radius, from);
  const end = polar(centre, radius, from + size);
  const toned = tone ? ` illustration__arc--${tone}` : '';
  return `<path class="illustration__arc${toned}" d="M${start.x} ${start.y} A${radius} ${radius} 0 0 0 ${end.x} ${end.y}" />`;
}

/** The coloured slice behind an arc: `tone` says if the angle is given or asked. */
function angleWedge(centre, radius, from, size, tone) {
  const start = polar(centre, radius, from);
  const end = polar(centre, radius, from + size);
  return `<path class="illustration__wedge illustration__wedge--${tone}" d="M${centre.x} ${centre.y} L${start.x} ${start.y} A${radius} ${radius} 0 0 0 ${end.x} ${end.y} Z" />`;
}

/**
 * The label of an angle, centred on its bisector. With a `tone`, a number
 * (it ends in °) sits in a rounded pill of that color; a letter does not.
 */
function angleLabel(centre, radius, middle, text, tone) {
  const { x, y } = polar(centre, radius, middle);
  const width = text.length * 6 + 8;
  const pill =
    tone && text.endsWith('°')
      ? `<rect class="illustration__pill illustration__pill--${tone}" x="${x - width / 2}" y="${y - 8}" width="${width}" height="16" rx="8" />`
      : '';
  return `${pill}<text x="${x}" y="${y}">${text}</text>`;
}

/** Drawing of one angle: the vertex, the length of its sides and the letters. */
const ANGLE = { vertex: { x: 120, y: 95 }, side: 70, letters: 84, name: 14 };

/**
 * One angle with its arc and its three letters, as in the book. The arc
 * is a square corner when the angle is right. Without `label`, no number is
 * written: the pupil has to measure it.
 * @param {{ letters?: [string, string, string], degrees: number, slant?: number, label?: string, marked?: boolean }} data
 *   - The letters are the end of the first side, the vertex and the end of
 *   the second side. `degrees` is above 0 and at most 180; `slant` is where
 *   the first side points (0 is to the right), and `slant + degrees` must
 *   not go over 180. A label needs at least 25° of room. With `marked`,
 *   a dot shows the vertex: the pupil sees where the sides meet.
 * @returns {string} SVG.
 * @example
 * angleFigure({ letters: ['P', 'Q', 'R'], degrees: 40, slant: 20, label: 'x' });
 */
export function angleFigure({
  letters = [],
  degrees,
  slant = 0,
  label,
  marked,
}) {
  const [first, vertex, second] = letters;
  const { vertex: centre } = ANGLE;
  const end = slant + degrees;
  const middle = slant + degrees / 2;
  // With a small angle the two end letters would touch: open them a little
  const spread = Math.max(0, (15 - degrees) / 2);
  const point = (radius, direction) => polar(centre, radius, direction);
  const [a, b] = [point(ANGLE.side, slant), point(ANGLE.side, end)];
  const mark =
    degrees === 90
      ? (() => {
          const [c, d] = [point(14, slant), point(14, end)];
          return `<path class="illustration__square" d="M${c.x} ${c.y} L${c.x + d.x - centre.x} ${c.y + d.y - centre.y} L${d.x} ${d.y}" />`;
        })()
      : angleArc(centre, 24, slant, degrees);
  const text = (name, { x, y }) => `<text x="${x}" y="${y}">${name}</text>`;
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle"
      viewBox="0 0 240 120"
      role="img"
      aria-label="Ángulo ${letters.join('') || label || ''}"
    >
      <path
        class="illustration__line"
        d="M${a.x} ${a.y} L${centre.x} ${centre.y} L${b.x} ${b.y}"
      />
      ${mark}
      ${marked ? `<circle class="illustration__vertex" cx="${centre.x}" cy="${centre.y}" r="5" />` : ''}
      ${letters.length ? text(first, point(ANGLE.letters, slant - spread)) : ''}
      ${letters.length ? text(vertex, point(ANGLE.name, middle + 180)) : ''}
      ${letters.length ? text(second, point(ANGLE.letters, end + spread)) : ''}
      ${label ? angleLabel(centre, 44, middle, label) : ''}
    </svg>
  `;
}

/**
 * A line with a point on it, as the book draws it for a perpendicular (class
 * 78): the line's letter past its right end and the point's letter under it.
 * With `outside` (class 79, exercise 3.2) the point is above the line; with
 * `both` (class 80) there are two drawings, a) above and b) below.
 * @param {{ line: string, point: string, outside?: boolean, both?: boolean }} data - The two
 *   letters, and whether the point is off the line.
 * @returns {string} SVG.
 * @example
 * linePointFigure({ line: 'm', point: 'F' });
 */
export function linePointFigure({
  line,
  point,
  outside = false,
  both = false,
}) {
  if (both) {
    // Class 80: a) the point above the line, b) below it
    return /* HTML */ `
      <svg
        class="illustration illustration--segment illustration--angle"
        viewBox="0 0 260 110"
        role="img"
        aria-label="Dos casos: a) ${point} arriba de la recta ${line}; b) ${point} abajo"
      >
        <text x="12" y="14">a)</text>
        <path class="illustration__line" d="M10 80 L100 80" />
        <circle class="illustration__vertex" cx="45" cy="30" r="5" />
        <text x="63" y="34">${point}</text>
        <text x="112" y="80">${line}</text>
        <text x="146" y="14">b)</text>
        <path class="illustration__line" d="M144 45 L234 45" />
        <circle class="illustration__vertex" cx="180" cy="90" r="5" />
        <text x="198" y="94">${point}</text>
        <text x="248" y="45">${line}</text>
      </svg>
    `;
  }
  if (outside) {
    return /* HTML */ `
      <svg
        class="illustration illustration--segment illustration--angle"
        viewBox="0 0 240 100"
        role="img"
        aria-label="Recta ${line} y el punto ${point} fuera de ella"
      >
        <path class="illustration__line" d="M20 78 L205 78" />
        <circle class="illustration__vertex" cx="85" cy="18" r="5" />
        <text x="104" y="24">${point}</text>
        <text x="221" y="78">${line}</text>
      </svg>
    `;
  }
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle"
      viewBox="0 0 240 60"
      role="img"
      aria-label="Recta ${line} con el punto ${point}"
    >
      <path class="illustration__line" d="M20 25 L205 25" />
      <circle class="illustration__vertex" cx="112" cy="25" r="5" />
      <text x="112" y="44">${point}</text>
      <text x="221" y="25">${line}</text>
    </svg>
  `;
}

/**
 * A triangle with its three letters, as in the book (class 79, exercise 3.3):
 * the first one above, then left and right below.
 * @param {{ letters: [string, string, string] }} data
 * @returns {string} SVG.
 * @example
 * triangleFigure({ letters: ['A', 'B', 'C'] });
 */
export function triangleFigure({ letters }) {
  const [top, left, right] = letters;
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle"
      viewBox="0 0 240 130"
      role="img"
      aria-label="Triángulo ${letters.join('')}"
    >
      <path class="illustration__line" d="M90 22 L45 105 L195 105 Z" />
      <text x="90" y="12">${top}</text>
      <text x="28" y="112">${left}</text>
      <text x="212" y="112">${right}</text>
    </svg>
  `;
}

/**
 * Three loose points with their letters, as in the book (class 79, exercise
 * 3.4): the first one lower right, then top and lower left.
 * @param {{ letters: [string, string, string] }} data
 * @returns {string} SVG.
 * @example
 * threePointsFigure({ letters: ['A', 'B', 'C'] });
 */
export function threePointsFigure({ letters }) {
  const [right, top, left] = letters;
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle"
      viewBox="0 0 240 110"
      role="img"
      aria-label="Puntos ${letters.join(', ')}"
    >
      <circle class="illustration__vertex" cx="210" cy="93" r="4" />
      <circle class="illustration__vertex" cx="118" cy="25" r="4" />
      <circle class="illustration__vertex" cx="32" cy="76" r="4" />
      <text x="218" y="78">${right}</text>
      <text x="118" y="11">${top}</text>
      <text x="24" y="62">${left}</text>
    </svg>
  `;
}

/**
 * Two angles side by side that share a side: together they make a square
 * corner (90°) or a straight line (180°). One carries its number, the other
 * is marked `x`. The pupil sees why they add up to 90 or 180.
 * @param {{ given: number, total: 90 | 180, label: string }} data - `given`
 *   is the angle with its number, `label` what is written on it.
 * @returns {string} SVG.
 * @example
 * anglePairFigure({ given: 35, total: 90, label: '35°' });
 */
export function anglePairFigure({ given, total, label }) {
  const { vertex: centre } = ANGLE;
  const point = (radius, direction) => polar(centre, radius, direction);
  // A small angle has no room inside: its number goes out beyond the sides
  const text = (from, size, name) => {
    const radius = size < 25 ? 84 : 44;
    const { x, y } = point(radius, from + size / 2);
    return `<text x="${x}" y="${y}">${name}</text>`;
  };
  const side = (direction) => {
    const end = point(ANGLE.side, direction);
    return `M${centre.x} ${centre.y} L${end.x} ${end.y}`;
  };
  const corner = (() => {
    if (total !== 90) return '';
    const [c, d] = [point(14, 0), point(14, 90)];
    return `<path class="illustration__square" d="M${c.x} ${c.y} L${c.x + d.x - centre.x} ${c.y + d.y - centre.y} L${d.x} ${d.y}" />`;
  })();
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle"
      viewBox="0 0 240 120"
      role="img"
      aria-label="Dos ángulos juntos que forman ${total === 90 ? 'una esquina de escuadra' : 'una línea recta'}"
    >
      <path
        class="illustration__line"
        d="${side(0)} ${side(given)} ${side(total)}"
      />
      ${corner} ${angleArc(centre, 24, 0, given)}
      ${angleArc(centre, 32, given, total - given)} ${text(0, given, label)}
      ${text(given, total - given, 'x')}
    </svg>
  `;
}

/**
 * The size, in degrees, of each angle made by lines crossing at one point,
 * going counter-clockwise from the lowest side. Opposite angles come equal:
 * the first half repeats in the second.
 * @param {number[]} slants - Where each line points, from 0 up to (not
 *   including) 180, all different. There are two or three lines.
 * @returns {number[]}
 * @example
 * crossingSectors([20, 100]); // [80, 100, 80, 100]
 */
export function crossingSectors(slants) {
  const valid = slants.every((slant) => slant >= 0 && slant < 180);
  if (!valid || new Set(slants).size !== slants.length || slants.length < 2) {
    throw new RangeError(
      `Slants must be 2 or more different, from 0 to 179: ${slants}`,
    );
  }
  const sides = rayDirections(slants);
  return sides.map(
    (side, index) => (sides[index + 1] ?? sides[0] + 360) - side,
  );
}

/** The direction of every ray of the crossing lines, in order. */
function rayDirections(slants) {
  return slants.flatMap((slant) => [slant, slant + 180]).sort((a, b) => a - b);
}

/** Drawing of crossing lines: the centre and how long each line is, each way. */
const CROSSING = {
  centre: { x: 80, y: 60 },
  half: 58,
  label: 40,
  arc: 16,
  // The arc of a given or asked angle is wider than the faint circle
  toneArc: 24,
};

/**
 * Two or three lines crossing at a point, with some of their angles marked.
 * @param {{ slants: number[], marks?: [number, string, ('given' | 'asked')?][] }} data - `marks` are
 *   a number of angle (as `crossingSectors` counts them) and what to write in
 *   it. Angles of 40° or more fit a number; smaller ones, a letter. A third
 *   value, `'given'` or `'asked'`, fills the angle with that color.
 * @returns {string} SVG.
 * @example
 * crossingLines({ slants: [20, 100], marks: [[0, '80°'], [2, 'x']] });
 */
export function crossingLines({ slants, marks = [] }) {
  const sizes = crossingSectors(slants);
  const sides = rayDirections(slants);
  const { centre, half } = CROSSING;
  const lines = slants.map((slant) => {
    const [a, b] = [
      polar(centre, half, slant),
      polar(centre, half, slant + 180),
    ];
    return `<path class="illustration__line" d="M${a.x} ${a.y} L${b.x} ${b.y}" />`;
  });
  // A faint circle at the centre, where the angles meet; only needed when an
  // angle has no color of its own, a given and an asked one are enough alone
  const circle = marks.some(([, , tone]) => !tone)
    ? `<circle class="illustration__centre" cx="${centre.x}" cy="${centre.y}" r="${CROSSING.arc}" />`
    : '';
  const marked = marks.map(([sector, text, tone]) => {
    if (!Number.isInteger(sector) || !sizes[sector]) {
      throw new RangeError(`There is no angle ${sector} in ${slants}`);
    }
    const middle = sides[sector] + sizes[sector] / 2;
    const radius = tone ? CROSSING.toneArc : CROSSING.arc;
    return (
      angleArc(centre, radius, sides[sector], sizes[sector], tone) +
      angleLabel(centre, CROSSING.label, middle, text, tone)
    );
  });
  // The colored fills go first: over the lines they would hide half of their width
  const wedges = marks.map(([sector, , tone]) =>
    tone
      ? angleWedge(centre, CROSSING.toneArc, sides[sector], sizes[sector], tone)
      : '',
  );
  return /* HTML */ `
    <svg
      class="illustration illustration--segment illustration--angle illustration--crossing"
      viewBox="0 0 160 120"
      role="img"
      aria-label="${slants.length} rectas que se cruzan"
    >
      ${wedges.join('')} ${lines.join('')} ${circle} ${marked.join('')}
    </svg>
  `;
}

/** One square of the grid, in the drawing's units. */
const GRID_SQUARE = 16;

/**
 * A grid with segments on it, to compare lengths by counting squares (class
 * 72, example 2.6). The grid has 17 × 15 crossings, as `placeSegments` uses.
 * @param {{ segments: { name: string, from: { x: number, y: number }, to: { x: number, y: number } }[] }} data
 *   - Each segment's letters and ends, in squares from the bottom-left corner.
 * @returns {string} SVG.
 */
function gridSegments({ segments }) {
  const across = 16;
  const up = 14;
  const pad = 8;
  const px = (x) => pad + x * GRID_SQUARE;
  const py = (y) => pad + (up - y) * GRID_SQUARE;
  const lines = [];
  for (let x = 0; x <= across; x += 1) {
    lines.push(
      `<path class="illustration__grid" d="M${px(x)} ${py(0)}V${py(up)}" />`,
    );
  }
  for (let y = 0; y <= up; y += 1) {
    lines.push(
      `<path class="illustration__grid" d="M${px(0)} ${py(y)}H${px(across)}" />`,
    );
  }
  const drawn = segments.map(({ name, from, to }) => {
    const slanted = from.x !== to.x && from.y !== to.y;
    const upright = from.x === to.x;
    // The letters go beside the segment, never on top of it
    const labelX = (px(from.x) + px(to.x)) / 2 + (upright || slanted ? 12 : 0);
    const labelY = (py(from.y) + py(to.y)) / 2 + (upright || slanted ? 4 : -8);
    return `<path class="illustration__segment" d="M${px(from.x)} ${py(from.y)}L${px(to.x)} ${py(to.y)}" /><circle cx="${px(from.x)}" cy="${py(from.y)}" r="3" /><circle cx="${px(to.x)}" cy="${py(to.y)}" r="3" /><text x="${labelX}" y="${labelY}">${name}</text>`;
  });
  const names = segments.map(({ name }) => name).join(', ');
  return /* HTML */ `
    <svg
      class="illustration illustration--grid"
      viewBox="0 0 ${px(across) + pad} ${py(0) + pad}"
      role="img"
      aria-label="Cuadrícula con los segmentos ${names}"
    >
      ${lines.join('')} ${drawn.join('')}
    </svg>
  `;
}

const drawings = {
  'grid-segments': (data) => gridSegments(data),
  'loose-points': (data) => loosePoints(data),
  angle: (data) => angleFigure(data),
  'angle-pair': (data) => anglePairFigure(data),
  'line-point': (data) => linePointFigure(data),
  triangle: (data) => triangleFigure(data),
  'three-points': (data) => threePointsFigure(data),
  'crossing-lines': (data) => crossingLines(data),
  balance: (data) => balanceDrawing(data),
  'balance-steps': (data) => balanceSteps(data),
  notebook: ({ title, lines }) => notebook(title, lines),
  'clocks-before-after': () => clockRow([-20, 0, 15]),
  plane: () => planeFigure(),
  'segment-parts': (data) => segmentPartsFigure(data),
  'segment-letters': (data) => segmentLettersFigure(data),
  'dot-array': (data) => dotArray(data),
  'reference-bars': (data) => referenceBars(data),
  'seat-tables': (data) => seatTables(data),
  'part-bars': (data) => partBars(data),
  'value-bar': (data) => valueBar(data),
  'term-boxes': (data) => termBoxes(data),
  distribution: (data) => distribution(data),
  'worked-steps': (data) => workedSteps(data),
  'slot-expression': (data) => slotExpression(data),
  'column-sum': (data) => columnSum(data),
  'slot-fraction': (data) => slotFraction(data),
  'value-table': (data) => valueTable(data),
  'piles-and-holes': (data) => pilesAndHoles(data),
  'price-table': (data) => priceTable(data),
  'regular-polygon': (data) => regularPolygon(data),
  'rectangular-box': (data) => rectangularBox(data),
  'long-division': (data) => longDivisionDrawing(data),
  'nested-sets': (data) => nestedSets(data),
  'bread-halves': (data) => breadHalves(data),
  'number-line-arrows': (data) => numberLineArrows(data ?? EXAMPLE_LINE),
  'number-line-jumps': (data) => numberLineJumps(data),
  'number-line-mirror': (data) => numberLineMirror(data),
  'number-line-sides': (data) => numberLineSides(data),
  'sign-law': (data) => signLaw(data),
  vee: (data) => veeDrawing(data),
  'number-line-points': (data) => numberLinePoints(data),
};

/**
 * Draws an illustration, as the lesson files call it: by its name, or by its
 * name and data.
 * @param {string | { name: string, [data: string]: any }} value - e.g.
 * 'clocks-before-after'.
 * @returns {string} HTML of the drawing, or empty if it is not drawn yet.
 * @example
 * illustration('clocks-before-after');
 * illustration({ name: 'number-line-arrows', from: -5, to: 5, arrows: [{ at: -2 }] });
 */
export function illustration(value) {
  if (typeof value === 'string') return drawings[value]?.() ?? '';
  return drawings[value.name]?.(value) ?? '';
}
