/**
 * @file The answer by moving terms across the equals sign (ADR 0132): the
 * child taps a term, chooses the sign it arrives with, and "Comprobar" sends
 * the equation. The app never picks the sign.
 */

import { t } from '../../../js/i18n/es.js';
import {
  bodyOf,
  moveTerm,
  startTranspose,
  termsOf,
  termText,
  writeEquation,
} from '../../../progress/js/transpose.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 * @typedef {import('../../../progress/js/transpose.js').Term} Term
 */

/**
 * One side of the equation, each term a button of 48 px.
 * @param {Term[]} terms - The equation now.
 * @param {'left' | 'right'} side - Which side.
 * @param {string} picked - The id of the term waiting for its sign, or empty.
 * @returns {string} HTML.
 */
function drawSide(terms, side, picked) {
  return termsOf(terms, side)
    .map((term, i) => {
      const text = termText(term, i === 0);
      const classes = [
        'transpose__term',
        term.moved ? 'transpose__term--moved' : '',
        term.id === picked ? 'transpose__term--picked' : '',
      ].join(' ');
      const label = t(
        term.moved ? 'practice.transpose-back' : 'practice.transpose-tap',
      );
      return `<button class="${classes}" type="button" data-id="${term.id}" aria-label="${label} ${text}">${text}</button>`;
    })
    .join('');
}

/**
 * The equation as buttons, with the two signs to choose from when a term is
 * waiting for them.
 * @param {Term[]} terms - The equation now.
 * @param {string} picked - The id of the term waiting for its sign, or empty.
 * @returns {string} HTML.
 */
function drawEquation(terms, picked) {
  const term = terms.find(({ id }) => id === picked);
  const signs = term
    ? `
      <p class="transpose__title">${t('practice.transpose-arrives')}</p>
      <div class="transpose__signs">
        ${['+', '−']
          .map(
            (sign) =>
              `<button class="transpose__sign" type="button" data-sign="${sign}">${sign}${bodyOf(term)}</button>`,
          )
          .join('')}
      </div>`
    : '';
  return `
    <div class="transpose__equation">
      ${drawSide(terms, 'left', picked)}
      <span class="transpose__equals" aria-hidden="true">=</span>
      ${drawSide(terms, 'right', picked)}
    </div>
    ${signs}
  `;
}

/**
 * Draws the equation to move. Once answered, the equation the child left.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The equation checked, or empty before.
 * @returns {string} HTML.
 */
export function drawTranspose(question, chosen) {
  if (chosen !== '') {
    return `
      <p class="transpose__title">${t('practice.transpose-yours')}</p>
      <p class="transpose__result">${chosen}</p>
    `;
  }
  const terms = startTranspose(
    /** @type {import('../../../progress/js/transpose.js').TransposeNumbers} */ (
      question.transpose
    ),
  );
  return `
    <p class="transpose__title">${t('practice.transpose-pick')}</p>
    <div class="transpose" aria-live="polite">${drawEquation(terms, '')}</div>
    <button class="flat-button transpose__check" type="button">${t('practice.check')}</button>
  `;
}

/**
 * Makes `drawTranspose` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(equation: string) => void} onCheck - Called with the equation.
 */
export function listenTranspose(app, question, onCheck) {
  const box = app.querySelector('.transpose');
  if (!box) return;
  let terms = startTranspose(
    /** @type {import('../../../progress/js/transpose.js').TransposeNumbers} */ (
      question.transpose
    ),
  );
  let picked = '';

  box.addEventListener('click', (event) => {
    const button =
      event.target instanceof Element ? event.target.closest('button') : null;
    if (!button) return;
    if (button.dataset.sign) {
      // The sign is the child's: it is written exactly as chosen
      terms = moveTerm(
        terms,
        /** @type {Term['id']} */ (picked),
        /** @type {'+' | '−'} */ (button.dataset.sign),
      );
      picked = '';
    } else if (button.dataset.id) {
      const id = /** @type {Term['id']} */ (button.dataset.id);
      const term = terms.find((other) => other.id === id);
      if (term?.moved) {
        // Tapping a term that moved sends it back: a way to correct
        terms = moveTerm(terms, id, '+');
        picked = '';
      } else {
        picked = picked === id ? '' : id;
      }
    }
    box.innerHTML = drawEquation(terms, picked);
  });

  app
    .querySelector('.transpose__check')
    ?.addEventListener('click', () => onCheck(writeEquation(terms)));
}
