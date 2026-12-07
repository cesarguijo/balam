/**
 * @file Worked example component: a solved example in a card, so the
 * family sees how to do the task before practicing. Style-only (no Custom
 * Element).
 */

import { t } from '../../js/i18n/i18n.js';
import { card } from '../card/card.js';
import { illustration } from '../illustration/illustration.js';

/**
 * Draws a worked example: a title, the solved example and its drawing.
 * @param {string} text The solved example. It may have `<b>` tags to mark
 * the answer in bold; it comes from the lesson files, never from a user.
 * @param {string | { name: string }} [illustrationName] Drawing that goes below the text, as
 * the lesson files name it. Without one, only the text shows.
 * @returns {string} HTML of the worked example.
 * @example
 * workedExample(exercise.workedExample.text, exercise.workedExample.illustration);
 */
export function workedExample(text, illustrationName = '') {
  return card(/* HTML */ `
    <div class="worked-example">
      <h2 class="worked-example__title">${t('worked-example.title')}</h2>
      <p class="worked-example__text">${text}</p>
      ${illustration(illustrationName)}
    </div>
  `);
}
