/**
 * @file Exercise block component: a book exercise with its slanted tag.
 * Style-only (no Custom Element).
 */

import { t } from '../../js/i18n/es.js';
import { keepTogether } from '../../js/utils.js';
import { illustration } from '../illustration/illustration.js';

/**
 * @typedef {object} Exercise
 * @property {string|number} number - Number shown in the tag, as in the book,
 * such as "1.1".
 * @property {string} prompt - What the exercise asks.
 * @property {string[]} items - The items, in book order: a), b), c)…
 * @property {string | { name: string }} [illustration] - The figure of the
 * book, drawn under the prompt.
 * @property {(string | { name: string })[]} [itemIllustrations] - A figure for
 * each item, drawn under it.
 * @property {boolean} [inClass] - True if it is done in the classroom, with the
 * class material: a note says so under the prompt.
 */

/** Item letters in book order: the first item is a), the second b)… */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * Draws a book exercise. Two types:
 * - task: the prompt and every item, to do the homework.
 * - to-fix: a card with only the items to fix. They keep their book letter,
 *   so the family finds them in the book.
 * @param {Exercise} exercise The exercise to show.
 * @param {number[]} [toFix] Positions of the items to fix, from 0. With it,
 * the block is the to-fix type.
 * @returns {string} HTML of the exercise.
 * @example
 * exerciseBlock(exercise);
 * exerciseBlock(exercise, [1, 3]); // only b) and d)
 */
export function exerciseBlock(exercise, toFix) {
  const tag = /* HTML */ `
    <p class="exercise-block__tag">
      <span class="exercise-block__tag-name">${t('exercise-block.tag')}</span>
      <span class="exercise-block__tag-number">${exercise.number}</span>
    </p>
  `;

  if (toFix) {
    const items = toFix.map((index) =>
      item(exercise.items[index], index, exercise.itemIllustrations?.[index]),
    );
    return /* HTML */ `
      <section class="exercise-block exercise-block--to-fix">
        <h2 class="exercise-block__title">
          ${t('exercise-block.to-fix-title')}
        </h2>
        ${tag}
        <ol class="exercise-block__items">
          ${items.join('')}
        </ol>
      </section>
    `;
  }

  // Some book exercises have no items: then there is no list at all.
  const items = exercise.items.map((text, index) =>
    item(text, index, exercise.itemIllustrations?.[index]),
  );
  const list = items.length
    ? `<ol class="exercise-block__items">${items.join('')}</ol>`
    : '';
  const figure = exercise.illustration
    ? `<figure class="exercise-block__figure">${illustration(exercise.illustration)}</figure>`
    : '';
  const note = exercise.inClass
    ? `<p class="exercise-block__note">${t('exercise-block.in-class')}</p>`
    : '';
  return /* HTML */ `
    <section class="exercise-block exercise-block--task">
      ${tag}
      <p class="exercise-block__prompt">${keepTogether(exercise.prompt)}</p>
      ${note} ${figure} ${list}
    </section>
  `;
}

/**
 * Draws one item with its book letter.
 * @param {string} text The item, such as "30 minutos antes de ahora".
 * @param {number} index Its position in the book, from 0.
 * @param {string | { name: string }} [drawing] Its figure, if it has one.
 * @returns {string} HTML of the item.
 */
function item(text, index, drawing) {
  const figure = drawing
    ? `<div class="exercise-block__item-figure">${illustration(drawing)}</div>`
    : '';
  return /* HTML */ `
    <li class="exercise-block__item">
      <span class="exercise-block__letter">${LETTERS[index]})</span>
      <span>${text}</span>
      ${figure}
    </li>
  `;
}
