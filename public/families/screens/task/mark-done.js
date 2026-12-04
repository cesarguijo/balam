/**
 * @file The "Ana terminó esta tarea" button (ADR 0019). It is shown wherever the
 * task or its correction is shown: the task screen and the end of the
 * practice.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { markClassDone } from '../../js/child-task.js';

/**
 * Draws the button and the place for its error message.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @param {object} [options]
 * @param {string} [options.variant] - `secondary` on the task screen, where
 *   help comes first; `default-primary` at the end of the practice, where it
 *   is the only thing left to do.
 * @param {boolean} [options.isFix] - True when the task needs fixing: the
 *   button says "Ana corrigió la tarea".
 * @returns {string} HTML of the button.
 */
export function drawMarkDone(
  student,
  { variant = 'secondary', isFix = false } = {},
) {
  const text = t(isFix ? 'mark-done.button-fix' : 'mark-done.button');
  return /* HTML */ `
    <div class="mark-done">
      <balam-button
        text="${student} ${text}"
        variant="${variant}"
        icon="clipboard-check"
        loading-text="${t('mark-done.saving')}"
      ></balam-button>
      <p class="mark-done__error" role="alert" hidden></p>
    </div>
  `;
}

/**
 * Saves the class as done when the family taps the button, then goes back
 * to the path, where the next task is shown. If it fails, the button comes
 * back and a message says why.
 * @param {HTMLElement} container - Where `drawMarkDone` was drawn.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class of the task, e.g. `'g7-c003'`.
 */
export function listenMarkDone(container, childId, classId) {
  const button = container.querySelector('.mark-done balam-button');
  const message = container.querySelector('.mark-done__error');
  if (!(button instanceof BalamButton) || !(message instanceof HTMLElement)) {
    return;
  }

  button.addEventListener('click', async () => {
    if (button.loading) return;
    button.loading = true;
    message.hidden = true;
    try {
      await markClassDone(childId, classId);
      location.hash = '#/progress';
    } catch (error) {
      // The screen only says "it failed"; the console keeps the real cause
      console.warn(error.cause ?? error);
      message.textContent = t(
        error.type === 'offline' ? 'mark-done.offline' : 'mark-done.error',
      );
      message.hidden = false;
      button.loading = false;
    }
  });
}
