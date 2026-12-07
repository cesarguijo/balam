/**
 * @file Guide screen: every exercise of the lesson, class by class, to look
 * up any task (ADR 0059). Only to read: nothing is marked here.
 */

import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { bookNumber } from '../../../js/lessons.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { findChild, LESSON_NUMBER } from '../../js/child-task.js';

/**
 * Draws one exercise, with the number it has in the book.
 * @param {(typeof CLASSES)[number]['exercises'][number]} exercise
 * @returns {string} HTML of the exercise.
 */
function drawExercise(exercise) {
  const number = bookNumber(LESSON_NUMBER, exercise.number);
  return exerciseBlock({ ...exercise, number });
}

/**
 * Shows the gray words next to the X only when the big title has gone up,
 * out of sight. `IntersectionObserver` tells when an element is seen or not.
 * @param {HTMLElement} app - Where the guide is drawn.
 */
function showPlaceOnScroll(app) {
  const top = app.querySelector('.guide__top');
  const intro = app.querySelector('.guide__intro');
  if (!(top instanceof HTMLElement) || !intro) return;

  new IntersectionObserver(
    ([entry]) =>
      top.classList.toggle('guide__top_scrolled', !entry.isIntersecting),
    { rootMargin: `-${top.offsetHeight}px 0px 0px 0px` }, // under the X
  ).observe(intro);
}

/**
 * Shows the guide: `#/guide?child=ana-123`. An X on top closes it, like the
 * other lesson screens.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child` from the route, to go back to its path.
 */
export async function showGuide(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }

  const { unit, lessons } = UNITS_7[0];
  const { lesson, title } = lessons[0];
  const place = `${t('lesson-block.unit')} ${unit}, ${t('lesson-block.lesson')} ${lesson}`;
  const classes = CLASSES.map(
    ({ number, shortName, exercises }) => /* HTML */ `
      <section class="guide__class">
        <h2 class="guide__heading">
          <span class="guide__number">${t('path-row.class')} ${number}</span>
          ${shortName}
        </h2>
        ${exercises.map(drawExercise).join('')}
      </section>
    `,
  ).join('');
  app.innerHTML = /* HTML */ `
    <header class="guide__top">
      <a
        class="icon-button icon-button--outline ripple"
        href="#/path?child=${child.id}"
        aria-label="${t('lesson-top.close')}"
      >
        ${icon('x')}
      </a>
      <p class="guide__place" aria-hidden="true">${place}</p>
    </header>
    <main class="guide">
      <div class="guide__intro">
        <p class="guide__unit">${place}</p>
        <h1 class="guide__title">${title}</h1>
      </div>
      ${classes}
    </main>
  `;
  window.scrollTo(0, 0);
  showPlaceOnScroll(app);
}
