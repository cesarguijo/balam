/**
 * @file <balam-notice-editor> component: a full-screen dialog to correct a
 * notice already sent. The rest of the screen goes dark so the teacher sees
 * only the notice being edited.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import { requireElement } from '../../js/utils.js';
import { html } from '../../teachers/js/html.js';
import { drawAppBar } from '../app-bar/app-bar.js';
import { BalamMessageComposer } from '../message-composer/message-composer.js';
import { drawNotice } from '../notice-day/notice-day.js';

/**
 * `<balam-notice-editor>`: shows the original notice and a composer with its
 * text, ready to change. One editor per screen: each `open()` fills it with
 * the notice that was tapped.
 * @example
 * editor.open(notice);
 */
export class BalamNoticeEditor extends HTMLElement {
  /**
   * Draws the empty dialog when the element enters the page. `open()` fills
   * it later.
   */
  connectedCallback() {
    this.innerHTML = html` <dialog class="notice-editor">
      <header class="notice-editor__header">
        ${drawAppBar(html`
          <button
            data-close
            type="button"
            class="ripple notice-editor__close"
            aria-label="${t('notice.edit.cancel')}"
          >
            ${icon('x')}
          </button>
          <h2 class="notice-editor__title">${t('notice.edit.title')}</h2>
        `)}
      </header>
      <div class="notice-day notice-editor__notice">
        <ol class="notice-day__list"></ol>
      </div>
      <balam-message-composer mode="edit"></balam-message-composer>
    </dialog>`;

    const exitButton = requireElement(this, '[data-close]', HTMLButtonElement);
    exitButton.addEventListener('click', () => {
      this.close();
    });
  }

  /**
   * Shows the notice and puts its text in the composer. The dialog opens
   * first, because a hidden box cannot take the focus (and the keyboard).
   * @param {import('../../js/notice.js').Notice} notice - The notice to edit.
   * @throws {TypeError} If a part of the dialog is not found.
   */
  open(notice) {
    const list = requireElement(this, 'ol', HTMLOListElement);
    const composer = requireElement(
      this,
      'balam-message-composer',
      BalamMessageComposer,
    );
    const dialog = requireElement(this, 'dialog', HTMLDialogElement);
    list.innerHTML = drawNotice(notice);
    dialog.showModal();
    composer.fill(notice.text);
  }

  /**
   * Closes the editor without saving. The ✕ calls it, and so does the
   * screen after the new text was saved.
   * @throws {TypeError} If the dialog is not found.
   */
  close() {
    const dialog = requireElement(this, 'dialog', HTMLDialogElement);
    dialog.close();
  }
}

customElements.define('balam-notice-editor', BalamNoticeEditor);
