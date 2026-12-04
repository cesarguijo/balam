// public/components/progress-bar/progress-bar.js

/**
 * Attributes:
 * - `type`: course (one bar) or steps (one segment per step).
 * - `value`: how many are done, e.g. `12`.
 * - `max`: how many there are in all, e.g. `115`.
 * - `label`: what the bar measures, already translated. Screen readers
 *   say it; on screen, the text next to the bar says it.
 *
 * @example
 * <balam-progress-bar type="course" value="12" max="115"
 *   label="Avance del curso"></balam-progress-bar>
 */
export class BalamProgressBar extends HTMLElement {
  connectedCallback() {
    const type = this.getAttribute('type') ?? 'course';
    const value = Number(this.getAttribute('value') ?? 0);
    const max = Number(this.getAttribute('max') ?? 1);
    const label = this.getAttribute('label') ?? '';

    if (type === 'course') {
      this.innerHTML = /* HTML */ `
        <progress
          class="progress-bar progress-bar--course"
          value="${value}"
          max="${max}"
          aria-label="${label}"
        ></progress>
      `;
      return;
    }

    // Steps: one segment per step; the first `value` ones are done
    const segments = Array.from(
      { length: max },
      (_, index) =>
        `<span class="progress-bar__step ${index < value ? 'progress-bar__step--done' : ''}"></span>`,
    ).join('');

    this.innerHTML = /* HTML */ `
      <div
        class="progress-bar progress-bar--steps"
        role="progressbar"
        aria-valuenow="${value}"
        aria-valuemax="${max}"
        aria-label="${label}"
      >
        ${segments}
      </div>
    `;
  }
}

customElements.define('balam-progress-bar', BalamProgressBar);
