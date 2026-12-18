/**
 * @file Path tab: every class of the lesson and its state (ADR 0018,
 * ADR 0055). On top, the child's grades; the lesson's banner opens the
 * child's progress and the book opens the lesson's guide.
 */

import { classNumber } from '../../../js/lessons.js';
import '../../../components/path-node/path-node.js';
import {
  lessonTitle,
  placeText,
} from '../../../components/lesson-block/lesson-block.js';
import '../../../components/button/button.js';
import { avatar, getInitial } from '../../../components/avatar/avatar.js';
import { loader } from '../../../components/loader/loader.js';
import { drawPathLine } from '../../../components/path-line/path-line.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { getChildProgress, getSavedProgress } from '../../../js/progress.js';
import {
  findToFix,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { arrowDirection } from '../../../progress/js/arrow-direction.js';
import { lessonOnTop } from '../../../progress/js/lesson-on-top.js';
import { rowState } from '../../../progress/js/row-state.js';
import { buildTasks, findLearn, loadChildPath } from '../../js/child-task.js';
import {
  bubbleKind,
  pathState,
  isPracticed,
  learnedPieces,
  ringCount,
  ringPieces,
  wrongPieces,
} from '../../js/learn.js';
import { getSteps } from '../../js/saved-steps.js';
import { hasPractice, practiceParts } from '../../../progress/js/practice.js';
import { listenBubbles } from './bubble.js';
import { animateRings } from './animate-rings.js';
import { drawGrades, listenGrades } from './grades.js';
import { loadUnits } from '../../../js/lessons/load-lessons.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/family-session.js').Family} Family
 * @typedef {import('../../js/family-session.js').Child} Child
 * @typedef {import('../../js/child-task.js').ChildPath} ChildPath
 * @typedef {import('../../../js/lessons/load-lessons.js').LoadedLesson} LoadedLesson
 */

/**
 * Draws the top of the path: the child, who opens the account, the grades,
 * the button to read the progress again and the one to see a sibling.
 * @param {Family} family - The session's family.
 * @param {Child} child - The selected child.
 * @param {TaskProgress | null} progress - `null` while loading.
 * @param {ChildPath | null} path - `null` while loading.
 * @returns {string} HTML of the top.
 */
function drawTop(family, child, progress, path) {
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
      ${progress && path ? drawGrades(progress, path) : ''} ${refresh} ${swap}
    </header>
  `;
}

/**
 * Counts the pieces of the ring of the current class that are done: the
 * practices finished and the exercises done in the notebook or reviewed.
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} childId
 * @param {import('../../../js/lessons/grade-7/index.js').LessonClass} lessonClass
 * @returns {number}
 */
function learnedCount(path, childId, { id, exercises }) {
  const learn = findLearn(path, childId, id);
  if (!learn) return 0;
  return learnedPieces({
    classId: id,
    exercises,
    doneIds: learn.doneIds,
    practiced: getSteps('practiced', childId),
  });
}

/**
 * Gives what the bubble of one class says.
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @param {string} classId - e.g. "g7-c009".
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {import('./bubble.js').Bubble}
 */
function bubbleOf(progress, child, classId, path) {
  const lessonClass = path.classes.find((value) => value.id === classId);
  const { id, exercises, shortName } = lessonClass;
  const tasks = buildTasks(path, progress);
  const task = tasks.find((value) => value.classId === id) ?? null;
  const currentId = oldestPendingTask(tasks)?.classId ?? null;
  const state = pathState(
    rowState({
      task,
      currentId,
      isPracticeOnly: Boolean(lessonClass.introPractice),
    }),
  );
  const seen = [
    ...getSteps('practiced', child.id),
    ...getSteps('done', child.id),
  ];
  const { introPractice } = lessonClass;
  const allPracticed = [
    ...exercises,
    ...(introPractice ? [introPractice] : []),
  ].every(
    (exercise) =>
      !hasPractice(exercise) ||
      isPracticed(id, exercise.number, practiceParts(exercise), seen),
  );
  return {
    number: String(classNumber(id)),
    name: shortName,
    kind: bubbleKind({
      state,
      wrong: findToFix(lessonClass, progress.wrongExercises).length,
      allPracticed,
    }),
    done: learnedCount(path, child.id, lessonClass),
    total: ringPieces(exercises),
    onlyPractice: Boolean(introPractice),
    href: state === 'future' ? '' : `#/task?child=${child.id}&class=${id}`,
  };
}

/**
 * Draws the lesson with its classes. The ones done and the one to do now
 * open; the ones after it are locked (ADR 0050, ADR 0058).
 * @param {TaskProgress} progress - The child's progress.
 * @param {Child} child - The selected child.
 * @param {ChildPath} path - From `loadChildPath`.
 * @param {string} next - Title of the lesson after the last one loaded.
 * @returns {string} HTML of the lesson block.
 */
function drawLesson(progress, child, path, next) {
  const { lessons } = path;
  const tasks = buildTasks(path, progress);
  const currentId = oldestPendingTask(tasks)?.classId ?? null;

  const lessonBlocks = lessons
    .map((loaded, index) => {
      const { grade, unit, lesson, classes } = loaded;
      const title = lessonTitle(loaded);
      // A new unit says so; the banner already names the first lesson
      const place =
        lesson === 1
          ? `${t('lesson-block.unit')} ${unit}, ${t('lesson-block.lesson')} ${lesson}`
          : `${t('lesson-block.lesson')} ${lesson}`;
      // The review of the unit has no lesson: only its title
      const heading = lesson === 0 ? title : `${place}: ${title}`;
      const name =
        index === 0 ? '' : `<h2 class="path__lesson-name">${heading}</h2>`;
      const nodes = classes
        .map((lessonClass) => {
          const { id, exercises } = lessonClass;
          const task = tasks.find((value) => value.classId === id) ?? null;
          const state = pathState(
            rowState({
              task,
              currentId,
              isPracticeOnly: Boolean(lessonClass.introPractice),
            }),
          );
          const done = ringCount({
            state,
            total: ringPieces(exercises),
            learned:
              state === 'current'
                ? learnedCount(path, child.id, lessonClass)
                : 0,
            wrong: wrongPieces(
              findToFix(lessonClass, progress.wrongExercises).map(
                ({ exercise }) => exercise,
              ),
            ),
          });
          return /* HTML */ `
            <balam-path-node
              data-class="${id}"
              state="${state}"
              number="${classNumber(id)}"
              name="${lessonClass.shortName}"
              exercises="${ringPieces(exercises)}"
              done="${done}"
              href="${state === 'future' ? '' : `#/task?child=${child.id}&class=${id}`}"
            ></balam-path-node>
          `;
        })
        .join('');

      return /* HTML */ `
        <div
          class="path__lesson"
          data-grade="${grade}"
          data-unit="${unit}"
          data-lesson="${lesson}"
          data-title="${title}"
        >
          ${name} ${nodes}
        </div>
      `;
    })
    .join('');

  // One banner for the whole path: it changes while scrolling (ADR 0068)
  const [first] = lessons;
  return /* HTML */ `
    <balam-lesson-block
      state="open"
      unit="${first.unit}"
      lesson="${first.lesson}"
      name="${lessonTitle(first)}"
      href="#/progress?child=${child.id}"
      guide="#/guide?child=${child.id}"
      next="${next}"
    >
      ${lessonBlocks}
    </balam-lesson-block>
  `;
}

/**
 * While scrolling, makes the banner name and color the lesson on top, and
 * shows the arrow when the current class is out of sight.
 * @param {Element} container - Where the path is drawn.
 */
function followScroll(container) {
  const scroller = container.closest('.family__tabpanel');
  const block = container.querySelector('.lesson-block');
  const banner = container.querySelector('.lesson-block__sticky');
  const lessons = [...container.querySelectorAll('.path__lesson')];
  if (!(scroller instanceof HTMLElement) || !block || !banner) return;

  const current = container.querySelector('.path-node--current');
  const arrow = container.querySelector('.path__current');
  arrow?.addEventListener('click', () =>
    current?.scrollIntoView({ block: 'start', behavior: 'smooth' }),
  );

  let tallest = 0;
  const update = () => {
    if (current && arrow instanceof HTMLElement) {
      const direction = arrowDirection(current.getBoundingClientRect(), {
        top: banner.getBoundingClientRect().bottom,
        bottom: scroller.getBoundingClientRect().bottom,
      });
      arrow.hidden = direction === null;
      arrow.classList.toggle('path__current_down', direction === 'down');
    }
    // The banner changes height with each title. If the line followed it, the
    // lesson on top would flip back and forth, so the line uses the tallest
    // height seen: it can only grow, and then it stays.
    const box = banner.getBoundingClientRect();
    tallest = Math.max(tallest, box.height);
    const index = lessonOnTop(
      lessons.map((lesson) => lesson.getBoundingClientRect().top),
      box.top + tallest,
    );
    const { grade, unit, lesson, title } = lessons[index].dataset;
    block.querySelector('.lesson-block__unit').textContent = placeText(
      Number(unit),
      Number(lesson),
    );
    block.querySelector('.lesson-block__title').textContent = title;
    block.classList.toggle('path__block_alternate', index % 2 === 1);
    // The book opens the guide of that lesson
    const guide = block.querySelector('.lesson-block__guide');
    const route = guide.getAttribute('href').split('&grade=')[0];
    guide.setAttribute(
      'href',
      `${route}&grade=${grade}&unit=${unit}&lesson=${lesson}`,
    );
  };
  // Not addEventListener: drawing the path again must not add another one
  scroller.onscroll = update;
  update();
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

/**
 * Gives the title of the lesson after the last one the app has, in the same
 * unit or the next one. It comes from the catalog: the lesson has no files
 * yet, so the path shows its name, closed.
 * @param {LoadedLesson} last - The last loaded lesson.
 * @returns {Promise<string>} `''` after the last unit of the grade.
 */
async function nextLessonTitle(last) {
  const units = await loadUnits(last.grade);
  // After the review of a unit (lesson 0) comes the next unit
  const sameUnit =
    last.lesson === 0 ? undefined : units[last.unit - 1].lessons[last.lesson];
  const next = sameUnit ?? units[last.unit]?.lessons[0];
  return next?.title ?? '';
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
      ${drawTop(family, child, null, null)}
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
  /** @type {ChildPath | null} */
  let childPath = null;
  try {
    const [{ progress, offline }] = await Promise.all([
      readProgress(child.id, useSaved),
      // A fast answer still lets the family see the arrows turn
      new Promise((done) => setTimeout(done, refresh ? 600 : 0)),
    ]);
    // The progress says which grades the child needs (ADR 0173)
    childPath = await loadChildPath(child, progress);
    shown = progress;
    const warning = offline
      ? `<p class="path__warning" role="status">${t('progress.cached')}</p>`
      : '';
    const lessonsHtml =
      childPath.lessons.length === 0
        ? `<p class="path__message">${t('lesson-block.coming-soon')}</p>`
        : drawLesson(
            progress,
            child,
            childPath,
            await nextLessonTitle(childPath.lessons.at(-1)),
          );
    html = /* HTML */ `
      ${drawTop(family, child, progress, childPath)}
      <div class="path">
        ${warning} ${lessonsHtml}
        <button
          class="path__current ripple"
          aria-label="${t('path.current')}"
          hidden
        >
          ${icon('arrow-right')}
        </button>
      </div>
    `;
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    html = /* HTML */ `
      ${drawTop(family, child, null, null)}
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
  if (top instanceof HTMLElement && shown && childPath) {
    listenGrades(top, shown, childPath);
  }
  const path = container.querySelector('.path');
  container
    .querySelectorAll('.path__lesson')
    .forEach((classes) => drawPathLine(classes, '.path-node__button'));
  if (path && shown && childPath) {
    const progress = shown;
    const loaded = childPath;
    listenBubbles(path, (classId) =>
      bubbleOf(progress, child, classId, loaded),
    );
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
  followScroll(container);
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
