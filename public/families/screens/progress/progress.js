/**
 * @file Progress screen (ADR 0055): how the child is doing. The lesson, the
 * course bar, the grades (ADR 0045, ADR 0055) and what the
 * teacher asked to fix (ADR 0026). It opens from the lesson's banner on the
 * path.
 */

import { classNumber } from '../../../js/lessons.js';
import '../../../components/path-row/path-row.js';
import '../../../components/progress-bar/progress-bar.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { getSavedProgress } from '../../../js/progress.js';
import { lessonTitle } from '../../../components/lesson-block/lesson-block.js';

import {
  countDoneClasses,
  tasksNotDone,
  tasksToFix,
  findToFix,
} from '../../../progress/js/task-state.js';
import { rowState } from '../../../progress/js/row-state.js';
import {
  accumulatedPoints,
  gradesSoFar,
  partialsSoFar,
  PASSING_POINTS,
  YEAR_POINTS,
} from '../../js/family-grades.js';
import { today } from '../../../js/today.js';
import { getTopicsToReview } from '../../js/saved-steps.js';
import { buildTasks, findChild, loadChildPath } from '../../js/child-task.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Child} Child
 * @typedef {import('../../js/child-task.js').ChildPath} ChildPath
 */

/**
 * Draws the box under a task to fix: the skills of the exercises that went
 * wrong and a link to the help of the first one. Nothing if the teacher did
 * not say which exercises went wrong.
 * @param {ChildPath['classes'][number]} lessonClass - The class of the task.
 * @param {string[]} wrongExercises - From the progress, e.g. ["g7-c003-e2"].
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the box, or an empty text.
 */
function drawHelp(lessonClass, wrongExercises, child) {
  const wrong = findToFix(lessonClass, wrongExercises).map(
    (toFix) => toFix.exercise,
  );
  if (wrong.length === 0) return '';

  return /* HTML */ `
    <div class="progress__help">
      <p class="progress__help-title">
        ${child.name} ${t('summary.needs-help')}
      </p>
      <ul class="progress__skills">
        ${wrong.map((exercise) => `<li>${exercise.skill}</li>`).join('')}
      </ul>
      <a
        class="progress__help-link ripple"
        href="#/task?child=${child.id}&class=${lessonClass.id}"
      >
        ${t('summary.how-to-help')} ${child.name}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  `;
}

/**
 * Draws one task as a path row inside a card. It opens the task
 * screen.
 * @param {ClassTask} task - The task to draw.
 * @param {TaskProgress} progress - The child's progress, for the wrong exercises.
 * @param {Child} child - The selected child.
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {string} HTML of the card.
 */
function drawCard(task, progress, child, path) {
  const lessonClass = path.classes.find((value) => value.id === task.classId);
  if (!lessonClass) return '';
  const help =
    task.state === 'needsFixing'
      ? drawHelp(lessonClass, progress.wrongExercises, child)
      : '';

  // No currentId: the summary shows the real state, without the "Ana va aquí" tag
  return /* HTML */ `
    <div class="progress__card">
      <balam-path-row
        state="${rowState({
          task,
          currentId: null,
          isPracticeOnly: Boolean(lessonClass.introPractice),
        })}"
        number="${classNumber(lessonClass.id)}"
        name="${lessonClass.shortName}"
        href="#/task?child=${child.id}&class=${lessonClass.id}"
      ></balam-path-row>
      ${help}
    </div>
  `;
}

/**
 * Draws the classes the teacher saw not done (ADR 0078). Nothing when every
 * class was done.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {string} HTML of the section, or an empty text.
 */
function drawNotDone(tasks, progress, child, path) {
  const notDone = tasksNotDone(tasks);
  if (notDone.length === 0) return '';
  const cards = notDone
    .map((task) => drawCard(task, progress, child, path))
    .join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('summary.not-done')}</h3>
      ${cards}
    </section>
  `;
}

/**
 * Draws "What to fix": the classes the teacher asked to fix, each with what
 * the child needs help with. Nothing when there is nothing to fix.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {string} HTML of the section, or an empty text.
 */
function drawToFix(tasks, progress, child, path) {
  const toFix = tasksToFix(tasks);
  if (toFix.length === 0) return '';
  const cards = toFix
    .map((task) => drawCard(task, progress, child, path))
    .join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('help.fix-title')}</h3>
      ${cards}
    </section>
  `;
}

/**
 * Draws the topics missed in the unit exams, each with a link to its class
 * (ADR 0129). Nothing when there are none.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the section, or an empty text.
 */
function drawToReview(child) {
  const topics = getTopicsToReview(child.id);
  if (topics.length === 0) return '';
  const links = topics
    .map(
      ({ classId, name }) =>
        `<a class="flat-button flat-button--secondary" href="#/task?child=${child.id}&class=${classId}">${name}</a>`,
    )
    .join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('summary.to-review')}</h3>
      <p class="progress__detail">${t('summary.to-review-note')}</p>
      ${links}
    </section>
  `;
}

/**
 * Draws one card with a bar: its name, the number and how full it is.
 * @param {object} panel
 * @param {string} panel.title - e.g. "Nota del parcial 1".
 * @param {number} panel.value - e.g. 80.
 * @param {number} panel.max - e.g. 100.
 * @param {string} [panel.unit] - After the numbers, e.g. "clases".
 * @param {string} [panel.top] - HTML above the title.
 * @param {string} [panel.detail] - HTML under the bar.
 * @returns {string} HTML of the card.
 */
function drawPanel({ title, value, max, unit = '', top = '', detail = '' }) {
  return /* HTML */ `
    <section class="progress__panel">
      ${top}
      <div class="progress__body">
        <div class="progress__row">
          <h2 class="progress__title">${title}</h2>
          <p class="progress__badge">
            ${value} ${t('progress.of')} ${max} ${unit}
          </p>
        </div>
        <balam-progress-bar
          type="course"
          value="${value}"
          max="${max}"
          label="${title}"
        ></balam-progress-bar>
        ${detail}
      </div>
    </section>
  `;
}

/**
 * Draws the grades: each finished partial and the open one "so far"
 * (ADR 0055), with their two halves, homework and mastery (ADR 0045).
 * @param {TaskProgress} progress - The child's progress.
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {string} HTML of the cards.
 */
function drawGrade(progress, path) {
  const partials = partialsSoFar(today());
  const graded = gradesSoFar(progress, today(), path);
  if (graded.length === 0) {
    return `<p class="progress__detail">${t('progress.grade-later')}</p>`;
  }
  const cards = graded
    .map((grade) =>
      drawPanel({
        title: `${t('progress.grade')} ${grade.partial}`,
        value: grade.total,
        max: 100,
        detail: /* HTML */ `<p class="progress__detail">
          ${t('progress.homework')} ${grade.homework} · ${t('progress.mastery')}
          ${grade.mastery} ${grade.open ? `· ${t('progress.so-far')}` : ''}
        </p>`,
      }),
    )
    .join('');
  // What is left to pass only makes sense with every partial
  if (graded.length !== partials.length) return cards;

  const accumulated = accumulatedPoints(graded);
  const remaining = Math.max(PASSING_POINTS - accumulated, 0);
  return (
    cards +
    drawPanel({
      title: t('progress.accumulated'),
      value: accumulated,
      max: YEAR_POINTS,
      detail: /* HTML */ `<p class="progress__detail">
        ${t('progress.remaining')}: <strong>${remaining}</strong>
      </p>`,
    })
  );
}

/**
 * Shows the child's progress: `#/progress?child=ana-123`. It uses the copy
 * the path just saved, so it costs no read. Without a copy (the route was
 * opened directly), it goes to the path, which reads it.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child` from the route.
 */
export async function showProgress(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  const progress = child ? getSavedProgress(child.id) : null;
  if (!child || !progress) {
    location.replace('#/path');
    return;
  }

  const path = await loadChildPath(child, progress);
  // A grade with no lessons yet has nothing to show: the path says so
  if (path.lessons.length === 0) {
    location.replace(`#/path?child=${child.id}`);
    return;
  }
  const tasks = buildTasks(path, progress);
  const done = countDoneClasses(tasks);
  const [first] = path.lessons;
  app.innerHTML = /* HTML */ `
    <header class="progress__top">
      <a
        class="icon-button icon-button--outline ripple"
        href="#/path?child=${child.id}"
        aria-label="${t('lesson-top.close')}"
      >
        ${icon('x')}
      </a>
      <h1 class="progress__place">${t('progress.title')} ${child.name}</h1>
    </header>
    <main class="progress">
      ${drawPanel({
        title: `${t('lesson-block.unit')} ${first.unit}`,
        value: done,
        max: path.total,
        unit: t('progress.classes'),
        top: /* HTML */ `<div class="progress__scene">
          <p class="progress__bubble">
            ${child.name} ${t('summary.learning')}
            <strong>${lessonTitle(first)}</strong>
          </p>
        </div>`,
      })}
      ${drawGrade(progress, path)} ${drawNotDone(tasks, progress, child, path)}
      ${drawToFix(tasks, progress, child, path)} ${drawToReview(child)}
    </main>
  `;
  window.scrollTo(0, 0);
}
