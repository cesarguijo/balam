/**
 * @file Moving blocks before answering (ADR 0117): each tap moves one block,
 * and the options show once there is nothing left to move.
 */

import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { heightGroups } from '../../../progress/js/piles.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * @param {PracticeQuestion} question - One with `move`.
 * @returns {number} The taps it needs.
 */
function tapsNeeded(question) {
  const { terms } = /** @type {any} */ (question.illustration);
  return heightGroups(terms, 'all').reduce((sum, { taps }) => sum + taps, 0);
}

/**
 * @param {number} done - Taps so far.
 * @param {number} total - Taps needed.
 * @returns {string} E.g. "1 de 3 bloques movidos".
 */
function countText(done, total) {
  return `${t('practice.moved')}: ${done} ${t('practice.of')} ${total}`;
}

/**
 * Draws the blocks before any tap, the counter and the button.
 * @param {PracticeQuestion} question - One with `move`.
 * @returns {string} HTML.
 */
export function drawMove(question) {
  return /* HTML */ `
    <div class="repeat-answer">
      <div class="repeat-answer__line">
        ${illustration(question.illustration ?? '')}
      </div>
      <p class="repeat-answer__count" aria-live="polite">
        ${countText(0, tapsNeeded(question))}
      </p>
      <button class="flat-button repeat-answer__tap" type="button">
        ${t('practice.move-block')}
      </button>
    </div>
  `;
}

/**
 * Makes the button of `drawMove` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 */
export function listenMove(app, question) {
  const box = app.querySelector('.repeat-answer__line');
  const count = app.querySelector('.repeat-answer__count');
  const button = app.querySelector('.repeat-answer__tap');
  const options = app.querySelector('.practice__options');
  if (!box || !count || !options) return;
  if (!(button instanceof HTMLButtonElement)) return;
  const drawing = /** @type {any} */ (question.illustration);
  const total = tapsNeeded(question);
  let done = 0;

  button.addEventListener('click', () => {
    done += 1;
    // After the last tap the title says what happened
    const { title } = /** @type {any} */ (
      done === total ? question.answeredIllustration : drawing
    );
    box.innerHTML = illustration({ ...drawing, title, moved: done });
    count.textContent = countText(done, total);
    if (done === total) {
      button.remove();
      options.removeAttribute('hidden');
      return;
    }
    // It stays still after the first tap: the child already found it
    button.style.animation = 'none';
  });
}
