/**
 * @file <balam-action-sheet> component: a panel that rises from the bottom
 * with the options of something the user tapped, like a notice.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import { requireElement } from '../../js/utils.js';
import { html } from '../../teachers/js/html.js';

/**
 * One option of the sheet.
 * @typedef {object} ActionSheetItem
 * @property {import('../../js/icons.js').IconName} iconName - Icon before the text.
 * @property {string} text - Visible text, already translated.
 * @property {string} [description] - Second line under the option, saying what it does.
 * @property {'default' | 'danger'} [variant] - `danger` for destructive options, like delete.
 * @property {() => void} action - What tapping the option does.
 */

/**
 * What the sheet shows when it opens.
 * @typedef {object} ActionSheetOptions
 * @property {import('../../js/icons.js').IconName} iconName - Icon of the header.
 * @property {string} title - First line of the header, e.g. the notice title.
 * @property {string} [subtitle] - Second line, cut with "…" if long.
 * @property {ActionSheetItem[]} items - The options, in display order; can be empty.
 * @property {string} [closeText] - Text of the bottom button that closes the sheet; the cancel text if not given.
 */

/**
 * `<balam-action-sheet>`: bottom sheet with a header and options. One sheet
 * per screen: each `open()` fills it with what was tapped. It closes on an
 * option, on Cancel, on the dark background, or with Esc or Android's back.
 *
 * @example
 * sheet.open({
 *   iconName: 'megaphone',
 *   title: notice.title,
 *   items: [
 *     { iconName: 'trash', text: t('notice.delete.title'), variant: 'danger', action: remove },
 *   ],
 * });
 */
export class BalamActionSheet extends HTMLElement {
  /**
   * The sheet's <dialog>. Kept here because connectedCallback finds it and
   * open() uses it.
   * @type {HTMLDialogElement | null}
   */
  #dialog = null;

  /**
   * Options of the open sheet. open() sets them and the click listener reads
   * them when one is tapped. Starts empty, before the first open().
   * @type {ActionSheetItem[]}
   */
  #items = [];

  /**
   * Draws the empty <dialog> when the element enters the page and wires its
   * clicks once: the dark background closes it, an option runs its action.
   * The listener is here, not in open(), so it is not added again each time.
   * @throws {TypeError} If the <dialog> is not found.
   */
  connectedCallback() {
    this.innerHTML = html` <dialog class="action-sheet"></dialog> `;
    const dialog = requireElement(this, 'dialog', HTMLDialogElement);
    this.#dialog = dialog;
    this.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.clientY < dialog.getBoundingClientRect().top) {
        dialog.close();
        return;
      }
      const button = event.target.closest('[data-index]');
      if (!(button instanceof HTMLButtonElement)) return;
      const item = this.#items[Number(button.dataset.index)];
      dialog.close();
      item.action();
    });

    let startY = null;

    dialog.addEventListener('pointerdown', (event) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest('.action-sheet__handle')) return;
      startY = event.clientY;
      dialog.setPointerCapture(event.pointerId); // keeps the moves even if the finger leaves the handle
      dialog.style.transition = 'none'; // follow the finger without delay
    });

    dialog.addEventListener('pointermove', (event) => {
      if (startY === null) return;
      const distance = Math.max(0, event.clientY - startY); // only down, never up
      dialog.style.transform = `translateY(${distance}px)`;
    });

    dialog.addEventListener('pointerup', (event) => {
      if (startY === null) return;
      const distance = event.clientY - startY;
      startY = null;
      dialog.style.transition = ''; // back to the CSS transition, so it slides
      dialog.style.transform = '';
      // Closes if dragged a third of its height; if not, it slides back
      if (distance > dialog.offsetHeight / 3) dialog.close();
    });
  }

  /**
   * Fills the sheet with a header and its options, replacing the previous
   * ones, and opens it over the screen.
   * @param {ActionSheetOptions} options - What to show.
   */
  open({
    iconName,
    title,
    subtitle = '',
    items,
    closeText = t('action-sheet.cancel'),
  }) {
    if (!this.#dialog) return;
    this.#items = items;
    const itemsHTML = items
      .map((item, index) => {
        return html`<button
          data-index="${index}"
          class="ripple action-sheet__row action-sheet__action ${item.variant ? `action-sheet__action--${item.variant}` : 'action-sheet__action--default'}"
        >
          <div class="action-sheet__action-icon">${icon(item.iconName)}</div>
          <div class="action-sheet__action-text">
            <div class="action-sheet__action-label">${item.text}</div>
            ${
              item.description
                ? html`<div class="action-sheet__action-description">
                    ${item.description}
                  </div>`
                : ''
            }
          </div>
        </button>`;
      })
      .join('');

    this.#dialog.innerHTML = html`
      <div class="action-sheet__handle">
        <span></span>
      </div>
      <header class="action-sheet__header action-sheet__row">
        <div class="action-sheet__thumbnail">${icon(iconName)}</div>
        <div class="action-sheet__header-text">
          <div class="action-sheet__title">${title}</div>
          ${subtitle ? html`<p class="action-sheet__subtitle">${subtitle}</p>` : ''}
        </div>
      </header>
      <div class="action-sheet__action-list">${itemsHTML}</div>

      <form method="dialog">
        <balam-button text="${closeText}" variant="tertiary"></balam-button>
      </form>
    `;
    this.#dialog.showModal();
  }
}

customElements.define('balam-action-sheet', BalamActionSheet);
