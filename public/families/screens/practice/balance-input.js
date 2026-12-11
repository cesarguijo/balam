/**
 * @file The answer on a balance: the child taps values for x and the balance
 * leans to the heavier side, until both pans are level.
 */

import { veeDrawing } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { balanceTilt } from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

const VALUES = [1, 2, 3, 4, 5];

/**
 * What each pan shows with one value of x, or without any yet.
 * @param {{ times: number, plus: number, right: number }} balance - The equation.
 * @param {string} value - The value of x, or empty.
 * @returns {{ left: string, tilt: number, state: 'none' | 'uneven' | 'level',
 *   status: string }} The left card, the lean, how it is and the sentence under it.
 */
function weigh({ times, plus, right }, value) {
  if (value === '') {
    const left = `<span class="balance__number">${times}x + ${plus}</span>`;
    return { left, tilt: 0, state: 'none', status: '' };
  }
  const total = times * Number(value) + plus;
  const tilt = balanceTilt(total, right);
  return {
    // One V for each operation: first the product, then the sum (ADR 0096)
    left: veeDrawing({
      tokens: [String(times), '×', `(${value})`, '+', String(plus)],
      steps: [
        [{ op: 1, result: String(times * Number(value)) }],
        [{ op: 1, result: String(total) }],
      ],
    }),
    tilt,
    state: tilt === 0 ? 'level' : 'uneven',
    status: t(
      tilt === 0 ? 'practice.balance-level' : 'practice.balance-uneven',
    ),
  };
}

/**
 * One pan hanging from an end of the beam.
 * @param {'left' | 'right'} side - Which end.
 * @param {number} x - Where the end of the beam is.
 * @returns {string} SVG of the pan.
 */
function drawPan(side, x) {
  return /* HTML */ `
    <g class="balance__pan balance__pan--${side}">
      <path d="M${x - 26} 62L${x} 20L${x + 26} 62" />
      <path class="balance__tray" d="M${x - 32} 64H${x + 32}l-8 9H${x - 24}Z" />
      <path class="balance__rim" d="M${x - 28} 62H${x + 28}" />
    </g>
  `;
}

/**
 * Draws the balance and its values. Once answered it stays where it was left.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The value checked, or empty.
 * @returns {string} HTML.
 */
export function drawBalance(question, chosen) {
  const balance = /** @type {NonNullable<PracticeQuestion['balance']>} */ (
    question.balance
  );
  const { left, tilt, state, status } = weigh(balance, String(chosen));
  const ask = question.ask
    ? `<h2 class="practice__prompt">${question.ask}</h2>`
    : '';
  const buttons = VALUES.map(
    (value) => /* HTML */ `
      <button
        class="balance__value ripple"
        type="button"
        value="${value}"
        aria-pressed="${String(chosen) === String(value)}"
      >
        ${value}
      </button>
    `,
  ).join('');

  return /* HTML */ `
    ${ask}
    <div class="balance" data-state="${state}" style="--tilt: ${tilt}">
      <svg class="balance__drawing" viewBox="0 0 240 96" aria-hidden="true">
        <path class="balance__stand" d="M120 20V88M92 90H148" />
        <line class="balance__beam" x1="60" y1="20" x2="180" y2="20" />
        ${drawPan('left', 60)} ${drawPan('right', 180)}
        <circle class="balance__pivot" cx="120" cy="20" r="6" />
      </svg>
      <div class="balance__sides">
        <div class="balance__card balance__left">${left}</div>
        <div class="balance__card">
          <span class="balance__number">${balance.right}</span>
        </div>
      </div>
      <p class="balance__status" aria-live="polite">${status}</p>
    </div>
    ${
      chosen === ''
        ? /* HTML */ `
            <div class="balance__answer">
              <p>${t('practice.balance-try')}</p>
              <div class="balance__values">${buttons}</div>
              <button class="flat-button balance__check" type="button" disabled>
                ${t('practice.check')}
              </button>
            </div>
          `
        : ''
    }
  `;
}

/**
 * Moves the balance with each value tapped and checks the last one.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(choice: string) => void} check - Checks the answer.
 */
export function listenBalance(app, question, check) {
  const balance = /** @type {NonNullable<PracticeQuestion['balance']>} */ (
    question.balance
  );
  const drawing = /** @type {HTMLElement} */ (app.querySelector('.balance'));
  const checkButton = /** @type {HTMLButtonElement} */ (
    app.querySelector('.balance__check')
  );
  const buttons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    app.querySelectorAll('.balance__value')
  );
  let chosen = '';

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      chosen = button.value;
      const { left, tilt, state, status } = weigh(balance, chosen);
      drawing.dataset.state = state;
      drawing.style.setProperty('--tilt', String(tilt));
      app.querySelector('.balance__left').innerHTML = left;
      app.querySelector('.balance__status').textContent = status;
      buttons.forEach((other) =>
        other.setAttribute('aria-pressed', String(other === button)),
      );
      checkButton.disabled = false;
    });
  });
  checkButton.addEventListener('click', () => check(chosen));
}
