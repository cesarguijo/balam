/**
 * @file Callout component: a box with a short tip, or the feedback after an
 * answer. Style-only (no Custom Element).
 */

import { icon } from '../../js/icons.js';

/** The icon that goes with each tone. */
const iconNames = {
  neutral: 'bulb',
  success: 'circle-check',
  retry: 'refresh',
};

/**
 * Draws a callout with an icon and a short text.
 * @param {string} text What the callout says. Short, about the task, not the
 * person.
 * @param {'neutral'|'success'|'retry'} [tone] `neutral` is a tip, `success`
 * follows a right answer and `retry` follows a wrong one (calm, not red).
 * @returns {string} HTML of the callout.
 * @example
 * callout(t('practice.tip'));
 * callout(t('practice.wrong'), 'retry');
 */
export function callout(text, tone = 'neutral') {
  return /* HTML */ `
    <div class="callout callout--${tone}">
      ${icon(iconNames[tone], { className: 'callout__icon' })}
      <p class="callout__text">${text}</p>
    </div>
  `;
}
