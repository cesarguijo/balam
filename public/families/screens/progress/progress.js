/**
 * @file Progress tab: a short summary of the child's progress. The lesson the
 * child is learning, the grade of the current partial (ADR 0032), what the teacher asked to fix with what the child needs
 * help with (ADR 0026, ADR 0028), the one task to do now (ADR 0019), the
 * newest class and a button to the full path.
 */

import '../../../components/path-row/path-row.js';
import '../../../components/progress-bar/progress-bar.js';
import '../../../components/button/button.js';
import { loader } from '../../../components/loader/loader.js';
import { t } from '../../../js/i18n/es.js';
import { getChildProgress } from '../../../js/progress.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  oldestPendingTask,
  summaryTasks,
  tasksToFix,
  findToFix,
} from '../../../progress/js/task-state.js';
import { rowState } from '../../../progress/js/row-state.js';
import { studentGrade } from '../../../progress/js/student-grade.js';
import { currentPartial } from '../../../progress/js/current-partial.js';
import { today } from '../../../js/today.js';
import { SCHOOL_YEAR, toDay } from '../../../js/school-calendar.js';
import { buildTasks, TOTAL_CLASSES } from '../../js/child-task.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Family} Family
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
        href="#/help?child=${child.id}&class=${lessonClass.id}&exercise=${wrong[0].number}"
      >
        ${t('summary.how-to-help')} ${child.name}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  `;
}

/**
 * Draws one task as a path row inside a card. The task to do now and a task
 * to fix open the task screen; the newest class opens the path.
 * @param {ClassTask} task - The task to draw.
 * @param {boolean} isNow - True for the task to do now.
 * @param {TaskProgress} progress - The child's progress, for the wrong exercises.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the card.
 */
function drawCard(task, isNow, progress, child) {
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
        href="${isNow || task.state === 'pending' || task.state === 'needsFixing' ? `#/task?child=${child.id}&class=${lessonClass.id}` : `#/path?child=${child.id}`}"
      ></balam-path-row>
      ${help}
    </div>
  `;
}

/**
 * Draws "What to fix": the classes the teacher asked to fix, each with what
 * the child needs help with. Nothing when there is nothing to fix. It goes
 * first: the teacher asks to fix before moving on (ADR 0028).
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the section, or an empty text.
 */
function drawToFix(tasks, progress, child) {
  const toFix = tasksToFix(tasks);
  if (toFix.length === 0) return '';
  const cards = toFix
    .map((task) => drawCard(task, false, progress, child))
    .join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('help.fix-title')}</h3>
      ${cards}
    </section>
  `;
}

/**
 * Draws "What to do now": the task to do now and the newest class, or a
 * message when the child is up to date.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the section.
 */
function drawNow(tasks, progress, child) {
  const now = oldestPendingTask(tasks);
  const upToDate = now
    ? ''
    : `<p class="progress__message">${child.name} ${t('task.up-to-date')}</p>`;
  // A class to fix is already in "What to fix"
  const cards = summaryTasks(tasks)
    .filter((task) => task.state !== 'needsFixing')
    .map((task) => drawCard(task, task === now, progress, child))
    .join('');

  return /* HTML */ `
    <section class="progress__now">
      <h3 class="progress__heading">${t('summary.now')}</h3>
      ${upToDate} ${cards}
    </section>
  `;
}

/**
 * Draws the grades of the finished partials, under the course bar (ADR 0045).
 * Only finished ones: the grade of the open partial drops when the next one
 * starts, which confuses families; a finished partial's grade only goes up.
 * Each grade shows its two halves, homework and mastery.
 * @param {TaskProgress} progress - The child's progress.
 * @returns {string} HTML of the grades.
 */
function drawGrade(progress) {
  const open = currentPartial(today(), SCHOOL_YEAR.offWeeks);
  // The 4th partial has no exam week: it ends with the school year
  const yearOver = today() > toDay(SCHOOL_YEAR.lastDay);
  const finished = [1, 2, 3, 4].filter(
    (partial) => partial < open || (partial === 4 && yearOver),
  );
  // A late student has no grade for the partials before entering (ADR 0048)
  const graded = finished.flatMap((partial) => {
    const grade = studentGrade(progress, {
      yearEndPosition: TOTAL_CLASSES,
      partial,
      classes: CLASSES,
    });
    return grade ? [{ partial, ...grade }] : [];
  });
  if (graded.length === 0) {
    return `<p class="progress__detail">${t('progress.grade-later')}</p>`;
  }
  const accumulated = graded.reduce((sum, g) => sum + g.total, 0);
  const remaining = Math.max(280 - accumulated, 0);
  const gradeRows = graded
    .map((grade) => {
      return /* HTML */ `
        <p class="progress__detail">
          ${t('progress.grade')} ${grade.partial}:
          <strong>${grade.total}</strong>
          (${t('progress.homework')} ${grade.homework} ·
          ${t('progress.mastery')} ${grade.mastery})
        </p>
      `;
    })
    .join('');
  const summary = /* HTML */ `
    <p class="progress__detail progress__summary">
      ${t('progress.accumulated')}: <strong>${accumulated}</strong> / 280 ·
      ${t('progress.remaining')}: <strong>${remaining}</strong>
    </p>
  `;
  // The target of 280 only makes sense with every partial
  return graded.length === finished.length ? gradeRows + summary : gradeRows;
}

/**
 * Draws the summary: the lesson the child is learning, the course bar, what
 * to do now and the button to the path.
 * @param {TaskProgress} progress - The child's progress.
 * @param {boolean} offline - `true` if it is the copy on the phone; a warning says it may be out of date.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the summary.
 */
function drawSummary(progress, offline, child) {
  const tasks = buildTasks(progress);
  // The newest class: the one the group is on today
  const number = tasks.length;
  const lesson = UNITS_7[0].lessons[0];
  const warning = offline
    ? `<p class="progress__warning" role="status">${t('progress.cached')}</p>`
    : '';

  return /* HTML */ `
    <div class="progress">
      ${warning}
      <header class="progress__header">
        <p class="progress__detail">${child.name} ${t('summary.learning')}</p>
        <h2 class="progress__title">${lesson.title}</h2>
        <balam-progress-bar
          type="course"
          value="${number}"
          max="${TOTAL_CLASSES}"
          label="${t('progress.course')}"
        ></balam-progress-bar>
        <p class="progress__detail">
          ${t('progress.class')} ${number} ${t('progress.of')} ${TOTAL_CLASSES}
        </p>
        ${drawGrade(progress)}
      </header>
      ${drawToFix(tasks, progress, child)} ${drawNow(tasks, progress, child)}
      <balam-button
        class="progress__path"
        text="${t('summary.see-path')}"
        icon="map"
        variant="secondary"
        data-route="#/path?child=${child.id}"
      ></balam-button>
    </div>
  `;
}

/**
 * Draws a short message in the middle, with the retry button.
 * @param {string} text - The message, already translated.
 * @returns {string} HTML of the message.
 */
function drawMessage(text) {
  return /* HTML */ `
    <div class="progress progress_centered">
      <p class="progress__message">${text}</p>
      <balam-button
        text="${t('progress.retry')}"
        variant="secondary"
        data-progress-retry
      ></balam-button>
    </div>
  `;
}

/**
 * Shows the selected child's summary inside the content area of the family
 * layout. It reads the child's progress (one read, ADR 0024) and saves the
 * copy the path screen uses.
 * @param {HTMLElement} container - The layout's `<main>`, where the summary is drawn.
 * @param {Family} _family - Not used: the summary needs only the selected child.
 * @param {Child} child - The selected child.
 */
export async function showProgress(container, _family, child) {
  container.dataset.childId = child.id;
  container.innerHTML = /* HTML */ `
    <div class="progress progress_centered" role="status">
      ${loader()}
      <p class="progress__message">${t('progress.loading')}</p>
    </div>
  `;

  let html;
  try {
    const { progress, offline } = await getChildProgress(child.id);
    html = drawSummary(progress, offline, child);
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    html = drawMessage(
      t(error.type === 'offline' ? 'progress.offline' : 'progress.error'),
    );
  }

  // The family may have picked another child while waiting
  if (container.dataset.childId !== child.id) return;
  container.innerHTML = html;
  container
    .querySelector('[data-progress-retry]')
    ?.addEventListener('click', () => showProgress(container, _family, child));
  const path = container.querySelector('.progress__path');
  path?.addEventListener('click', () => {
    location.hash = path.getAttribute('data-route') ?? '#/progress';
  });
}
