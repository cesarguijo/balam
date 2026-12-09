// public/components/status-label/status-label.js
import { t } from '../../js/i18n/es.js';

/**
 * Attributes:
 * - `state`: mastered, reviewed, needs-fixing, not-done, not-reviewed, pending, current
 *   or future. `current` is the class the student is on now.
 *
 * @example
 * <balam-status-label state="pending"></balam-status-label>
 */
export class BalamStatusLabel extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'future';
    this.innerHTML = /* HTML */ `
      <span class="status-label status-label--${state}">
        ${t(`status-label.${state}`)}
      </span>
    `;
  }
}

customElements.define('balam-status-label', BalamStatusLabel);
