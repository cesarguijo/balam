/**
 * @file The balance to play with: the child adds or takes pieces from each pan
 * (ones, or x's on the left when it has only x's) and sees it lean, then taps "Check". Any pans that meet the goal are right.
 */

import { balanceDrawing } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { playSound } from '../../../js/sound.js';
import {
  balanceEquation,
  balanceLeftWeight,
  balanceShareEquation,
  balanceTilt,
} from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

// Most ones on a pan: they still fit in two rows at 320 px
const MOST = 10;

/**
 * Where the balance began: the pieces on each pan when the equation was given.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @returns {number[]} Left and right.
 */
function origin({ plus, right, start, leftKind }) {
  return leftKind === 'x' ? start : [plus, right];
}

/**
 * The balance with its pieces on each pan. The left one has an x and some
 * ones, or only x's.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Pieces on the left pan.
 * @param {number} right - Ones on the right pan.
 * @param {boolean} [animated] - True the first time: the boxes part.
 * @returns {string} HTML of the drawing.
 */
function drawPans(play, left, right, animated = false) {
  const many = (text, count) => Array.from({ length: count }, () => text);
  const [first, second] = origin(play);
  const isX = play.leftKind === 'x';
  return balanceDrawing({
    left: isX ? many('x', left) : ['x', ...many('1', left)],
    right: many('1', right),
    tilt: balanceTilt(balanceLeftWeight(play, left), right),
    change: [left - first, right - second],
    // With only x's, each x is a box and the ones go in boxes of what x weighs
    groups: isX ? [left, right / play.x] : 0,
    animated,
  });
}

/**
 * The two buttons of a pan, under its name.
 * @param {'left' | 'right'} side - Which pan.
 * @param {boolean} isX - True if the left pan changes in x's and the right one
 *   in groups, not ones.
 * @returns {string} HTML.
 */
function drawButtons(side, isX) {
  const piece = isX ? (side === 'left' ? 'x' : 'group') : 'one';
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
          aria-label="${t(`practice.balance-take-${piece}-${side}`)}"
        >
          −
        </button>
        <button
          class="balance-play__button ripple"
          type="button"
          data-side="${side}"
          data-change="1"
          aria-label="${t(`practice.balance-add-${piece}-${side}`)}"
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
  // The goal goes above the balance, so the child knows when it is done
  const ask = question.ask
    ? `<h2 class="practice__prompt">${question.ask}</h2>`
    : '';
  return /* HTML */ `
    ${ask}
    <div class="balance-play">
      <div class="balance-play__board">
        ${drawPans(play, left, right, chosen === '')}
      </div>
      <p
        class="balance-play__equation"
        data-state="${isLevel(play, left, right) ? 'level' : 'uneven'}"
      >
        ${writeEquation(play, left, right)}
      </p>
      <p class="balance-play__status" aria-live="polite">${status}</p>
      ${
        chosen === ''
          ? /* HTML */ `
              <div class="balance-play__controls">
                ${drawButtons('left', play.leftKind === 'x')}
                ${drawButtons('right', play.leftKind === 'x')}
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
 * The equation under the balance.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Pieces on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {string} HTML of the equation.
 */
function writeEquation(play, left, right) {
  const level = isLevel(play, left, right);
  return play.leftKind === 'x'
    ? balanceShareEquation(left, right, level)
    : balanceEquation(origin(play), left, right, level, true);
}

/**
 * Whether both pans weigh the same.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Pieces on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {boolean} True if the balance is level.
 */
function isLevel(play, left, right) {
  return balanceTilt(balanceLeftWeight(play, left), right) === 0;
}

/**
 * The sentence under the balance.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Pieces on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {string} What the balance shows.
 */
function tilted(play, left, right) {
  const tilt = balanceTilt(balanceLeftWeight(play, left), right);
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

  const isX = play.leftKind === 'x';
  // With only x's on the left, the right pan moves a whole group at a time
  const rightStep = isX ? play.x : 1;

  /**
   * Draws the pans again and turns off the buttons that cannot move.
   * @param {boolean} [withSound] - True after a tap: an uneven balance sounds
   *   not yet. A level one is quiet: the right sound is for the check.
   * @param {boolean} [redraw] - False on opening, so the drawing that is
   *   already there finishes its animation.
   */
  function show(withSound = false, redraw = true) {
    const level = isLevel(play, left, right);
    if (redraw) board.innerHTML = drawPans(play, left, right);
    equation.innerHTML = writeEquation(play, left, right);
    equation.dataset.state = level ? 'level' : 'uneven';
    if (withSound && !level) playSound('notYet');
    status.textContent = tilted(play, left, right);
    buttons.forEach((button) => {
      const isLeft = button.dataset.side === 'left';
      const count = isLeft ? left : right;
      // Groups and x's only go back up to what there was at the start
      const most = isX ? play.start[isLeft ? 0 : 1] : MOST;
      const change = Number(button.dataset.change);
      button.disabled = change < 0 ? count === 0 : count >= most;
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const change = Number(button.dataset.change);
      if (button.dataset.side === 'left') left += change;
      else right += change * rightStep;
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
  show(false, false);
}
