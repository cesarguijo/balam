/**
 * @file Progress tab: a short summary of the child's progress. The current
 * class, the one task to do now (ADR 0019) and a button to the full path.
 */

import '../../../components/path-row/path-row.js';
import '../../../components/button/button.js';
import { loader } from '../../../components/loader/loader.js';
import { t } from '../../../js/i18n/es.js';
import { getChildProgress } from '../../../js/progress.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  currentClassNumber,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { buildTasks, TOTAL_CLASSES } from '../../js/child-task.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../js/family-session.js').Family} Family
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws "What to do now": the oldest pending task, which opens the task
 * screen, or a message when the child is up to date.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the section.
 */
function drawNow(tasks, child) {
  const task = oldestPendingTask(tasks);
  const lessonClass = CLASSES.find((value) => value.id === task?.classId);
  const content = lessonClass
    ? /* HTML */ `
        <balam-path-row
          state="current"
          number="${lessonClass.number}"
          name="${lessonClass.shortName}"
          student="${child.name}"
          href="#/task?child=${child.id}"
        ></balam-path-row>
      `
    : `<p class="summary__message">${child.name} ${t('task.up-to-date')}</p>`;

  return /* HTML */ `
    <section class="summary__now">
      <h3 class="summary__heading">${t('summary.now')}</h3>
      ${content}
    </section>
  `;
}

/**
 * Draws the summary: whose progress it is, the current class, what to do
 * now and the button to the path.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {boolean} offline - `true` if it is the copy on the phone; a warning says it may be out of date.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the summary.
 */
function drawSummary(tasks, offline, child) {
  const warning = offline
    ? `<p class="summary__warning" role="status">${t('progress.cached')}</p>`
    : '';

  return /* HTML */ `
    <div class="summary">
      ${warning}
      <header class="summary__header">
        <h2 class="summary__title">${t('summary.of')} ${child.name}</h2>
        <p class="summary__detail">
          ${t('progress.class')} ${currentClassNumber(tasks)}
          ${t('progress.of')} ${TOTAL_CLASSES}
        </p>
      </header>
      ${drawNow(tasks, child)}
      <balam-button
        class="summary__path"
        text="${t('summary.see-path')}"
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
    <div class="summary summary_centered">
      <p class="summary__message">${text}</p>
      <balam-button
        text="${t('progress.retry')}"
        variant="secondary"
        data-summary-retry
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
export async function showSummary(container, _family, child) {
  container.dataset.childId = child.id;
  container.innerHTML = /* HTML */ `
    <div class="summary summary_centered" role="status">
      ${loader()}
      <p class="summary__message">${t('progress.loading')}</p>
    </div>
  `;

  let html;
  try {
    const { progress, offline } = await getChildProgress(child.id);
    html = drawSummary(buildTasks(progress), offline, child);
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
    .querySelector('[data-summary-retry]')
    ?.addEventListener('click', () => showSummary(container, _family, child));
  const path = container.querySelector('.summary__path');
  path?.addEventListener('click', () => {
    location.hash = path.getAttribute('data-route') ?? '#/progress';
  });
}
