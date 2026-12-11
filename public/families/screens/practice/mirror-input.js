/**
 * @file Putting the mirror by a tap (ADR 0083): the line shows only the arrow.
 * The button puts the mirror on 0, the flipped arrow shows and then the
 * options show.
 */

import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { mirrorLine } from '../../../progress/js/practice.js';
import { redraw } from './slide-blocks.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * Draws the line with only the arrow, and the button.
 * @param {PracticeQuestion} question - One with `mirror`.
 * @returns {string} HTML.
 */
export function drawMirror(question) {
  const line = /** @type {any} */ (question.illustration);
  return /* HTML */ `
    <div class="repeat-answer">
      <div class="repeat-answer__line">
        ${illustration(mirrorLine(line, false))}
      </div>
      <button class="flat-button repeat-answer__tap" type="button">
        ${t('practice.put-mirror')}
      </button>
    </div>
  `;
}

/**
 * Makes the button of `drawMirror` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 */
export function listenMirror(app, question) {
  const box = app.querySelector('.repeat-answer__line');
  const button = app.querySelector('.repeat-answer__tap');
  const options = app.querySelector('.practice__options');
  if (!box || !options) return;
  if (!(button instanceof HTMLButtonElement)) return;
  const line = /** @type {any} */ (question.illustration);

  button.addEventListener('click', () => {
    // The mirror of the piles fades in; the one on 0 just shows (ADR 0083)
    redraw(box, illustration(mirrorLine(line, true)));
    button.remove();
    options.removeAttribute('hidden');
  });
}
