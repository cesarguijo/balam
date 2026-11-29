/**
 * @file Invitation to turn on the urgent notices (ADR 0015), shown above the
 * family's sections while the family has not answered the browser.
 */

import { icon } from '../../js/icons.js';
import { t } from '../../js/i18n/es.js';
import { shouldShowPushBanner } from '../../families/js/push.js';
import {
  getCurrentPushStatus,
  enablePush,
} from '../../families/js/family-push.js';

/**
 * Name of the `localStorage` flag that remembers the family closed the
 * banner, so it does not come back every time the app opens.
 */
const DISMISSED_KEY = 'balam-push-banner-dismissed';

/**
 * Invitation to turn on the urgent notices. Works out by itself whether to
 * show (see `shouldShowPushBanner`). "Activar" asks the browser for
 * permission and saves this phone; "Ahora no" closes it for good.
 *
 * Needs the `family` property, set by the family screen, to save the
 * phone with the family's groups.
 */
export class BalamPushBanner extends HTMLElement {
  /** @type {import('../../families/js/family-session.js').Family | undefined} */
  family;

  /**
   * Draws the banner, or nothing if it must not show.
   */
  connectedCallback() {
    const show = shouldShowPushBanner({
      status: getCurrentPushStatus(),
      dismissed: localStorage.getItem(DISMISSED_KEY) === 'yes',
    });
    if (!show) {
      this.innerHTML = '';
      return;
    }

    this.innerHTML = /* HTML */ `
      <div
        class="push-banner"
        role="region"
        aria-label="${t('pushBanner.label')}"
      >
        <div class="push-banner__content">
          <span class="push-banner__icon">${icon('bell')}</span>
          <p class="push-banner__text text-body">${t('pushBanner.text')}</p>
        </div>

        <div class="push-banner__actions">
          <button class="push-banner__dismiss text-label" type="button">
            ${t('pushBanner.dismiss')}
          </button>
          <button class="push-banner__enable text-label" type="button">
            ${t('pushBanner.enable')}
          </button>
        </div>
      </div>
    `;

    this.querySelector('.push-banner__enable')?.addEventListener('click', () =>
      this.#enable(),
    );
    this.querySelector('.push-banner__dismiss')?.addEventListener('click', () =>
      this.#dismiss(),
    );
  }

  /**
   * Asks for permission and saves this phone. Whatever the family answers,
   * the banner closes: if they refused, Cuenta explains how to undo it.
   */
  async #enable() {
    if (!this.family) return;
    await enablePush(this.family);
    this.innerHTML = '';
  }

  /**
   * Closes the banner and remembers it on this phone.
   */
  #dismiss() {
    localStorage.setItem(DISMISSED_KEY, 'yes');
    this.innerHTML = '';
  }
}

customElements.define('balam-push-banner', BalamPushBanner);
