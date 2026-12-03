// public/components/lesson-block/lesson-block.js
import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/**
 * The goal pyramid at the end of the lesson, from Figma. Its colors come
 * from the CSS, so the same drawing is gray while open and purple when done.
 */
const goalPyramid = /* HTML */ `
  <svg
    class="lesson-block__pyramid"
    width="96"
    height="64"
    viewBox="0 0 96 64"
    aria-hidden="true"
  >
    <path
      class="lesson-block__pyramid-body"
      d="M9.6 59.2V48H19.2V36.8H28.8V25.6H38.4V12.8H57.6V25.6H67.2V36.8H76.8V48H86.4V59.2H9.6Z"
      stroke-width="1.6"
    />
    <path
      class="lesson-block__pyramid-steps"
      d="M38.4 25.6H57.6M28.8 36.8H67.2M19.2 48H76.8"
      stroke-width="1.2"
    />
    <path
      class="lesson-block__pyramid-stairs"
      d="M41.6 59.2V25.6H54.4V59.2H41.6Z"
      stroke-width="1.2"
    />
    <path
      class="lesson-block__pyramid-steps"
      d="M44 33.6H52M44 40H52M44 46.4H52M44 52.8H52"
      stroke-width="0.96"
    />
    <path
      class="lesson-block__pyramid-temple"
      d="M43.2 16.8H52.8V25.6H43.2Z"
      stroke-width="1.2"
    />
  </svg>
`;

/**
 * Attributes:
 * - `state`: open, done or coming-soon (from `lessonState()`).
 * - `unit`: the unit number, e.g. `1`.
 * - `lesson`: the lesson number, e.g. `1`.
 * - `name`: the lesson name, e.g. `Números positivos y negativos`.
 * - `mastered`: how many classes are mastered, e.g. `8`.
 * - `total`: how many classes the lesson has, e.g. `8`.
 *
 * The path rows go inside the tag.
 *
 * @example
 * <balam-lesson-block state="open" unit="1" lesson="1"
 *   name="Números positivos y negativos" mastered="1" total="8">
 *   <balam-path-row state="mastered" number="1" …></balam-path-row>
 * </balam-lesson-block>
 */
export class BalamLessonBlock extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'coming-soon';
    const unit = this.getAttribute('unit') ?? '';
    const lesson = this.getAttribute('lesson') ?? '';
    const name = this.getAttribute('name') ?? '';
    const mastered = this.getAttribute('mastered') ?? '0';
    const total = this.getAttribute('total') ?? '0';
    const rows = this.innerHTML; // the path rows written inside the tag

    // e.g. "1 de 8 clases dominadas"
    const count = `${mastered} ${t('lesson-block.of')} ${total} ${t('lesson-block.classes-mastered')}`;

    // The line under the title: only done and coming-soon have one
    const summary = {
      open: '',
      done: count,
      'coming-soon': t('lesson-block.coming-soon'),
    }[state];

    const heading = /* HTML */ `
      <span class="lesson-block__heading">
        <span class="lesson-block__unit"
          >${t('lesson-block.unit')} ${unit}</span
        >
        <span class="lesson-block__title">
          ${t('lesson-block.lesson')} ${lesson}: ${name}
        </span>
        <span class="lesson-block__summary">${summary}</span>
      </span>
    `;

    // Coming soon cannot be opened: a plain box, no <details>
    if (state === 'coming-soon') {
      this.innerHTML = /* HTML */ `
        <div class="lesson-block lesson-block--coming-soon">
          <div class="lesson-block__header">${heading}</div>
        </div>
      `;
      return;
    }

    this.innerHTML = /* HTML */ `
      <details
        class="lesson-block lesson-block--${state}"
        ${state === 'open' ? 'open' : ''}
      >
        <summary class="lesson-block__header">
          ${heading} ${icon('chevron-down')}
        </summary>
        <div class="lesson-block__classes">
          ${rows}
          <div class="lesson-block__goal">
            ${state === 'done' ? icon('ek-star') : ''} ${goalPyramid}
            <span class="lesson-block__goal-title">
              ${t('lesson-block.goal')} ${t('lesson-block.lesson')} ${lesson}
              ${t('lesson-block.completed')}
            </span>
            <span class="lesson-block__goal-count">${count}</span>
          </div>
        </div>
      </details>
    `;
  }
}

customElements.define('balam-lesson-block', BalamLessonBlock);
