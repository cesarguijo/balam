// public/components/class-marker/class-marker.js
import { icon } from '../../js/icons.js';

/** Icon drawn on the stone for each state. `current` uses a dedicated SVG asset. */
const iconNames = {
  mastered: 'ek-star',
  reviewed: 'only-check',
  'not-reviewed': 'clock',
  pending: 'edit',
  'needs-fixing': 'alert-triangle',
  'not-done': 'alert-triangle',
  future: 'lock',
  'to-do': 'edit',
  done: 'only-check',
};

/**
 * Attributes:
 * - `state`: mastered, reviewed, needs-fixing, not-done, not-reviewed, pending,
 *   current, future, to-do or done.
 *
 * @example
 * <balam-class-marker state="pending"></balam-class-marker>
 */
export class BalamClassMarker extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'future';
    const iconName = iconNames[state] ?? iconNames.future;
    const drawing =
      state === 'current'
        ? `<img src="/img/class-marker/current.svg" alt="" />`
        : icon(iconName);

    this.innerHTML = /* HTML */ `
      <span class="class-marker class-marker--${state}" aria-hidden="true">
        ${drawing}
      </span>
    `;
  }
}

customElements.define('balam-class-marker', BalamClassMarker);
