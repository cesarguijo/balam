/**
 * @file The answer by changing a division into a multiplication (ADR 0121):
 * the operation, the sign and the fraction are buttons. "Comprobar" sends
 * what is left.
 */

import { t } from '../../../js/i18n/es.js';
import { opposite } from '../../../progress/js/flip.js';
import { writeDivisor } from '../../../progress/js/invert.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 * @typedef {import('../../../progress/js/invert.js').Divisor} Divisor
 */

/** What each button says to a screen reader. */
const LABELS = {
  operation: 'practice.flip-operation',
  sign: 'practice.flip-number',
  fraction: 'practice.invert-fraction',
};

const fraction = ({ top, bottom }) =>
  `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`;

/**
 * @param {Divisor} divisor
 * @param {'operation' | 'sign' | 'fraction'} kind
 * @returns {{ html: string, text: string }} What a button shows and reads.
 */
function partOf(divisor, kind) {
  if (kind === 'fraction') {
    const text = `${divisor.top}/${divisor.bottom}`;
    return { html: fraction(divisor), text };
  }
  const text = divisor[kind].replace('-', '−');
  return { html: text, text };
}

/**
 * Draws the division to change. Once answered, what the child left, locked.
 * What differs from the division as given is colored.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The divisor checked, or empty before.
 * @returns {string} HTML.
 */
export function drawInvert(question, chosen) {
  const { term, divisor } = /** @type {any} */ (question.invert);
  const isAnswered = chosen !== '';
  let now = divisor;
  if (isAnswered) {
    const [operation, sign, text] = String(chosen).split(' ');
    const [top, bottom] = text.split('/').map(Number);
    now = { operation, sign, top, bottom };
  }
  // A positive fraction has no sign to write, so it has no sign button
  const kinds = Object.keys(LABELS).filter(
    (kind) => kind !== 'sign' || divisor.sign === '-',
  );
  const buttons = kinds.map((kind) => {
    const part = partOf(now, /** @type {any} */ (kind));
    const changed =
      part.text === partOf(divisor, /** @type {any} */ (kind)).text
        ? ''
        : 'flip-answer__part--changed';
    const shape = kind === 'operation' ? 'operation' : 'number';
    return `<button class="flip-answer__part flip-answer__part--${shape} ${changed}" type="button" data-kind="${kind}" aria-label="${t(LABELS[kind])} ${part.text}" ${isAnswered ? 'disabled' : ''}>${part.html}</button>`;
  });
  return /* HTML */ `
    <p class="flip-answer__title">${question.ask}</p>
    <div class="flip-answer">
      <span class="flip-answer__term">${term}</span>${buttons.join('')}
    </div>
    ${isAnswered ? '' : `<button class="flat-button flip-answer__check" type="button">${t('practice.check')}</button>`}
  `;
}

/**
 * Makes `drawInvert` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(divisor: string) => void} onCheck - Called with it, e.g. "× + 3/2".
 */
export function listenInvert(app, question, onCheck) {
  const { divisor } = /** @type {any} */ (question.invert);
  // A copy: "try again" starts from the division as given
  const now = { ...divisor };
  const change = {
    operation: () => (now.operation = now.operation === '÷' ? '×' : '÷'),
    sign: () => (now.sign = opposite(now.sign)),
    fraction: () => ([now.top, now.bottom] = [now.bottom, now.top]),
  };

  app.querySelectorAll('.flip-answer__part').forEach((button) => {
    if (!(button instanceof HTMLButtonElement)) return;
    button.addEventListener('click', () => {
      const kind = /** @type {keyof typeof LABELS} */ (button.dataset.kind);
      change[kind]();
      const part = partOf(now, kind);
      button.innerHTML = part.html;
      button.classList.toggle(
        'flip-answer__part--changed',
        part.text !== partOf(divisor, kind).text,
      );
      button.setAttribute('aria-label', `${t(LABELS[kind])} ${part.text}`);
    });
  });

  app
    .querySelector('.flip-answer__check')
    ?.addEventListener('click', () => onCheck(writeDivisor(now)));
}
