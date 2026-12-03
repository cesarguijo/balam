/**
 * @file Illustrations: small drawings that explain an idea in a practice
 * question. Drawn in code so they use the design tokens. No text inside:
 * the screen writes the labels.
 */

import { t } from '../../js/i18n/i18n.js';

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

  return /* HTML */ `<ul class="clock-row">${clocks.join('')}</ul>`;
}

/**
 * Each illustration named in the lesson files and how to draw it.
 * The minutes match the worked example text.
 */
const drawings = {
  'clocks-before-after': () => clockRow([-20, 0, 15]),
};

/**
 * Draws the illustration with the given name, as the lesson files call it.
 * @param {string} name Name of the illustration, such as
 * 'clocks-before-after'.
 * @returns {string} HTML of the drawing, or empty if it is not drawn yet.
 * @example
 * illustration('clocks-before-after');
 */
export function illustration(name) {
  const draw = drawings[name];
  if (!draw) return '';
  return draw();
}
