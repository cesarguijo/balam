/**
 * @file Progress screen (ADR 0055): how the child is doing. The lesson, the
 * course bar, the grades (ADR 0045, ADR 0055) and what the
 * teacher asked to fix (ADR 0026). It opens from the lesson's banner on the
 * path.
 */

import '../../../components/page-title/page-title.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/path-row/path-row.js';
import '../../../components/progress-bar/progress-bar.js';
import { t } from '../../../js/i18n/es.js';
import { getSavedProgress } from '../../../js/progress.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  countDoneClasses,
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
import { buildTasks, findChild, TOTAL_CLASSES } from '../../js/child-task.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws the box under a task to fix: the skills of the exercises that went
 * wrong and a link to the help of the first one. Nothing if the teacher did
 * not say which exercises went wrong.
 * @param {(typeof CLASSES)[number]} lessonClass - The class of the task.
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
 * @returns {string} HTML of the card.
 */
function drawCard(task, progress, child) {
  const lessonClass = CLASSES.find((value) => value.id === task.classId);
  if (!lessonClass) return '';
  const help =
    task.state === 'needsFixing'
      ? drawHelp(lessonClass, progress.wrongExercises, child)
      : '';

  // No currentId: the summary shows the real state, without the "Ana va aquí" tag
  return /* HTML */ `
    <div class="progress__card">
      <balam-path-row
        state="${rowState({ task, currentId: null })}"
        number="${lessonClass.number}"
        name="${lessonClass.shortName}"
        href="#/task?child=${child.id}&class=${lessonClass.id}"
      ></balam-path-row>
      ${help}
    </div>
  `;
}

/**
 * Draws "What to fix": the classes the teacher asked to fix, each with what
 * the child needs help with. Nothing when there is nothing to fix.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the section, or an empty text.
 */
function drawToFix(tasks, progress, child) {
  const toFix = tasksToFix(tasks);
  if (toFix.length === 0) return '';
  const cards = toFix.map((task) => drawCard(task, progress, child)).join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('help.fix-title')}</h3>
      ${cards}
    </section>
  `;
}

/**
 * Draws the grades under the course bar: each finished partial and the open
 * one "so far" (ADR 0055), with their two halves, homework and mastery
 * (ADR 0045).
 * @param {TaskProgress} progress - The child's progress.
 * @returns {string} HTML of the grades.
 */
function drawGrade(progress) {
  const partials = partialsSoFar(today());
  const graded = gradesSoFar(progress, today());
  if (graded.length === 0) {
    return `<p class="progress__detail">${t('progress.grade-later')}</p>`;
  }
  const accumulated = accumulatedPoints(graded);
  const remaining = Math.max(PASSING_POINTS - accumulated, 0);
  const gradeRows = graded
    .map((grade) => {
      return /* HTML */ `
        <p class="progress__detail">
          ${t('progress.grade')} ${grade.partial}
          ${grade.open ? t('progress.so-far') : ''}:
          <strong>${grade.total}</strong>
          (${t('progress.homework')} ${grade.homework} ·
          ${t('progress.mastery')} ${grade.mastery})
        </p>
      `;
    })
    .join('');
  const summary = /* HTML */ `
    <p class="progress__detail progress__summary">
      ${t('progress.accumulated')}: <strong>${accumulated}</strong> /
      ${YEAR_POINTS} · ${t('progress.remaining')}:
      <strong>${remaining}</strong>
    </p>
  `;
  // What is left to pass only makes sense with every partial
  return graded.length === partials.length ? gradeRows + summary : gradeRows;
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

  const tasks = buildTasks(progress);
  const done = countDoneClasses(tasks);
  const lesson = UNITS_7[0].lessons[0];
  app.innerHTML = /* HTML */ `
    ${drawAppBar(/* HTML */ `
      <balam-page-title
        text="${t('progress.title')} ${child.name}"
        back="#/path?child=${child.id}"
      ></balam-page-title>
    `)}
    <main class="progress">
      <header class="progress__header">
        <p class="progress__detail">${child.name} ${t('summary.learning')}</p>
        <h2 class="progress__title">${lesson.title}</h2>
        <balam-progress-bar
          type="course"
          value="${done}"
          max="${TOTAL_CLASSES}"
          label="${t('progress.course')}"
        ></balam-progress-bar>
        <p class="progress__detail">
          ${done} ${t('progress.of')} ${TOTAL_CLASSES}
          ${t('progress.classes-done')}
        </p>
        ${drawGrade(progress)}
      </header>
      ${drawToFix(tasks, progress, child)}
    </main>
  `;
  window.scrollTo(0, 0);
}
