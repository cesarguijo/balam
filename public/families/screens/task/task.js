/**
 * @file Task screen (ADR 0054): one exercise of the class, to do in the
 * notebook. The first time it goes to the practice, which comes back here.
 * "Ya lo hizo" celebrates, returns to the path and fills the ring; on the last
 * exercise it marks the whole task as done.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import { lessonTop } from '../../../components/lesson-top/lesson-top.js';
import { loader } from '../../../components/loader/loader.js';
import { callout } from '../../../components/callout/callout.js';
import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { playSound } from '../../../js/sound.js';
import { getChildProgress, getSavedProgress } from '../../../js/progress.js';
import { bookNumber } from '../../../js/lessons.js';
import {
  notebook,
  notebookTable,
} from '../../../components/notebook/notebook.js';
import { illustration } from '../../../components/illustration/illustration.js';
import { hasPractice, practiceParts } from '../../../progress/js/practice.js';
import {
  canMarkDone,
  countDoneClasses,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import {
  buildTasks,
  findChild,
  findClassWithoutExercises,
  findLearn,
  lessonOf,
  loadChildPath,
  markClassDone,
} from '../../js/child-task.js';
import {
  countDone,
  currentStep,
  exerciseId,
  inReviewOrder,
  isPracticed,
  reviewOrder,
} from '../../js/learn.js';
import { getMistakes, getSteps, saveStep } from '../../js/saved-steps.js';
import { drawComplete, drawExerciseDone } from './complete.js';
import { drawMarkDone, listenMarkDone } from './mark-done.js';

/**
 * The example of how to write the homework. With several cases, each item is
 * only one of them, and the title says so. An operation is drawn with its V,
 * as in the practice (ADR 0096).
 * @param {any} example - Lines of the notebook, a list of them per case,
 *   `{ vee: { tokens, steps } }`, `{ columns: { rows, result } }`,
 *   `{ table: { headers, rows } }`, `{ anglePairs: [{ title, statement, figure, lines }] }`,
 *   `{ crossing: { slants, marks }, lines }` or `{ statement, segment, lines }`, the problem with its
 *   figure and the lines that solve it.
 * @param {boolean} [ways] - The lists are two ways of solving the same
 *   equation, not different cases.
 * @returns {string} HTML.
 */
function exampleNotebook(example, ways = false) {
  if ('table' in example) {
    return notebookTable(t('task.notebook-example'), example.table);
  }
  if ('segment' in example) {
    const figure = illustration({ name: 'segment-parts', ...example.segment });
    return notebook(t('task.notebook-example'), [
      `<span class="notebook__statement">${example.statement}</span>`,
      figure,
      ...example.lines,
    ]);
  }
  if ('angle' in example) {
    return notebook(t('task.notebook-example'), [
      `<span class="notebook__statement">${example.statement}</span>`,
      illustration({ name: 'angle', ...example.angle }),
      ...example.lines,
    ]);
  }
  if ('crossing' in example) {
    // The same figure as the homework's, with other angles
    return notebook(t('task.notebook-example'), [
      illustration({ name: 'crossing-lines', ...example.crossing }),
      ...example.lines,
    ]);
  }
  if ('anglePairs' in example) {
    // One block per case (complement, supplement): problem, figure, its lines
    // Each block is a list, so the notebook draws it in its own box
    const blocks = example.anglePairs.map((one) => [
      `<strong class="notebook__statement">${one.title}</strong>`,
      `<span class="notebook__statement">${one.statement}</span>`,
      illustration({ name: 'angle-pair', ...one.figure }),
      ...one.lines,
    ]);
    return notebook(t('task.notebook-example'), blocks);
  }
  if ('vee' in example || 'columns' in example) {
    // A drawing instead of written lines
    const drawing =
      'vee' in example
        ? { name: 'vee', ...example.vee }
        : { name: 'column-sum', ...example.columns };
    return /* HTML */ `
      <figure class="notebook">
        <figcaption class="notebook__title">
          ${t('task.notebook-example')}
        </figcaption>
        <div class="notebook__line">${illustration(drawing)}</div>
      </figure>
    `;
  }
  const key = ways
    ? 'task.notebook-ways'
    : Array.isArray(example[0])
      ? 'task.notebook-cases'
      : 'task.notebook-example';
  return notebook(t(key), example);
}

/**
 * The definition to remember, for an exercise with no notebook example.
 * @param {string} [text] - In Spanish, from the lesson catalog.
 * @returns {string} HTML, or empty if the exercise has none.
 */
function keyIdea(text) {
  return text ? callout(text, 'neutral', t('practice.key-idea')) : '';
}

/** @typedef {import('../../js/family-session.js').Child} Child */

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
 * Draws the app bar.
 * @param {string} text - The title, e.g. "Ejercicio 1 de 3".
 * @param {string} detail - The line below, e.g. "Altura y direcciones", or "".
 * @param {string} back - Route of the back arrow, e.g. "#/path?child=ana-123".
 * @returns {string} HTML of the app bar.
 */
function drawTitle(text, detail, back) {
  return drawAppBar(/* HTML */ `
    <balam-page-title
      text="${text}"
      ${detail ? `detail="${detail}"` : ''}
      back="${back}"
    ></balam-page-title>
  `);
}

/**
 * Draws the green card that says what to do in the notebook.
 * @param {string} title
 * @param {string} text
 * @returns {string} HTML of the card.
 */
function drawCard(title, text) {
  return /* HTML */ `
    <div class="task__card">
      ${icon('edit')}
      <div>
        <h1 class="task__card-title">${title}</h1>
        <p>${text}</p>
      </div>
    </div>
  `;
}

/**
 * Makes a route with the same parameters, plus some changes.
 * @param {'task' | 'practice'} screen
 * @param {URLSearchParams} params - The route's parameters.
 * @param {Record<string, string>} changes - e.g. `{ exercise: '3' }`.
 * @returns {string} e.g. "#/practice?child=ana&class=g7-c002&exercise=3".
 */
function routeTo(screen, params, changes) {
  const all = new URLSearchParams(params);
  for (const [name, value] of Object.entries(changes)) all.set(name, value);
  return `#/${screen}?${all}`;
}

/**
 * Gets the child's progress: the saved copy when coming back from the
 * practice, which costs no read; otherwise, from the server.
 * @param {string} childId
 * @param {boolean} isBack - True when coming back from the practice.
 */
async function readProgress(childId, isBack) {
  const saved = isBack ? getSavedProgress(childId) : null;
  return saved ?? (await getChildProgress(childId)).progress;
}

/**
 * Shows one exercise of the child's task: `#/task?child=ana-123`.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`; `class` (without it, the task
 * to do now); `exercise` (without it, the next one); `step=do` when the
 * practice is over. E.g. `#/task?child=ana-123&class=g7-c002`.
 */
export async function showTask(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }
  const pathRoute = `#/path?child=${child.id}`;
  const isBack = params.get('step') === 'do';

  /** Shows a message instead of the exercise. */
  const showMessage = (text, extra = '') => {
    const title = drawTitle(`${t('task.title')} ${child.name}`, '', pathRoute);
    app.innerHTML = title + drawMessage(text, extra);
  };

  showMessage(t('task.loading'), loader());
  let progress;
  let path;
  try {
    progress = await readProgress(child.id, isBack);
    path = await loadChildPath(child, progress);
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    showMessage(t(error.type === 'offline' ? 'task.offline' : 'task.error'));
    return;
  }

  const tasks = buildTasks(path, progress);
  const task =
    tasks.find((value) => value.classId === params.get('class')) ??
    oldestPendingTask(tasks);
  if (!task) {
    showMessage(`${child.name} ${t('task.up-to-date')}`);
    return;
  }
  const { classId } = task;
  const noExercises = findClassWithoutExercises(path, classId);
  if (noExercises) {
    showWithoutExercises(noExercises);
    return;
  }
  const learn = findLearn(path, child.id, classId);
  if (!learn) {
    showMessage(t('task.error'));
    return;
  }

  const { kind, doneIds } = learn;
  let { steps } = learn;
  // A review starts with the most missed exercise. The route keeps the order,
  // so a new mistake does not move the exercises in the middle of it
  if (kind === 'review') {
    if (!params.has('order')) {
      params.set('order', reviewOrder(steps, getMistakes(child.id)).join('-'));
    }
    steps = inReviewOrder(
      steps,
      String(params.get('order')).split('-').map(Number),
    );
  }
  const index = currentStep({
    kind,
    steps,
    done: doneIds,
    wanted: Number(params.get('exercise')),
  });
  const { exercise, items, id, fix } = steps[index];
  const canPractice = hasPractice(exercise);
  /** Route of this exercise's practice, or of the notebook if it has none. */
  const practiceRoute = routeTo('practice', params, {
    class: classId,
    exercise: String(exercise.number),
  });

  // Practice comes first. While learning, only once: closing the app while
  // writing in the notebook does not repeat the questions.
  const hasPracticed =
    kind === 'learn' &&
    isPracticed(
      classId,
      exercise.number,
      practiceParts(exercise),
      getSteps('practiced', child.id),
    );
  if (canPractice && !isBack && !hasPracticed) {
    location.replace(practiceRoute);
    return;
  }

  const isLast = index === steps.length - 1;
  // What to do in the notebook; a correction says so, also while learning
  let card = '';
  if (task.state === 'notDone') {
    card = drawCard(t('task.not-done'), t('task.not-done-note'));
  } else if (fix) {
    card = drawCard(t('task.fix-notebook'), t('task.fix-note'));
  } else if (kind === 'learn') {
    // Done in the classroom: the card does not send it to be copied at home
    const practiced = exercise.inClass
      ? 'task.practiced-in-class'
      : 'task.practiced';
    const text = canPractice
      ? `${child.name} ${t(practiced)}`
      : t('task.notebook');
    card = drawCard(t('task.notebook-title'), text);
  }
  // The only exercise left: marking it finishes the task
  const finishes = steps.every(
    (step) => step.id === id || doneIds.includes(step.id),
  );
  // Learning says when it is done; the others only walk through the exercises
  const mainButton =
    kind === 'learn'
      ? drawMarkDone(finishes, child.name)
      : `<button class="flat-button task__next">${t(isLast ? 'task.to-path' : 'task.next')}</button>`;

  app.innerHTML = /* HTML */ `
    ${lessonTop({
      close: pathRoute,
      value: 1,
      max: 1,
      done: true,
      status: canPractice ? t('task.practice-done') : '',
      end: `<span class="lesson-top__end">${icon('circle-check')}</span>`,
    })}
    <main class="task">
      ${card}
      <p class="task__position">
        <span>${t('task.to-present')}</span>
        <span>${index + 1} ${t('practice.of')} ${steps.length}</span>
      </p>
      ${exerciseBlock(
        {
          ...exercise,
          number: bookNumber(lessonOf(path, classId), exercise.number),
        },
        items.length > 0 ? items : undefined,
      )}
      ${exercise.illustration && !exercise.inClass ? `<p class="task__copy">${t('task.copy-figure')}</p>` : ''}
      ${'notebookExample' in exercise ? exampleNotebook(exercise.notebookExample, exercise.notebookExampleWays) : keyIdea(exercise.keyIdea)}
      ${mainButton}
      ${
        canPractice
          ? `<button class="flat-button flat-button--secondary task__again">${t('task.practice-again')}</button>`
          : ''
      }
    </main>
  `;
  window.scrollTo(0, 0);

  app.querySelector('.task__again')?.addEventListener('click', () => {
    location.hash = practiceRoute;
  });
  app.querySelector('.task__next')?.addEventListener('click', () => {
    if (isLast) {
      location.replace(pathRoute);
      return;
    }
    const next = steps[index + 1].exercise;
    const changes = { class: classId, exercise: String(next.number) };
    location.replace(
      hasPractice(next)
        ? routeTo('practice', params, changes)
        : routeTo('task', params, { ...changes, step: 'do' }),
    );
  });
  listenMarkDone(app, async () => {
    // The last one saves the task first: if it fails, it can be tapped again
    if (finishes) await markClassDone(path, child.id, classId);
    saveStep('done', child.id, id);
    playSound(finishes ? 'task' : 'exercise');
    if (finishes) {
      // The copy on the phone already has this class as done
      const now = getSavedProgress(child.id) ?? progress;
      const classesDone = countDoneClasses(buildTasks(path, now));
      showEnd(drawComplete(steps.length, classesDone, path.total));
    } else {
      const done = countDone(steps, [...doneIds, id]);
      showEnd(drawExerciseDone(done, steps.length));
    }
  });

  /**
   * A class with no exercises. With a practice, only that (ADR 0080);
   * without it, copy the book's example (ADR 0079). Then mark it.
   * @param {{ bookPage: number, introPractice?: any }} lessonClass
   */
  function showWithoutExercises({ bookPage, introPractice }) {
    const canMark = canMarkDone(tasks, classId);
    const practiceRoute =
      introPractice &&
      routeTo('practice', params, {
        class: classId,
        exercise: String(introPractice.number),
      });
    const introDone =
      canMark &&
      introPractice &&
      getSteps('practiced', child.id).includes(
        exerciseId(classId, introPractice.number),
      );
    // An exam has no task screen: it marks itself and celebrates (ADR 0129)
    const isExam = introPractice?.practiceTemplate.type === 'exam';
    if (isExam || (introPractice && !isBack && !introDone)) {
      location.replace(practiceRoute);
      return;
    }

    const markButton = canMark
      ? drawMarkDone(
          true,
          child.name,
          introPractice ? 'mark-done.question-practice' : undefined,
        )
      : '';
    const againButton = introPractice
      ? `<button class="flat-button flat-button--secondary task__again">${t('task.practice-again')}</button>`
      : '';
    if (introPractice) {
      // The same end as every class: full bar, «Práctica terminada», a card
      app.innerHTML = /* HTML */ `
        ${lessonTop({
          close: pathRoute,
          value: 1,
          max: 1,
          done: true,
          status: t('task.practice-done'),
          end: `<span class="lesson-top__end">${icon('circle-check')}</span>`,
        })}
        <main class="task">
          ${drawCard(t('task.only-practice-title'), t('task.only-practice'))}
          ${markButton}${againButton}
        </main>
      `;
      window.scrollTo(0, 0);
    } else {
      showMessage(`${t('task.no-exercises')} ${bookPage}.`);
      app.insertAdjacentHTML(
        'beforeend',
        `<main class="task">${markButton}</main>`,
      );
    }
    app.querySelector('.task__again')?.addEventListener('click', () => {
      location.hash = practiceRoute;
    });
    listenMarkDone(app, async () => {
      await markClassDone(path, child.id, classId);
      playSound('task');
      const now = getSavedProgress(child.id) ?? progress;
      showEnd(
        drawComplete(
          0,
          countDoneClasses(buildTasks(path, now)),
          path.total,
          Boolean(introPractice),
        ),
      );
    });
  }

  /**
   * Celebrates and goes back to the path.
   * @param {string} html - The screen, from complete.js.
   */
  function showEnd(html) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    app.querySelector('.complete__next')?.addEventListener('click', () => {
      location.replace(pathRoute);
    });
  }
}
