// public/components/lesson-block/lesson-block.js
import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/**
 * Attributes:
 * - `state`: open, done or coming-soon (from `lessonState()`).
 * - `unit`: the unit number, e.g. `1`.
 * - `lesson`: the lesson number, e.g. `1`.
 * - `name`: the lesson name, e.g. `Números positivos y negativos`.
 * - `href` (optional): what tapping the name opens, e.g. `#/progress?child=ana-123`.
 * - `guide` (optional): what the book opens, e.g. `#/guide?child=ana-123`.
 * - `next` (optional): name of the lesson that follows, under the flag of
 *   "Fin de la lección" at the end.
 *
 * The classes go inside the tag.
 *
 * @example
 * <balam-lesson-block state="open" unit="1" lesson="1"
 *   name="Números positivos y negativos"
 *   next="Adición y sustracción de números positivos y negativos">
 *   <balam-path-node state="mastered" number="1" …></balam-path-node>
 * </balam-lesson-block>
 */
export class BalamLessonBlock extends HTMLElement {
  connectedCallback() {
    const state = this.getAttribute('state') ?? 'coming-soon';
    const unit = this.getAttribute('unit') ?? '';
    const lesson = this.getAttribute('lesson') ?? '';
    const name = this.getAttribute('name') ?? '';
    const href = this.getAttribute('href');
    const guide = this.getAttribute('guide');
    const next = this.getAttribute('next');
    const classes = this.innerHTML; // the classes written inside the tag

    const heading = /* HTML */ `
      <span class="lesson-block__unit">
        ${t('lesson-block.unit')} ${unit}, ${t('lesson-block.lesson')} ${lesson}
      </span>
      <span class="lesson-block__title">${name}</span>
      ${
        state === 'coming-soon'
          ? `<span class="lesson-block__unit">${t('lesson-block.coming-soon')}</span>`
          : ''
      }
    `;
    const header = /* HTML */ `
      <div class="lesson-block__sticky">
        <div class="lesson-block__header">
          ${
            href
              ? `<a class="lesson-block__heading" href="${href}">${heading}</a>`
              : `<div class="lesson-block__heading">${heading}</div>`
          }
          ${
            guide
              ? `<a class="lesson-block__guide" href="${guide}" aria-label="${t('guide.title')}">${icon('book')}</a>`
              : ''
          }
        </div>
      </div>
    `;

    // Coming soon has no classes to show
    if (state === 'coming-soon') {
      this.innerHTML = /* HTML */ `
        <div class="lesson-block lesson-block--coming-soon">${header}</div>
      `;
      return;
    }

    // Always open: the family only scrolls, and the header stays on top
    this.innerHTML = /* HTML */ `
      <section class="lesson-block lesson-block--${state}">
        ${header}
        <div class="lesson-block__classes">
          ${classes}
          <div class="lesson-block__end">
            <span class="lesson-block__flag">${icon('flag')}</span>
            <span>${t('lesson-block.end')}</span>
            ${next ? `<span class="lesson-block__next">${next}</span>` : ''}
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('balam-lesson-block', BalamLessonBlock);
