/**
 * @file <balam-path-node> component: one class on the winding path. A circle
 * with the class number (a star on the current one), a ring with one piece per exercise, and a small
 * badge with the state.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import { progressRing } from '../progress-ring/progress-ring.js';

/** Icon of each state's badge. */
const iconNames = {
  mastered: 'award',
  reviewed: 'only-check',
  'not-reviewed': 'hourglass',
  done: 'only-check',
  'needs-fixing': 'pencil',
  'not-done': 'clipboard-text',
  current: 'play',
  pending: 'clipboard-text',
  future: 'lock',
};

/**
 * Attributes:
 * - `state`: mastered, reviewed, needs-fixing, not-done, not-reviewed, pending,
 *   current, future or done (a practice only class the family finished).
 * - `number`: the class number in the lesson, e.g. `1`.
 * - `name`: the class name, e.g. `Recta numérica`. Only screen readers say it.
 * - `href`: route that opens the class. Without it, it is not a link.
 * - `exercises` and `done`: how many pieces the ring has (one per practice of
 *   each exercise) and how many are done. They draw the ring (ADR 0053).
 *
 * @example
 * <balam-path-node state="current" number="3" name="Recta numérica"
 *   href="#/task" exercises="3" done="1"></balam-path-node>
 */
export class BalamPathNode extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'future';
    const number = this.getAttribute('number') ?? '';
    const name = this.getAttribute('name') ?? '';
    const href = this.getAttribute('href') ?? '';
    const exercises = Number(this.getAttribute('exercises') ?? 0);
    const done = Number(this.getAttribute('done') ?? 0);

    const label = t(`status-label.${state}`);
    // The current class has a hopping star instead of its number: "tap here"
    const center =
      state === 'current'
        ? `<span class="path-node__star">${icon('star')}</span>`
        : number;

    const content = /* HTML */ `
      <span class="path-node__button">
        ${exercises > 0 ? progressRing(done, exercises) : ''}
        <span class="path-node__disc">${center}</span>
        <span class="path-node__badge">
          ${icon(iconNames[state] ?? iconNames.future)}
        </span>
      </span>
      <span class="path-node__label">${label}</span>
    `;
    // What the drawing says, in words, e.g. "Clase 3, Recta numérica: En curso"
    const words = `${t('path-row.class')} ${number}, ${name}: ${label}`;

    this.innerHTML =
      href === ''
        ? `<div class="path-node path-node--${state}" role="img" aria-label="${words}">${content}</div>`
        : `<a class="path-node path-node--${state}" href="${href}" aria-label="${words}">${content}</a>`;
  }
}

customElements.define('balam-path-node', BalamPathNode);
