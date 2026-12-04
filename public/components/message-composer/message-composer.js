/**
 * @file <balam-message-composer> component: the box where the teacher writes
 * a notice and the button that sends it.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import { noticeTextError } from '../../js/notice.js';
import { requireElement } from '../../js/utils.js';
import { html } from '../../teachers/js/html.js';
import { loader } from '../loader/loader.js';

/**
 * Event that `<balam-message-composer>` fires when the teacher taps Send.
 * It carries the text, so the screen publishes it: the component never
 * talks to Firebase. It bubbles, so the screen can listen on `app`.
 */
export class NoticeSendEvent extends Event {
  /**
   * @param {string} text - The notice as the teacher typed it.
   */
  constructor(text) {
    super('notice-send', { bubbles: true });
    this.text = text;
  }
}
/**
 * Balam message composer: a text box that grows with the text and a send
 * button. The button is enabled only when `noticeTextError` finds nothing
 * wrong. Tapping it fires a `NoticeSendEvent`; the screen publishes the
 * notice and calls `clear()` when the server saved it.
 *
 * Attributes:
 * - `status`: what the screen knows about the sending. `sending` while
 *   waiting for the server, `offline` if it could not be sent. Remove it
 *   to go back to normal.
 *
 * @example
 * <balam-message-composer></balam-message-composer>
 */
export class BalamMessageComposer extends HTMLElement {
  static observedAttributes = ['status'];

  /** Redraws the state when the screen changes `status`. */
  attributeChangedCallback() {
    this.#updateStatus();
  }
  connectedCallback() {
    const isEdit = this.getAttribute('mode') === 'edit';
    this.innerHTML = html`
      <div class="message-composer__input-box">
        <textarea
          class="message-composer__input"
          placeholder="${t('composer.placeholder')}"
          rows="1"
        ></textarea>
      </div>

      <button
        type="button"
        class=" ripple message-composer__send"
        aria-label="${isEdit ? t('composer.save') : t('composer.send')}"
        disabled
      >
        ${icon(isEdit ? 'only-check' : 'send-notice')} ${loader()}
      </button>
      <p class="message-composer__status" role="status" hidden></p>
    `;

    const input = requireElement(this, 'textarea', HTMLTextAreaElement);
    const sendButton = requireElement(this, 'button', HTMLButtonElement);

    input.addEventListener('input', () => {
      sendButton.disabled = noticeTextError(input.value) !== null;
    });

    sendButton.addEventListener('click', () => {
      this.dispatchEvent(new NoticeSendEvent(input.value));
    });

    this.#updateStatus();
  }

  /**
   * Empties the box and disables the button, after the notice was sent.
   * Setting `value` by code does not fire `input`, so the button is
   * disabled here by hand.
   */
  clear() {
    const input = requireElement(this, 'textarea', HTMLTextAreaElement);
    const sendButton = requireElement(this, 'button', HTMLButtonElement);
    input.value = '';
    sendButton.disabled = true;
  }

  /**
   * Puts a text in the box, to edit a notice that was already sent, and
   * opens the keyboard. Like `clear()`, it sets the button by hand.
   * @param {string} text - The text of the notice to edit.
   */
  fill(text) {
    const input = requireElement(this, 'textarea', HTMLTextAreaElement);
    const sendButton = requireElement(this, 'button', HTMLButtonElement);
    input.value = text;
    sendButton.disabled = noticeTextError(text) !== null;
    input.focus();
  }

  /**
   * Puts the cursor in the box, so the teacher can start typing.
   */
  focus() {
    const input = requireElement(this, 'textarea', HTMLTextAreaElement);
    input.focus();
  }

  /**
   * Shows the state named in `status`. While sending, the box is read-only
   * (not disabled, so the phone keeps the keyboard open) and the button is
   * disabled. The text always stays in the box: it only leaves when the
   * screen calls `clear()` after the server saved the notice.
   */
  #updateStatus() {
    const input = this.querySelector('textarea');
    const sendButton = this.querySelector('button');
    const message = this.querySelector('[role="status"]');
    // Not drawn yet: connectedCallback will call this again.
    if (!input || !sendButton || !(message instanceof HTMLElement)) return;

    const status = this.getAttribute('status');
    const sending = status === 'sending';

    input.readOnly = sending;
    sendButton.disabled = sending || noticeTextError(input.value) !== null;
    message.hidden = status === null;
    message.innerHTML =
      status === 'sending'
        ? t('composer.sending')
        : status === 'offline'
          ? `${icon('alert-triangle')} ${t('composer.offline')}`
          : '';
  }
}

customElements.define('balam-message-composer', BalamMessageComposer);
