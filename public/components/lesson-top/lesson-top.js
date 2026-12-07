/**
 * @file Top of a lesson step (practice and notebook): close, a progress bar,
 * a button at the end and "Aprendan juntos" with where the family is.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/**
 * Draws the top.
 * @param {object} top
 * @param {string} top.close - Route of the X, e.g. "#/path?child=ana-123".
 * @param {number} top.value - How much of the bar is full.
 * @param {number} top.max - What a full bar is.
 * @param {string} top.status - On the right, e.g. "Pregunta 1 de 3".
 * @param {string} top.end - HTML at the end of the bar: the bulb or a check.
 * @param {boolean} [top.done] - `true` paints it green: the practice is over.
 * @returns {string} HTML of the top.
 */
export function lessonTop({ close, value, max, status, end, done = false }) {
  return /* HTML */ `
    <header class="lesson-top ${done ? 'lesson-top--done' : ''}">
      <div class="lesson-top__row">
        <a
          class="icon-button icon-button--outline ripple"
          href="${close}"
          aria-label="${t('lesson-top.close')}"
        >
          ${icon('x')}
        </a>
        <progress
          class="lesson-top__bar"
          value="${value}"
          max="${max}"
          aria-label="${t('practice.steps')}"
        ></progress>
        ${end}
      </div>
      <div class="lesson-top__row lesson-top__words">
        <p class="lesson-top__together">
          ${icon('eye')} ${t('lesson-top.together')}
        </p>
        <p class="lesson-top__status">${status}</p>
      </div>
    </header>
  `;
}
