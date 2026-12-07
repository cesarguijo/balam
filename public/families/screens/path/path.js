/**
 * @file Path tab: every class of the lesson and its state (ADR 0018,
 * ADR 0055). On top, the child's grades; the lesson's banner opens the
 * child's progress and the book opens the lesson's guide.
 */

import '../../../components/path-node/path-node.js';
import '../../../components/lesson-block/lesson-block.js';
import '../../../components/button/button.js';
import { avatar, getInitial } from '../../../components/avatar/avatar.js';
import { loader } from '../../../components/loader/loader.js';
import { drawPathLine } from '../../../components/path-line/path-line.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { getChildProgress, getSavedProgress } from '../../../js/progress.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  findToFix,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { lessonState } from '../../../progress/js/lesson-state.js';
import { rowState } from '../../../progress/js/row-state.js';
import { buildTasks, findLearn } from '../../js/child-task.js';
import {
  bubbleKind,
  exerciseId,
  pathState,
  ringCount,
} from '../../js/learn.js';
import { getSteps } from '../../js/saved-steps.js';
import { hasPractice } from '../../../progress/js/practice.js';
import { listenBubbles } from './bubble.js';
import { animateRings } from './animate-rings.js';
import { drawGrades, listenGrades } from './grades.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Family} Family
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws the top of the path: the child, who opens the account, the grades,
 * the button to read the progress again and the one to see a sibling.
 * @param {Family} family - The session's family.
 * @param {Child} child - The selected child.
 * @param {TaskProgress | null} progress - `null` while loading.
 * @returns {string} HTML of the top.
 */
function drawTop(family, child, progress) {
  const order = family.children.indexOf(child) + 1;
  const swap =
    family.children.length > 1
      ? /* HTML */ `<button
          class="path__swap icon-button ripple"
          aria-label="${t('path.swap')}"
        >
          ${icon('arrows-exchange')}
        </button>`
      : '';

  const refresh = progress
    ? /* HTML */ `<button
        class="path__refresh icon-button ripple"
        aria-label="${t('path.refresh')}"
      >
        ${icon('refresh')}
      </button>`
    : '';

  return /* HTML */ `
    <header class="path__top">
      <a
        class="path__child"
        href="#/account"
        aria-label="${child.name}. ${t('family.menu.account')}"
      >
        ${avatar({ text: getInitial(child.name), order })}
        <span class="path__name">${child.name}</span>
      </a>
      ${progress ? drawGrades(progress) : ''} ${refresh} ${swap}
    </header>
  `;
}

/**
 * Counts the exercises of the current class that need nothing else: all but
 * the steps still to do.
 * @param {string} childId
 * @param {(typeof CLASSES)[number]} lessonClass
 * @returns {number}
 */
function learnedCount(childId, { id, exercises }) {
  const learn = findLearn(childId, id);
  return learn ? exercises.length - (learn.steps.length - learn.done) : 0;
}

/**
 * Gives what the bubble of one class says.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @param {string} number - The class number, e.g. "3".
 * @returns {import('./bubble.js').Bubble}
 */
function bubbleOf(progress, child, number) {
  const lessonClass = CLASSES.find((value) => String(value.number) === number);
  const { id, exercises, shortName } = lessonClass;
  const tasks = buildTasks(progress);
  const task = tasks.find((value) => value.classId === id) ?? null;
  const currentId = oldestPendingTask(tasks)?.classId ?? null;
  const state = pathState(rowState({ task, currentId }));
  const seen = [
    ...getSteps('practiced', child.id),
    ...getSteps('done', child.id),
  ];
  const allPracticed = exercises.every(
    (exercise) =>
      !hasPractice(exercise) || seen.includes(exerciseId(id, exercise.number)),
  );
  return {
    number,
    name: shortName,
    kind: bubbleKind({
      state,
      wrong: findToFix(lessonClass, progress.wrongExercises).length,
      allPracticed,
    }),
    done: learnedCount(child.id, lessonClass),
    total: exercises.length,
    href: state === 'future' ? '' : `#/task?child=${child.id}&class=${id}`,
  };
}

/**
 * Draws the lesson with its classes. The ones done and the one to do now
 * open; the ones after it are locked (ADR 0050, ADR 0058).
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the lesson block.
 */
function drawLesson(progress, child) {
  const tasks = buildTasks(progress);
  const currentId = oldestPendingTask(tasks)?.classId ?? null;
  const unit = UNITS_7[0];
  const lesson = unit.lessons[0];

  const nodes = CLASSES.map((lessonClass) => {
    const { id, exercises } = lessonClass;
    const task = tasks.find((value) => value.classId === id) ?? null;
    const state = pathState(rowState({ task, currentId }));
    const done = ringCount({
      state,
      total: exercises.length,
      learned: state === 'current' ? learnedCount(child.id, lessonClass) : 0,
      wrong: findToFix(lessonClass, progress.wrongExercises).length,
    });
    return /* HTML */ `
      <balam-path-node
        state="${state}"
        number="${lessonClass.number}"
        name="${lessonClass.shortName}"
        exercises="${exercises.length}"
        done="${done}"
        href="${state === 'future' ? '' : `#/task?child=${child.id}&class=${id}`}"
      ></balam-path-node>
    `;
  }).join('');

  return /* HTML */ `
    <balam-lesson-block
      state="${lessonState(tasks.map((task) => task.state))}"
      unit="${unit.unit}"
      lesson="${lesson.lesson}"
      name="${lesson.title}"
      href="#/progress?child=${child.id}"
      guide="#/guide?child=${child.id}"
      next="${unit.lessons[1]?.title ?? ''}"
    >
      ${nodes}
    </balam-lesson-block>
  `;
}

/**
 * Reads the child's progress, or takes the copy on the phone.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {boolean} useSaved - `true` to use the copy, if there is one.
 * @returns {Promise<import('../../../js/progress.js').ChildProgress>}
 */
async function readProgress(childId, useSaved) {
  const saved = useSaved ? getSavedProgress(childId) : null;
  return saved
    ? { progress: saved, offline: false }
    : getChildProgress(childId);
}

/** What each container shows now, to know if a refresh changes something. */
const drawn = new WeakMap();

/**
 * Shows the selected child's path inside the family layout. Opening the tab
 * costs one read (ADR 0024); coming back from an exercise, none.
 * @param {HTMLElement} container - The layout's `<main>`, where the path is drawn.
 * @param {Family} family - The session's family.
 * @param {Child} child - The selected child.
 * @param {boolean} [useSaved] - `true` when it comes back from an inner screen.
 * @param {boolean} [refresh] - `true` from the refresh button: the path stays
 * on screen, and it changes only if the progress did.
 */
export async function showPath(
  container,
  family,
  child,
  useSaved = false,
  refresh = false,
) {
  // The layout fills the phone, so only the classes scroll
  container.closest('.family')?.classList.add('family_path');
  container.dataset.childId = child.id;
  const button = container.querySelector('.path__refresh');
  if (refresh) {
    button?.classList.add('path__refresh_busy');
    button?.setAttribute('disabled', '');
  } else {
    container.innerHTML = /* HTML */ `
      ${drawTop(family, child, null)}
      <div class="path path_centered" role="status">
        ${loader()}
        <p class="path__message">${t('progress.loading')}</p>
      </div>
    `;
    listenTop();
  }

  let html;
  /** @type {TaskProgress | null} */
  let shown = null;
  try {
    const [{ progress, offline }] = await Promise.all([
      readProgress(child.id, useSaved),
      // A fast answer still lets the family see the arrows turn
      new Promise((done) => setTimeout(done, refresh ? 600 : 0)),
    ]);
    shown = progress;
    const warning = offline
      ? `<p class="path__warning" role="status">${t('progress.cached')}</p>`
      : '';
    html = /* HTML */ `
      ${drawTop(family, child, progress)}
      <div class="path">${warning} ${drawLesson(progress, child)}</div>
    `;
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    html = /* HTML */ `
      ${drawTop(family, child, null)}
      <div class="path path_centered">
        <p class="path__message">
          ${t(error.type === 'offline' ? 'progress.offline' : 'progress.error')}
        </p>
        <balam-button
          class="path__retry"
          text="${t('progress.retry')}"
          variant="secondary"
        ></balam-button>
      </div>
    `;
  }

  // The family may have picked another child while waiting
  if (container.dataset.childId !== child.id) return;
  // Nothing new: leave the screen as it is
  if (refresh && drawn.get(container) === html) {
    button?.classList.remove('path__refresh_busy');
    button?.removeAttribute('disabled');
    return;
  }
  drawn.set(container, html);
  const scroller = container.closest('.family__tabpanel');
  const scrollTop = scroller?.scrollTop ?? 0;
  container.innerHTML = html;
  listenTop();
  const top = container.querySelector('.path__top');
  if (top instanceof HTMLElement && shown) listenGrades(top, shown);
  const classes = container.querySelector('.lesson-block__classes');
  if (classes) drawPathLine(classes, '.path-node__button');
  if (classes && shown) {
    const progress = shown;
    listenBubbles(classes, (number) => bubbleOf(progress, child, number));
  }
  container
    .querySelector('.path__retry')
    ?.addEventListener('click', () => showPath(container, family, child));
  if (refresh && scroller) {
    scroller.scrollTop = scrollTop; // where the family was
  } else {
    // A long path opens where the child is
    container
      .querySelector('.path-node--current')
      ?.scrollIntoView({ block: 'center' });
  }
  animateRings(container, child.id);

  /**
   * Listens to the buttons on top. Refresh reads the progress again, e.g.
   * after the teacher reviews (one read). The arrows show the next sibling;
   * after the last one, the first.
   */
  function listenTop() {
    container
      .querySelector('.path__refresh')
      ?.addEventListener('click', () =>
        showPath(container, family, child, false, true),
      );

    const { children } = family;
    const next = children[(children.indexOf(child) + 1) % children.length];
    container
      .querySelector('.path__swap')
      ?.addEventListener('click', () => showPath(container, family, next));
  }
}
