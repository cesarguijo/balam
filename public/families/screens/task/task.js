/**
 * @file Task screen: the child's oldest pending task (ADR 0019). It shows the
 * book exercises, what the child learns, the button to the guide and "Ana
 * terminó esta tarea".
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/button/button.js';
import { loader } from '../../../components/loader/loader.js';
import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';
import { t } from '../../../js/i18n/es.js';
import { getChildProgress } from '../../../js/progress.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { bookNumber } from '../../../js/lessons.js';
import {
  findToFix,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { buildTasks, findChild, LESSON_NUMBER } from '../../js/child-task.js';
import { drawMarkDone, listenMarkDone } from './mark-done.js';

/**
 * @typedef {import('../../../js/lessons.js').Lesson} Lesson
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws a short message in the middle, e.g. "Cargando la tarea".
 * @param {string} text - The message, already translated.
 * @param {string} [extra] - HTML shown above the text, e.g. the loader.
 * @returns {string} HTML of the message.
 */
function drawMessage(text, extra = '') {
  return /* HTML */ `
    <main class="task task_centered" role="status">
      ${extra}
      <p class="task__message">${text}</p>
    </main>
  `;
}

/**
 * Draws the app bar: "Tarea de Ana" and, once the class is known, its book
 * page under it.
 * @param {Child} child - The selected child.
 * @param {string} [detail] - E.g. "Temperatura con signos".
 * @param {string} [back] - Route of the back arrow, e.g. "#/path?child=ana-123".
 * @returns {string} HTML of the app bar.
 */
function drawTitle(child, detail = '', back = '#/progress') {
  return drawAppBar(/* HTML */ `
    <balam-page-title
      text="${t('task.title')} ${child.name}"
      ${detail ? `detail="${detail}"` : ''}
      back="${back}"
    ></balam-page-title>
  `);
}

/**
 * Draws the exercise blocks: only what is wrong when the teacher marked it,
 * or every exercise of the class.
 * @param {Lesson} lessonClass - The class of the task.
 * @param {string[] | null} wrongItems - The wrong entries when the task is to
 * fix, e.g. ["g7-c003-e1-b"]; `null` when it is not.
 * @returns {string} HTML of the blocks.
 */
function drawExercises(lessonClass, wrongItems) {
  const exercises = lessonClass.exercises ?? [];
  const withBookNumber = (exercise) => ({
    ...exercise,
    number: bookNumber(LESSON_NUMBER, exercise.number),
  });
  const toFix = wrongItems
    ? findToFix({ id: lessonClass.id, exercises }, wrongItems)
    : [];

  // Nothing marked: the whole task, as the book has it
  if (toFix.length === 0) {
    return exercises
      .map((exercise) => exerciseBlock(withBookNumber(exercise)))
      .join('');
  }
  // A whole wrong exercise has no items to list, so it shows its prompt
  return toFix
    .map(({ exercise, items }) =>
      exerciseBlock(
        withBookNumber(exercise),
        items.length > 0 ? items : undefined,
      ),
    )
    .join('');
}

/**
 * Draws the task: its book exercises, what the child learns, the guide
 * button (only when an exercise has a worked example) and "Ana terminó esta
 * tarea". A task to fix has no button: the teacher checks the fix in class
 * (ADR 0028), so it says so instead.
 * @param {Lesson} lessonClass - The class of the task.
 * @param {Child} child - The selected child.
 * @param {string[] | null} wrongItems - The wrong entries when the teacher
 * asked to fix the task; `null` when it is not to fix.
 * @returns {string} HTML of the task.
 */
function drawTask(lessonClass, child, wrongItems) {
  const exercises = lessonClass.exercises ?? [];
  const guided = exercises.find((exercise) => exercise.workedExample);

  const help = guided
    ? /* HTML */ `
        <balam-button
          class="task__help"
          text="${t('help.title')}"
          data-help-route="#/help?child=${child.id}&class=${lessonClass.id}&exercise=${guided.number}"
        ></balam-button>
      `
    : '';

  return /* HTML */ `
    <main class="task">
      ${drawExercises(lessonClass, wrongItems)}
      <section class="task__goal">
        <h2 class="task__goal-title">${child.name} ${t('task.learns')}</h2>
        <p class="task__goal-text">${lessonClass.objective}</p>
      </section>
      <div class="task__actions">
        ${help}
        ${wrongItems === null
          ? drawMarkDone(child.name)
          : `<p class="task__message">${t('task.fix-note')}</p>`}
      </div>
    </main>
  `;
}

/**
 * Shows the task of the child named in the route: `#/task?child=ana-123`.
 * It reads the child's progress (one read, or the copy on the phone).
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child` from the route, and `from=path`
 * when it opens from the path, so back returns there, e.g.
 * `#/task?child=ana-123&from=path`.
 */
export async function showTask(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/progress');
    return;
  }
  // Back goes where the family came from: the path or the progress tab
  const back =
    params.get('from') === 'path' ? `#/path?child=${child.id}` : '#/progress';
  app.innerHTML =
    drawTitle(child, '', back) + drawMessage(t('task.loading'), loader());

  /** @type {Lesson | undefined} */
  let lessonClass;
  let html;
  try {
    const { progress } = await getChildProgress(child.id);
    const tasks = buildTasks(progress);
    const task =
      tasks.find((value) => value.classId === params.get('class')) ??
      oldestPendingTask(tasks);
    lessonClass = CLASSES.find((value) => value.id === task?.classId);
    if (!task) html = drawMessage(`${child.name} ${t('task.up-to-date')}`);
    else if (!lessonClass) html = drawMessage(t('task.error'));
    else
      html = drawTask(
        lessonClass,
        child,
        task.state === 'needsFixing' ? progress.wrongExercises : null,
      );
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    html = drawMessage(
      t(error.type === 'offline' ? 'task.offline' : 'task.error'),
    );
  }

  const detail = lessonClass ? lessonClass.shortName : '';
  app.innerHTML = drawTitle(child, detail, back) + html;
  const help = app.querySelector('.task__help');
  help?.addEventListener('click', () => {
    location.hash = help.getAttribute('data-help-route') ?? '#/progress';
  });
  if (lessonClass) listenMarkDone(app, child.id, lessonClass.id);
}
