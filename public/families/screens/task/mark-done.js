/**
 * @file The "Ya lo hizo" button (ADR 0054): the child did the exercise in the
 * notebook. A correction has no button: the teacher checks it in class
 * (ADR 0028).
 */

import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';

/**
 * Draws the button and the place for its error message. It asks first, because
 * it cannot be undone.
 * @param {boolean} finishes - True when it finishes the task.
 * @param {string} name - The student's name, for the question.
 * @param {'mark-done.question-practice'} [questionKey] - For a class with
 *   only practice (ADR 0080).
 * @returns {string} HTML of the button.
 */
export function drawMarkDone(finishes, name, questionKey) {
  const key =
    questionKey ??
    (finishes ? 'mark-done.question' : 'mark-done.question-exercise');
  const question = `¿${name} ${t(key)}`;
  const confirm = /* HTML */ `
    <dialog class="action-sheet" aria-label="${question}">
      <form class="mark-done__confirm" method="dialog">
        <h2 class="mark-done__question">${question}</h2>
        ${
          finishes && questionKey !== 'mark-done.question-practice'
            ? `<p>${t('mark-done.teacher')}</p>`
            : ''
        }
        <button class="flat-button" value="yes">${t('mark-done.yes')}</button>
        <button class="flat-button flat-button--secondary" value="no">
          ${t('mark-done.not-yet')}
        </button>
      </form>
    </dialog>
  `;
  return /* HTML */ `
    <div class="mark-done">
      <button class="flat-button mark-done__button">
        ${icon('only-check')}
        <span>${t(finishes ? 'mark-done.finish' : 'mark-done.button')}</span>
      </button>
      <p class="mark-done__error" role="alert" hidden></p>
      ${confirm}
    </div>
  `;
}

/**
 * Asks the question and waits for the answer. Closing it
 * any other way (the dark area, the phone's back) is a "not yet".
 * @param {HTMLDialogElement} dialog
 * @returns {Promise<boolean>} `true` to go on.
 */
function askFirst(dialog) {
  dialog.returnValue = 'no';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener(
      'close',
      () => resolve(dialog.returnValue === 'yes'),
      { once: true },
    );
  });
}

/**
 * Saves when the family taps the button, and says yes. If it fails, the button comes back
 * and a message says why.
 * @param {HTMLElement} container - Where `drawMarkDone` was drawn.
 * @param {() => Promise<void>} save - Saves and shows what comes next.
 */
export function listenMarkDone(container, save) {
  const button = container.querySelector('.mark-done__button');
  const label = button?.querySelector('span');
  const dialog = container.querySelector('.mark-done dialog');
  const message = container.querySelector('.mark-done__error');
  if (
    !(button instanceof HTMLButtonElement) ||
    !(dialog instanceof HTMLDialogElement) ||
    !label ||
    !(message instanceof HTMLElement)
  ) {
    return;
  }

  // A tap on the dark area is a tap on the dialog itself
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close('no');
  });

  button.addEventListener('click', async () => {
    if (!(await askFirst(dialog))) return;
    const text = label.textContent;
    button.disabled = true;
    label.textContent = t('mark-done.saving');
    message.hidden = true;
    try {
      await save();
    } catch (error) {
      // The screen only says "it failed"; the console keeps the real cause
      console.warn(error.cause ?? error);
      message.textContent = t(
        error.type === 'offline' ? 'mark-done.offline' : 'mark-done.error',
      );
      message.hidden = false;
      button.disabled = false;
      label.textContent = text;
    }
  });
}
