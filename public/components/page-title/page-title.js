// public/components/page-title/page-title.js
/**
 * @file <balam-page-title> component: the back arrow and the screen title,
 * for the start of the app bar. It is the lockup of inner screens: the
 * arrow takes the place of the logo.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/**
 * Attributes:
 * - `text`: the screen title, already translated.
 * - `back`: route to open when there is no previous screen, e.g. `#/groups`.
 *
 * @example
 * <balam-page-title text="Séptimo - 1" back="#/groups"></balam-page-title>
 */
export class BalamPageTitle extends HTMLElement {
  connectedCallback() {
    const leading = this.innerHTML;
    this.innerHTML = /* HTML */ `
      <div class="page-title">
        <button
          class="page-title__back icon-button ripple"
          aria-label="${t('page-title.back')}"
        >
          ${icon('arrow-left')}
        </button>
        ${leading}
        <h1 class="page-title__title">${this.getAttribute('text') ?? ''}</h1>
      </div>
    `;
    this.querySelector('button')?.addEventListener('click', () =>
      this.#goBack(),
    );
  }

  /** Goes to the previous screen; opened directly, goes to `back`. */
  #goBack() {
    location.replace(this.getAttribute('back') ?? '#/');
  }
}

customElements.define('balam-page-title', BalamPageTitle);
