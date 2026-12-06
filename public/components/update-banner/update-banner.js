/**
 * @file Notice that a new version of Balam was deployed, with a button to
 * load it (ADR 0037). Used by both apps; it lives outside `#app`, so it
 * stays while the screens change.
 */

import { t } from '../../js/i18n/es.js';
import { isNewVersion, readVersion, updateApp } from '../../js/app-update.js';

/**
 * Hidden until the server has a newer version than the one running. It
 * checks when the app opens and every time the family or the teacher comes
 * back to it, because Android keeps the app open in the background and does
 * not load it again.
 */
export class BalamUpdateBanner extends HTMLElement {
  /** Stamp of the version running, read once when the app opens. */
  #running = /** @type {string | null} */ (null);

  async connectedCallback() {
    this.#running = await readVersion(false);
    this.#check();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.#check();
    });
  }

  /**
   * Asks the server for its stamp and shows the banner if it is newer.
   */
  async #check() {
    const latest = await readVersion(true);
    if (isNewVersion(this.#running, latest)) this.#show(latest);
  }

  /**
   * Draws the banner. Drawn only once, even if it is checked again.
   */
  #show(latest) {
    if (this.querySelector('.update-banner')) return;

    this.innerHTML = /* HTML */ `
      <div
        class="update-banner"
        role="region"
        aria-label="${t('updateBanner.label')}"
      >
        <p class="update-banner__text text-body">
          ${t('updateBanner.text')}
          <span class="update-banner__version">${latest}</span>
        </p>
        <button class="update-banner__update text-label" type="button">
          ${t('updateBanner.update')}
        </button>
      </div>
    `;

    this.querySelector('.update-banner__update')?.addEventListener(
      'click',
      () => updateApp(),
    );
  }
}

customElements.define('balam-update-banner', BalamUpdateBanner);
