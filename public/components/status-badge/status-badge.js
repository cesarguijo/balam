// public/components/status-badge/status-badge.js
import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/**
 * Icon of each state: the same one its class-marker stone shows.
 * @type {Record<string, string>}
 */
const ICONS = {
  pending: 'edit',
  'needs-fixing': 'alert-triangle',
};

/**
 * The state of the task the help screen talks about, as a round pill with
 * an icon. Only the two states a pending task can have.
 *
 * Attributes:
 * - `state`: pending or needs-fixing.
 *
 * @example
 * <balam-status-badge state="needs-fixing"></balam-status-badge>
 */
export class BalamStatusBadge extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'pending';
    this.innerHTML = /* HTML */ `
      <span class="status-badge status-badge--${state}">
        ${icon(ICONS[state] ?? ICONS.pending)} ${t(`status-label.${state}`)}
      </span>
    `;
  }
}

customElements.define('balam-status-badge', BalamStatusBadge);
