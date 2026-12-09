// public/components/path-row/path-row.js
import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import '../class-marker/class-marker.js';
import '../status-label/status-label.js';

/**
 * Attributes:
 * - `state`: mastered, reviewed, needs-fixing, not-done, not-reviewed, pending,
 *   current or future.
 * - `number`: the class number in the lesson, e.g. `1`.
 * - `name`: the class name, e.g. `Temperatura con signos`.
 * - `href`: route that opens the class. Without it, the row is not a link.
 * - `student`: the student's first name, for the tag on the current class.
 *
 * @example
 * <balam-path-row state="pending" number="1" name="Temperatura con signos"
 *   href="#/class/1"></balam-path-row>
 */
export class BalamPathRow extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'future';
    const number = this.getAttribute('number') ?? '';
    const name = this.getAttribute('name') ?? '';
    const href = this.getAttribute('href') ?? '';
    const student = this.getAttribute('student') ?? '';

    // The "Ana va aquí" tag, only on the current class
    const tag =
      state === 'current'
        ? /* HTML */ `<span class="path-row__tag">
            ${icon('edit')} ${student} ${t('path-row.here')}
          </span>`
        : '';

    const marker = `<balam-class-marker state="${state}"></balam-class-marker>`;
    const text = /* HTML */ `
      <span class="path-row__text">
        ${tag}
        <span class="path-row__label"> ${t('path-row.class')} ${number} </span>
        <span class="path-row__title"> ${name} </span>
        <balam-status-label state="${state}"></balam-status-label>
      </span>
    `;

    // Without a route there is nowhere to go: no link, no arrow (ADR 0019)
    this.innerHTML =
      href === ''
        ? `<div class="path-row path-row--${state}">${marker}${text}</div>`
        : `<a class="path-row path-row--${state} ripple" href="${href}">${marker}${text}${icon('chevron-right')}</a>`;
  }
}

customElements.define('balam-path-row', BalamPathRow);
