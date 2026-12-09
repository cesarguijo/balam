/**
 * @file The answer with two arrows on a number line (ADR 0067). Each arrow
 * starts where the last one ended; it is drawn by sliding the finger along the
 * line, or with ◀ ▶ for whoever cannot slide.
 */

import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { markAt, movePoint } from '../../../progress/js/number-line.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * Draws the arrows of a question. Once answered they cannot move, and after a
 * mistake it shows both: the child's and the right ones.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The arrows checked, e.g. "3,2", or empty.
 * @returns {string} HTML.
 */
export function drawJumps(question, chosen) {
  const line = /** @type {any} */ (question.illustration);
  const draw = (jumps) =>
    illustration({ ...line, jumps: String(jumps).split(',').map(Number) });
  const hasFirst = line.given !== undefined;

  if (chosen === '') {
    return /* HTML */ `
      <div class="number-answer">
        <p class="jumps-answer__step" aria-live="polite">
          ${t(hasFirst ? 'practice.second-arrow' : 'practice.first-arrow')}
        </p>
        <div class="number-answer__line jumps-answer__line">
          ${draw(hasFirst ? [line.given, 0] : 0)}
        </div>
        <p class="number-answer__spoken" aria-live="polite"></p>
        <div class="number-answer__moves">
          <button
            class="icon-button icon-button--outline ripple"
            type="button"
            data-jumps="-1"
            aria-label="${t('practice.arrow-left')}"
          >
            ${icon('chevron-left')}
          </button>
          <button
            class="icon-button icon-button--outline ripple"
            type="button"
            data-jumps="1"
            aria-label="${t('practice.arrow-right')}"
          >
            ${icon('chevron-right')}
          </button>
        </div>
        <button class="flat-button number-answer__check" type="button" disabled>
          ${t(hasFirst ? 'practice.check' : 'practice.next-arrow')}
        </button>
        <button
          class="flat-button flat-button--secondary jumps-answer__reset"
          type="button"
          hidden
        >
          ${t('practice.restart-arrows')}
        </button>
      </div>
    `;
  }

  if (chosen === question.answer) return draw(chosen);
  // It will be asked again: the right arrows would give the answer
  if (question.mustBeRight) return draw(chosen);
  return /* HTML */ `
    <div class="number-answer">
      <figure class="jumps-answer__figure">
        <figcaption>${t('practice.your-arrows')}</figcaption>
        ${draw(chosen)}
      </figure>
      <figure class="jumps-answer__figure">
        <figcaption>${t('practice.right-arrows')}</figcaption>
        ${draw(question.answer)}
      </figure>
    </div>
  `;
}

/**
 * Makes the arrows of `drawJumps` work: first one arrow, then the other, then
 * "Comprobar".
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(jumps: string) => void} onCheck - Called with both, e.g. "3,2".
 */
export function listenJumps(app, question, onCheck) {
  const box = app.querySelector('.number-answer__line');
  const spoken = app.querySelector('.number-answer__spoken');
  const step = app.querySelector('.jumps-answer__step');
  const next = app.querySelector('.number-answer__check');
  const reset = app.querySelector('.jumps-answer__reset');
  if (!box || !spoken || !step) return;
  if (!(next instanceof HTMLButtonElement)) return;
  if (!(reset instanceof HTMLButtonElement)) return;
  const line = /** @type {any} */ (question.illustration);

  const given = line.given ?? null; // The first arrow, if the question has it
  let first = given; // The first arrow, once it is set
  let tip = given ?? 0; // Where the arrow being drawn ends

  /** Redraws only the line, so the rest of the screen stays still. */
  function redraw() {
    const start = first ?? 0;
    const jumps = first === null ? [tip] : [first, tip - start];
    box.innerHTML = illustration({ ...line, jumps });
    spoken.textContent = `${t('practice.arrow-at')} ${tip}`;
    step.textContent = t(
      first === null ? 'practice.first-arrow' : 'practice.second-arrow',
    );
    next.textContent = t(
      first === null ? 'practice.next-arrow' : 'practice.check',
    );
    next.disabled = tip === start; // An arrow needs some length
    reset.hidden = first === null || given !== null;
    // Calls for the tap once the first arrow is drawn
    next.classList.toggle(
      'jumps-answer__next--ready',
      first === null && !next.disabled,
    );
  }

  function moveTo(mark) {
    tip = mark;
    redraw();
  }

  /** Takes the tip of the arrow to where the finger is. */
  function follow(event) {
    const { left, width } = box.getBoundingClientRect();
    moveTo(markAt((event.clientX - left) / width, line));
  }

  box.addEventListener('pointerdown', (event) => {
    const touch = /** @type {PointerEvent} */ (event);
    // Keeps the finger on the box although the drawing inside is replaced
    box.setPointerCapture(touch.pointerId);
    follow(touch);
  });
  box.addEventListener('pointermove', (event) => {
    const touch = /** @type {PointerEvent} */ (event);
    if (touch.buttons) follow(touch); // Only while pressing, not just hovering
  });
  app.querySelectorAll('[data-jumps]').forEach((button) => {
    const marks = Number(button.getAttribute('data-jumps'));
    button.addEventListener('click', () => moveTo(movePoint(tip, marks, line)));
  });
  next.addEventListener('click', () => {
    if (first === null) {
      first = tip;
      redraw();
    } else {
      onCheck(`${first},${tip - first}`);
    }
  });
  reset.addEventListener('click', () => {
    first = null;
    moveTo(0);
  });
}
