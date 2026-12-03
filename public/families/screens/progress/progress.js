/**
 * @file Progress section: the path of the child's classes (ADR 0018, ADR 0024).
 */

import '../../../components/path-row/path-row.js';
import '../../../components/lesson-block/lesson-block.js';
import '../../../components/progress-bar/progress-bar.js';
import { loader } from '../../../components/loader/loader.js';
import { t } from '../../../js/i18n/es.js';
import { getChildProgress } from '../../../js/progress.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { expectedLesson } from '../../../js/lessons.js';
import { SCHOOL_CALENDAR } from '../../../js/school-calendar.js';
import { today } from '../../../js/today.js';
import {
  classTasks,
  currentClassNumber,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { lessonState } from '../../../progress/js/lesson-state.js';
import { rowState } from '../../../progress/js/row-state.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Family} Family
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/** Classes in 7th grade (ADR 0018). */
const TOTAL_CLASSES = 115;

/**
 * Draws one path row per class of the lesson.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the rows.
 */
function drawRows(tasks, student) {
  const currentId = oldestPendingTask(tasks)?.classId ?? null;

  return CLASSES.map((lessonClass) => {
    const task =
      tasks.find((value) => value.classId === lessonClass.id) ?? null;
    return /* HTML */ `
      <balam-path-row
        state="${rowState({ task, currentId })}"
        number="${lessonClass.number}"
        name="${lessonClass.shortName}"
        student="${student}"
      ></balam-path-row>
    `;
  }).join('');
}

/**
 * Draws the lesson block with its path rows inside.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the lesson block.
 */
function drawLesson(tasks, student) {
  const states = tasks.map((task) => task.state);
  const unit = UNITS_7[0];
  const lesson = unit.lessons[0];

  return /* HTML */ `
    <balam-lesson-block
      state="${lessonState(states)}"
      unit="${unit.unit}"
      lesson="${lesson.lesson}"
      name="${lesson.title}"
      mastered="${states.filter((state) => state === 'mastered').length}"
      total="${CLASSES.length}"
    >
      ${drawRows(tasks, student)}
    </balam-lesson-block>
  `;
}

/**
 * Draws the header: whose path it is, the current class and the course bar.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the header.
 */
function drawHeader(tasks, student) {
  const number = currentClassNumber(tasks);

  return /* HTML */ `
    <header class="progress__header">
      <h2 class="progress__title">${t('progress.path-of')} ${student}</h2>
      <p class="progress__detail">
        ${t('progress.class')} ${number} ${t('progress.of')} ${TOTAL_CLASSES}
      </p>
      <balam-progress-bar
        type="course"
        value="${number}"
        max="${TOTAL_CLASSES}"
        label="${t('progress.course')}"
      ></balam-progress-bar>
    </header>
  `;
}

/**
 * Draws the path from the child's progress: the header with the course bar,
 * then the lesson with its classes.
 * @param {TaskProgress} progress - The child's saved progress.
 * @param {boolean} offline - `true` if it is the copy on the phone; a warning says it may be out of date.
 * @param {string} student - The child's name, e.g. "Ana".
 * @returns {string} HTML of the path.
 */
function drawPath(progress, offline, student) {
  const tasks = classTasks({
    classIds: CLASSES.map((lessonClass) => lessonClass.id),
    progress,
    expected: expectedLesson({
      ...SCHOOL_CALENDAR,
      today: today(),
      totalLessons: TOTAL_CLASSES,
    }),
  });
  const warning = offline
    ? `<p class="progress__warning" role="status">${t('progress.cached')}</p>`
    : '';

  return /* HTML */ `
    <div class="progress">
      ${warning} ${drawHeader(tasks, student)} ${drawLesson(tasks, student)}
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
      <button
        class="button button--secondary"
        type="button"
        data-progress-retry
      >
        <span class="button__body">
          <span class="button__label">${t('progress.retry')}</span>
        </span>
      </button>
    </div>
  `;
}

/**
 * Shows the selected child's path inside the content area of the family
 * layout. It reads the child's progress (one read, ADR 0024) and, while it
 * arrives, shows the loader.
 * @param {HTMLElement} container - The layout's `<main>`, where the path is drawn.
 * @param {Family} _family - Not used: the path needs only the selected child.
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

  const html = await getChildProgress(child.id)
    .then(({ progress, offline }) => drawPath(progress, offline, child.name))
    .catch((error) => {
      // The screen only says "it failed"; the console keeps the real cause
      console.warn(error.cause ?? error);
      return drawMessage(
        t(error.type === 'offline' ? 'progress.offline' : 'progress.error'),
      );
    });

  // The family may have picked another child while waiting
  if (container.dataset.childId !== child.id) return;
  container.innerHTML = html;
  container
    .querySelector('[data-progress-retry]')
    ?.addEventListener('click', () => showProgress(container, _family, child));
}
