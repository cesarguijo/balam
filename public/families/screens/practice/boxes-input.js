/**
 * @file The answer with two boxes (ADR 0070): the child copies numbers of the
 * sum into the box of their sign, by dragging or by tapping the number and then
 * the box; or adds the boxes. Each question asks only for what it has presented.
 */

import { answerOption } from '../../../components/answer-option/answer-option.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { playSound } from '../../../js/sound.js';
import { keepTogether } from '../../../js/utils.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/** A finger that moves less than this (in px) is a tap, not a drag. */
const TAP_LIMIT = 8;

const signed = (number) => (number > 0 ? `+${number}` : `${number}`);
const boxOf = (number) => (number > 0 ? 'positive' : 'negative');

/**
 * Says whether a number starts already in its box: when nothing has to be
 * moved, and the positives once it is the turn of the negatives.
 * @param {number} number
 * @param {string} move - What the child moves: 'positive', 'negative', 'all' or ''.
 * @returns {boolean}
 */
const startsInBox = (number, move) =>
  move === '' || (move === 'negative' && number > 0);

/**
 * Draws the sum and the two boxes. Once answered, the boxes show their numbers
 * and, in a question about sums, their totals.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The answers given, or empty before.
 * @returns {string} HTML.
 */
export function drawBoxes(question, chosen) {
  const { numbers, move, shown, hasTotals, steps } = /** @type {any} */ (
    question.boxes
  );
  const isAnswered = chosen !== '';
  const isInBox = (number) =>
    startsInBox(number, move) ||
    (isAnswered && (move === 'all' || boxOf(number) === move));
  const isTotalShown = hasTotals || (isAnswered && steps.length > 0);

  const terms = numbers
    .map(
      (number, index) => /* HTML */ `
        ${index ? '<span class="boxes-answer__plus">+</span>' : ''}
        <span class="boxes-answer__term">
          <button
            class="boxes-answer__number"
            type="button"
            data-index="${index}"
            aria-pressed="false"
            ${isInBox(number) ? 'disabled' : ''}
          >
            (${signed(number)})
          </button>
          <span class="boxes-answer__mark"
            >${isInBox(number) ? icon('circle-check') : ''}</span
          >
        </span>
      `,
    )
    .join('');

  const box = (name) => {
    const inside = numbers.filter((number) => boxOf(number) === name);
    const total = inside.reduce((sum, number) => sum + number, 0);
    const copies = inside.filter(isInBox);
    return /* HTML */ `
      <button class="boxes-answer__box" type="button" data-box="${name}">
        <strong>${t(`practice.box-${name}`)}</strong>
        <span class="boxes-answer__copies"
          >${copies.map((number) => `<span>(${signed(number)})</span>`).join('')}</span
        >
        <span class="boxes-answer__total"
          >${isTotalShown ? `= ${signed(total)}` : ''}</span
        >
      </button>
    `;
  };

  return /* HTML */ `
    <div class="boxes-answer">
      <div class="boxes-answer__sum">${terms}</div>
      <div class="boxes-answer__boxes">${shown.map(box).join('')}</div>
      <p class="boxes-answer__message" aria-live="polite"></p>
      <div class="boxes-answer__step"></div>
    </div>
  `;
}

/**
 * Makes `drawBoxes` work: first the numbers go to their boxes, then one
 * question at a time. A question without sums ends with its last number. A number in the wrong box is not a mistake: it just goes
 * back with a hint. A wrong total is.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(answers: string) => void} onCheck - Called with the answers, e.g. "+12,-7,+5".
 */
export function listenBoxes(app, question, onCheck) {
  const { numbers, steps, move } = /** @type {any} */ (question.boxes);
  const message = app.querySelector('.boxes-answer__message');
  const stepBox = app.querySelector('.boxes-answer__step');
  if (!message || !stepBox) return;

  /** @type {string[]} */
  const answers = [];
  let selected = null; // The number tapped, waiting for its box
  const isAsked = (number) => move === 'all' || boxOf(number) === move;
  // How many numbers still have to be moved
  let left = move ? numbers.filter(isAsked).length : 0;

  /** Shows the next question, under the boxes. */
  function ask() {
    const { box, answer, options, operation } = steps[answers.length];
    const text = `${t(`practice.box-ask-${box}`)}${operation ? ` ${operation}?` : ''}`;
    stepBox.innerHTML = keepTogether(/* HTML */ `
      <p class="boxes-answer__ask">${text}</p>
      <div class="practice__options">
        ${options.map((option, i) => answerOption(option, 'default', 'ABC'[i])).join('')}
      </div>
    `);
    // Lights up the box that is asked about; none when both are added
    app.querySelectorAll('[data-box]').forEach((element) => {
      const isAsked = element.getAttribute('data-box') === box;
      element.classList.toggle('boxes-answer__box--asked', isAsked);
    });
    stepBox.querySelectorAll('.answer-option').forEach((button) => {
      if (!(button instanceof HTMLButtonElement)) return;
      button.addEventListener('click', () => {
        answers.push(button.value);
        if (button.value !== answer || answers.length === steps.length) {
          onCheck(answers.join(','));
          return;
        }
        playSound('right');
        const total = app.querySelector(
          `[data-box="${box}"] .boxes-answer__total`,
        );
        if (total) total.textContent = `= ${answer}`;
        ask();
      });
    });
    stepBox.scrollIntoView({ block: 'nearest' });
  }

  /** Copies a number into a box, if it is the box of its sign. */
  function put(chip, name) {
    const number = numbers[Number(chip.dataset.index)];
    chip.setAttribute('aria-pressed', 'false');
    selected = null;
    if (!isAsked(number)) {
      message.textContent = t(`practice.box-only-${move}`);
      return;
    }
    if (boxOf(number) !== name) {
      message.textContent = t(`practice.box-hint-${boxOf(number)}`);
      return;
    }
    message.textContent = '';
    const copy = document.createElement('span');
    copy.textContent = `(${signed(number)})`;
    app
      .querySelector(`[data-box="${name}"] .boxes-answer__copies`)
      ?.append(copy);
    // The number stays in the sum, marked below as used
    chip.disabled = true;
    chip.nextElementSibling.innerHTML = icon('circle-check');
    left -= 1;
    if (left > 0) return;
    if (steps.length > 0) ask();
    else onCheck('done');
  }

  app.querySelectorAll('.boxes-answer__number').forEach((chip) => {
    if (!(chip instanceof HTMLButtonElement)) return;
    let start = null; // Where the finger went down
    let ghost = null; // The copy that follows the finger
    let wasDragged = false;

    const drop = () => {
      ghost?.remove();
      ghost = null;
      start = null;
    };

    chip.addEventListener('pointerdown', (event) => {
      chip.setPointerCapture(event.pointerId);
      start = { x: event.clientX, y: event.clientY };
      wasDragged = false;
    });
    chip.addEventListener('pointermove', (event) => {
      if (!start) return;
      const far = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      if (!ghost && far < TAP_LIMIT) return;
      if (!ghost) {
        wasDragged = true;
        ghost = document.createElement('span');
        ghost.className = 'boxes-answer__ghost';
        ghost.textContent = chip.textContent;
        app.append(ghost);
      }
      ghost.style.left = `${event.clientX}px`;
      ghost.style.top = `${event.clientY}px`;
    });
    chip.addEventListener('pointerup', (event) => {
      const isDrag = Boolean(ghost);
      drop();
      if (!isDrag) return;
      const target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest('[data-box]');
      if (target instanceof HTMLElement) put(chip, target.dataset.box);
    });
    chip.addEventListener('pointercancel', drop);
    // A tap, also with the keyboard
    chip.addEventListener('click', () => {
      if (wasDragged) return;
      app
        .querySelectorAll('.boxes-answer__number')
        .forEach((other) => other.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      selected = chip;
      message.textContent = t('practice.box-now');
    });
  });

  app.querySelectorAll('[data-box]').forEach((box) => {
    if (!(box instanceof HTMLElement)) return;
    box.addEventListener('click', () => {
      if (left === 0) return;
      if (selected) put(selected, box.dataset.box);
      else message.textContent = t('practice.box-first');
    });
  });

  if (!move) ask();
}
