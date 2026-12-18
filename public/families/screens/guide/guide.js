/**
 * @file Guide screen: every exercise of the lesson, class by class, to look
 * up any task (ADR 0059). Only to read: nothing is marked here.
 */

import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';
import {
  lessonTitle,
  placeText,
} from '../../../components/lesson-block/lesson-block.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { bookNumber, classNumber } from '../../../js/lessons.js';
import { loadLessons } from '../../../js/lessons/load-lessons.js';
import { gradeOfGroup } from '../../../js/lessons/grades-to-load.js';
import { findChild } from '../../js/child-task.js';

/**
 * Draws one exercise, with the number it has in the book.
 * @param {number} lesson - The lesson number, e.g. `2`.
 * @param {import('../../../js/lessons/grade-7/index.js').LessonClass['exercises'][number]} exercise
 * @returns {string} HTML of the exercise.
 */
function drawExercise(lesson, exercise) {
  const number = bookNumber(lesson, exercise.number);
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
 * Shows the guide of one lesson:
 * `#/guide?child=ana-123&grade=7&unit=1&lesson=2`. An X on top closes it,
 * like the other lesson screens.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`, to go back to its path,
 *   `grade` (the group's if missing), `unit` (1 if missing) and `lesson`.
 */
export async function showGuide(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }

  const grade = Number(params.get('grade')) || gradeOfGroup(child.groupId);
  const lessons = await loadLessons([grade]);
  if (lessons.length === 0) {
    location.replace(`#/path?child=${child.id}`);
    return;
  }
  // An unknown unit or lesson in the route shows the first lesson
  const shown =
    lessons.find(
      (item) =>
        item.unit === Number(params.get('unit') ?? 1) &&
        item.lesson === Number(params.get('lesson')),
    ) ?? lessons[0];
  const { unit, lesson, classes: lessonClasses } = shown;
  const title = lessonTitle(shown);
  const place = placeText(unit, lesson);
  const classes = lessonClasses
    .map(
      ({ id, shortName, exercises }) => /* HTML */ `
        <section class="guide__class">
          <h2 class="guide__heading">
            <span class="guide__number"
              >${t('path-row.class')} ${classNumber(id)}</span
            >
            ${shortName}
          </h2>
          ${exercises.map((exercise) => drawExercise(lesson, exercise)).join('')}
        </section>
      `,
    )
    .join('');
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
