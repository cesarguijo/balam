/**
 * @file The answer on a number line (ADR 0064): the point starts at 0, moves by
 * touching the line or with ◀ ▶, and is checked with "Comprobar".
 */

import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { markAt, movePoint } from '../../../progress/js/number-line.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * The line with the child's point, before checking.
 * @param {any} line - The question's illustration.
 * @param {number} at - Where the point is.
 * @returns {string} SVG of the line.
 */
function drawMovingPoint(line, at) {
  return illustration({ ...line, points: [{ at, kind: 'chosen' }] });
}

/**
 * Draws the number line of a question. Once answered it cannot move, and after
 * a mistake it shows both points: the child's and the right one.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The number checked, or empty before.
 * @returns {string} HTML.
 */
export function drawNumberLine(question, chosen) {
  const line = /** @type {any} */ (question.illustration);

  if (chosen === '') {
    return /* HTML */ `
      <div class="number-answer">
        <div class="number-answer__line">${drawMovingPoint(line, 0)}</div>
        <p class="number-answer__spoken" aria-live="polite"></p>
        <div class="number-answer__moves">
          <button
            class="icon-button icon-button--outline ripple"
            type="button"
            data-jumps="-1"
            aria-label="${t('practice.move-left')}"
          >
            ${icon('chevron-left')}
          </button>
          <button
            class="icon-button icon-button--outline ripple"
            type="button"
            data-jumps="1"
            aria-label="${t('practice.move-right')}"
          >
            ${icon('chevron-right')}
          </button>
        </div>
        <button class="flat-button number-answer__check" type="button">
          ${t('practice.check')}
        </button>
      </div>
    `;
  }

  const right = { at: question.answer, kind: 'right' };
  if (chosen === question.answer) {
    return illustration({ ...line, points: [right] });
  }
  return /* HTML */ `
    <div class="number-answer">
      ${illustration({ ...line, points: [right, { at: chosen, kind: 'chosen' }] })}
      <ul class="number-answer__legend">
        <li class="number-answer__key number-answer__key--chosen">
          ${t('practice.your-point')}
        </li>
        <li class="number-answer__key number-answer__key--right">
          ${t('practice.right-point')}
        </li>
      </ul>
    </div>
  `;
}

/**
 * Makes the line of `drawNumberLine` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(at: number) => void} onCheck - Called by "Comprobar".
 */
export function listenNumberLine(app, question, onCheck) {
  const box = app.querySelector('.number-answer__line');
  const spoken = app.querySelector('.number-answer__spoken');
  if (!box || !spoken) return;
  const line = /** @type {any} */ (question.illustration);
  let at = 0;

  /** Redraws only the line, so the rest of the screen stays still. */
  function moveTo(next) {
    at = next;
    box.innerHTML = drawMovingPoint(line, at);
    // For screen readers only: on screen the number would give the answer away
    spoken.textContent = `${t('practice.point-at')} ${at}`;
  }

  box.addEventListener('click', (event) => {
    const { left, width } = box.getBoundingClientRect();
    const { clientX } = /** @type {MouseEvent} */ (event);
    moveTo(markAt((clientX - left) / width, line));
  });
  app.querySelectorAll('[data-jumps]').forEach((button) => {
    const jumps = Number(button.getAttribute('data-jumps'));
    button.addEventListener('click', () => moveTo(movePoint(at, jumps, line)));
  });
  app
    .querySelector('.number-answer__check')
    ?.addEventListener('click', () => onCheck(at));
}
