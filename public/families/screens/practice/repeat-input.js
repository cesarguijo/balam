/**
 * @file Drawing a repeat question by tapping (ADR 0080): each tap is one
 * minute: forward it draws one arrow, back in time it goes over one. The options show after
 * the last one.
 */

import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { tapLine } from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * Draws the line before any tap, the counter and the button.
 * @param {PracticeQuestion} question - One with `taps`.
 * @returns {string} HTML.
 */
export function drawRepeat(question) {
  const line = /** @type {any} */ (question.illustration);
  return /* HTML */ `
    <div class="repeat-answer">
      <div class="repeat-answer__line">${illustration(tapLine(line, 0))}</div>
      <p class="repeat-answer__count" aria-live="polite">
        ${countText(0, question.taps)}
      </p>
      <p class="number-answer__spoken" aria-live="polite"></p>
      <button class="flat-button repeat-answer__tap" type="button">
        ${t(line.rewind ? 'practice.rewind' : 'practice.forward')}
      </button>
    </div>
  `;
}

/**
 * @param {number} done - Taps so far.
 * @param {number} total - Taps needed.
 * @returns {string} E.g. "1 de 3 minutos".
 */
function countText(done, total) {
  return `${done} ${t('practice.of')} ${total} ${t('illustration.minutes')}`;
}

/**
 * Makes the button of `drawRepeat` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 */
export function listenRepeat(app, question) {
  const box = app.querySelector('.repeat-answer__line');
  const count = app.querySelector('.repeat-answer__count');
  const spoken = app.querySelector(
    '.repeat-answer__count + .number-answer__spoken',
  );
  const button = app.querySelector('.repeat-answer__tap');
  const options = app.querySelector('.practice__options');
  if (!box || !count || !spoken || !options) return;
  if (!(button instanceof HTMLButtonElement)) return;
  const line = /** @type {any} */ (question.illustration);
  const total = question.taps ?? 0;
  let done = 0;

  button.addEventListener('click', () => {
    done += 1;
    const shown = tapLine(line, done);
    box.innerHTML = illustration({ ...shown, isGrowing: true });
    count.textContent = countText(done, total);
    // Where the walk is now, or where it was
    const place = line.jumps[0] * (line.rewind ? -done : done);
    spoken.textContent = `${t('practice.arrow-at')} ${place}`;
    if (done === total) {
      button.remove();
      options.removeAttribute('hidden');
      return;
    }
    // Waits and beats again: `none` and a reflow restart the animation
    button.style.animation = 'none';
    void button.offsetWidth;
    button.style.animation = '';
  });
}
