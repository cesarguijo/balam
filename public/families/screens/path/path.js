/**
 * @file Path screen: every class of the lesson and its state (ADR 0018,
 * ADR 0024). It opens from the summary in the progress tab.
 */

import '../../../components/path-row/path-row.js';
import '../../../components/lesson-block/lesson-block.js';
import '../../../components/progress-bar/progress-bar.js';
import '../../../components/page-title/page-title.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { t } from '../../../js/i18n/es.js';
import { getSavedProgress } from '../../../js/progress.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  currentClassNumber,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { lessonState } from '../../../progress/js/lesson-state.js';
import { rowState } from '../../../progress/js/row-state.js';
import { buildTasks, findChild, TOTAL_CLASSES } from '../../js/child-task.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws one path row per class of the lesson. The current class opens the
 * child's task screen.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the rows.
 */
function drawRows(tasks, child) {
  const currentId = oldestPendingTask(tasks)?.classId ?? null;

  return CLASSES.map((lessonClass) => {
    const task =
      tasks.find((value) => value.classId === lessonClass.id) ?? null;
    return /* HTML */ `
      <balam-path-row
        state="${rowState({ task, currentId })}"
        number="${lessonClass.number}"
        name="${lessonClass.shortName}"
        student="${child.name}"
        href="${lessonClass.id === currentId ? `#/task?child=${child.id}&from=path` : ''}"
      ></balam-path-row>
    `;
  }).join('');
}

/**
 * Draws the lesson block with its path rows inside.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the lesson block.
 */
function drawLesson(tasks, child) {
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
      ${drawRows(tasks, child)}
    </balam-lesson-block>
  `;
}

/**
 * Shows the child's path: the course bar and the lesson with its classes.
 * It uses the copy the summary just saved, so it costs no read. Without a
 * copy (the route was opened directly), it goes back to the summary, which
 * reads it.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child` from the route, e.g. `#/path?child=ana-123`.
 */
export async function showPath(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  const progress = child ? getSavedProgress(child.id) : null;
  if (!child || !progress) {
    location.replace('#/progress');
    return;
  }

  const tasks = buildTasks(progress);
  const number = currentClassNumber(tasks);
  app.innerHTML = /* HTML */ `
    ${drawAppBar(/* HTML */ `
      <balam-page-title
        text="${t('progress.path-of')} ${child.name}"
        detail="${t('progress.class')} ${number} ${t('progress.of')} ${TOTAL_CLASSES}"
        back="#/progress"
      ></balam-page-title>
    `)}
    <main class="path">
      <balam-progress-bar
        type="course"
        value="${number}"
        max="${TOTAL_CLASSES}"
        label="${t('progress.course')}"
      ></balam-progress-bar>
      ${drawLesson(tasks, child)}
    </main>
  `;
}
