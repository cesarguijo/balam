/**
 * @file The answer by flipping signs (ADR 0073): each operation and each number
 * is a button; a tap changes + to - and back. "Comprobar" sends the sum.
 */

import { t } from '../../../js/i18n/es.js';
import { opposite, writeSum } from '../../../progress/js/flip.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * Draws the sum to change. Once answered, the sum the child left, locked. What
 * differs from the sum as given is colored.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The sum checked, or empty before.
 * @returns {string} HTML.
 */
export function drawFlip(question, chosen) {
  const given = writeSum(/** @type {any} */ (question.flip)).split(' ');
  const isAnswered = chosen !== '';
  const parts = isAnswered ? String(chosen).split(' ') : given;
  // Numbers are in the even places, operations in the odd ones
  const buttons = parts.map((text, i) => {
    const kind = i % 2 === 0 ? 'number' : 'operation';
    const changed = text === given[i] ? '' : 'flip-answer__part--changed';
    return `<button class="flip-answer__part flip-answer__part--${kind} ${changed}" type="button" data-kind="${kind}" data-index="${Math.floor(i / 2)}" aria-label="${t(`practice.flip-${kind}`)} ${text}" ${isAnswered ? 'disabled' : ''}>${text}</button>`;
  });
  return /* HTML */ `
    <p class="flip-answer__title">${t('practice.flip-yours')}</p>
    <div class="flip-answer">${buttons.join('')}</div>
    ${isAnswered ? '' : `<button class="flat-button flip-answer__check" type="button">${t('practice.check')}</button>`}
  `;
}

/**
 * Makes `drawFlip` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(sum: string) => void} onCheck - Called with the sum, e.g. "(+4) + (-6)".
 */
export function listenFlip(app, question, onCheck) {
  const { sizes, signs, operations } = /** @type {any} */ (question.flip);
  // Copies: "try again" starts from the sum as given
  const now = { sizes, signs: [...signs], operations: [...operations] };

  app.querySelectorAll('.flip-answer__part').forEach((part) => {
    if (!(part instanceof HTMLButtonElement)) return;
    part.addEventListener('click', () => {
      const index = Number(part.dataset.index);
      const isNumber = part.dataset.kind === 'number';
      const list = isNumber ? now.signs : now.operations;
      list[index] = opposite(list[index]);
      const text = isNumber ? `(${list[index]}${sizes[index]})` : list[index];
      const label = t(
        isNumber ? 'practice.flip-number' : 'practice.flip-operation',
      );
      part.textContent = text;
      // Colored while it differs from the sum as given
      const given = isNumber ? signs : operations;
      part.classList.toggle(
        'flip-answer__part--changed',
        list[index] !== given[index],
      );
      part.setAttribute('aria-label', `${label} ${text}`);
    });
  });

  app
    .querySelector('.flip-answer__check')
    ?.addEventListener('click', () => onCheck(writeSum(now)));
}
