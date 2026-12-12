/**
 * @file The balance to play with: the child adds or takes ones from each pan
 * and sees it lean, then taps "Check". Any pans that meet the goal are right.
 */

import { balanceDrawing } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { playSound } from '../../../js/sound.js';
import { balanceEquation, balanceTilt } from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

// Most ones on a pan: they still fit in two rows at 320 px
const MOST = 10;

/**
 * The balance with the ones on each pan. x is always on the left.
 * @param {{ x: number }} balance - The hidden weight of x.
 * @param {number} left - Ones on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {string} HTML of the drawing.
 */
function drawPans({ x, plus, right: first }, left, right) {
  const ones = (count) => Array.from({ length: count }, () => '1');
  return balanceDrawing({
    left: ['x', ...ones(left)],
    right: ones(right),
    tilt: balanceTilt(x + left, right),
    change: [left - plus, right - first],
  });
}

/**
 * The two buttons of a pan, under its name.
 * @param {'left' | 'right'} side - Which pan.
 * @returns {string} HTML.
 */
function drawButtons(side) {
  const name = t(`practice.balance-pan-${side}`);
  return /* HTML */ `
    <div class="balance-play__group" role="group" aria-label="${name}">
      <p class="balance-play__label">${name}</p>
      <div class="balance-play__buttons">
        <button
          class="balance-play__button ripple"
          type="button"
          data-side="${side}"
          data-change="-1"
          aria-label="${t(`practice.balance-take-${side}`)}"
        >
          −
        </button>
        <button
          class="balance-play__button ripple"
          type="button"
          data-side="${side}"
          data-change="1"
          aria-label="${t(`practice.balance-add-${side}`)}"
        >
          +
        </button>
      </div>
    </div>
  `;
}

/**
 * Draws the balance to play with. Once answered it stays as it was left.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The ones on each pan, `'left,right'`, or empty.
 * @returns {string} HTML.
 */
export function drawBalancePlay(question, chosen) {
  const play = /** @type {NonNullable<PracticeQuestion['balancePlay']>} */ (
    question.balancePlay
  );
  const [left, right] =
    chosen === '' ? play.start : String(chosen).split(',').map(Number);
  const status = tilted(play, left, right);
  return /* HTML */ `
    <div class="balance-play">
      <div class="balance-play__board">${drawPans(play, left, right)}</div>
      <p
        class="balance-play__equation"
        data-state="${isLevel(play, left, right) ? 'level' : 'uneven'}"
      >
        ${balanceEquation(origin(play), left, right, isLevel(play, left, right), true)}
      </p>
      <p class="balance-play__status" aria-live="polite">${status}</p>
      ${
        chosen === ''
          ? /* HTML */ `
              <div class="balance-play__controls">
                ${drawButtons('left')} ${drawButtons('right')}
              </div>
              <button class="flat-button balance-play__check" type="button">
                ${t('practice.check')}
              </button>
              <button class="balance-play__reset" type="button">
                ${t('practice.balance-reset')}
              </button>
            `
          : ''
      }
    </div>
  `;
}

/**
 * The ones beside x and on the right when the equation was given.
 * @param {{ plus: number, right: number }} play - The balance.
 * @returns {number[]} Left and right.
 */
function origin({ plus, right }) {
  return [plus, right];
}

/**
 * Whether both pans weigh the same.
 * @param {{ x: number }} play - The hidden weight of x.
 * @param {number} left - Ones on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {boolean} True if the balance is level.
 */
function isLevel({ x }, left, right) {
  return balanceTilt(x + left, right) === 0;
}

/**
 * The sentence under the balance.
 * @param {{ x: number }} play - The hidden weight of x.
 * @param {number} left - Ones on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {string} What the balance shows.
 */
function tilted({ x }, left, right) {
  const tilt = balanceTilt(x + left, right);
  if (tilt === 0) return t('practice.balance-level');
  return t(tilt < 0 ? 'practice.balance-left' : 'practice.balance-right');
}

/**
 * Moves the balance with each tap and checks the pans when "Done" is tapped.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(choice: string) => void} check - Checks the answer.
 */
export function listenBalancePlay(app, question, check) {
  const play = /** @type {NonNullable<PracticeQuestion['balancePlay']>} */ (
    question.balancePlay
  );
  const board = /** @type {HTMLElement} */ (
    app.querySelector('.balance-play__board')
  );
  const status = /** @type {HTMLElement} */ (
    app.querySelector('.balance-play__status')
  );
  const equation = /** @type {HTMLElement} */ (
    app.querySelector('.balance-play__equation')
  );
  const buttons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    app.querySelectorAll('.balance-play__button')
  );
  let [left, right] = play.start;

  /**
   * Draws the pans again and turns off the buttons that cannot move.
   * @param {boolean} [withSound] - True after a tap: an uneven balance sounds
   *   not yet. A level one is quiet: the right sound is for the check.
   */
  function show(withSound = false) {
    const level = isLevel(play, left, right);
    board.innerHTML = drawPans(play, left, right);
    equation.innerHTML = balanceEquation(
      origin(play),
      left,
      right,
      level,
      true,
    );
    equation.dataset.state = level ? 'level' : 'uneven';
    if (withSound && !level) playSound('notYet');
    status.textContent = tilted(play, left, right);
    buttons.forEach((button) => {
      const ones = button.dataset.side === 'left' ? left : right;
      const change = Number(button.dataset.change);
      button.disabled = change < 0 ? ones === 0 : ones === MOST;
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const change = Number(button.dataset.change);
      if (button.dataset.side === 'left') left += change;
      else right += change;
      show(true);
    });
  });
  app.querySelector('.balance-play__reset')?.addEventListener('click', () => {
    [left, right] = play.start;
    show();
  });
  // The child can try as much as they like: only this button checks
  app
    .querySelector('.balance-play__check')
    ?.addEventListener('click', () => check(`${left},${right}`));
  show();
}
