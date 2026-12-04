/**
 * @file Practice screen: the parent asks the child short questions and taps
 * what the child answered (ADR 0019). A wrong answer comes back at the end
 * with other numbers (ADR 0022). At the end, the child is ready for the book
 * exercise.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/progress-bar/progress-bar.js';
import '../../../components/button/button.js';
import { answerOption } from '../../../components/answer-option/answer-option.js';
import { callout } from '../../../components/callout/callout.js';
import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { bookNumber, findExercise } from '../../../js/lessons.js';
import {
  findChild,
  findSavedTask,
  LESSON_NUMBER,
} from '../../js/child-task.js';
import { drawMarkDone, listenMarkDone } from '../task/mark-done.js';
import {
  answerPractice,
  firstRoundDone,
  startPractice,
} from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeItem} PracticeItem
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 */

/**
 * Picks a number for a question: 5, 10, 15… up to 55, like minutes on a
 * clock. Random, so a retry does not repeat the same numbers.
 * @returns {number} The number.
 */
function randomNumber() {
  return 5 * (1 + Math.floor(Math.random() * 11));
}

/**
 * Draws the back arrow, which returns to the help of the same exercise.
 * @param {string} helpRoute - Route of the help screen.
 * @returns {string} HTML of the back link.
 */
function drawBack(helpRoute) {
  return /* HTML */ `
    <a
      class="icon-button ripple"
      href="${helpRoute}"
      aria-label="${t('page-title.back')}"
    >
      ${icon('arrow-left')}
    </a>
  `;
}

/**
 * Draws the answer options. `chosen` is the option the child picked, if any.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string} chosen - The option picked, or empty before answering.
 * @param {boolean} canTryAgain - True on a wrong retry: the other options
 *   can still be tapped until the child corrects it.
 * @returns {string} HTML of the options.
 */
function drawOptions(question, chosen, canTryAgain) {
  return question.options
    .map((option) => {
      if (!chosen) return answerOption(option);
      if (option === chosen) {
        const isRight = chosen === question.answer;
        return answerOption(option, isRight ? 'correct' : 'wrong');
      }
      return answerOption(option, canTryAgain ? 'default' : 'disabled');
    })
    .join('');
}

/**
 * Shows the practice of one exercise, named in the route:
 * `#/practice?child=ana-123&class=g7-c003&exercise=6`.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`, `class` and `exercise` from the route.
 */
export async function showPractice(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/progress');
    return;
  }
  const student = child.name;

  const classId = params.get('class') ?? '';
  // From the copy the task screen saved: no read
  const isFix = findSavedTask(child.id, classId)?.state === 'needsFixing';
  const exerciseNumber = Number(params.get('exercise'));
  const helpRoute = `#/help?child=${child.id}&class=${classId}&exercise=${exerciseNumber}`;
  const found = findExercise(CLASSES, classId, exerciseNumber);
  const template = found?.exercise.practiceTemplate;

  if (!found || !template) {
    app.innerHTML = /* HTML */ `
      ${drawAppBar(drawBack(helpRoute))}
      <main class="practice">
        <p class="practice__detail">${t('help.not-found')}</p>
      </main>
    `;
    return;
  }

  const { exercise } = found;
  // The number as the book prints it, e.g. "1.2"
  const number = bookNumber(LESSON_NUMBER, exercise.number);
  /** @type {PracticeItem[]} */
  let practice = startPractice(
    template,
    template.cases.map(() => randomNumber()),
  );
  // The total never changes: a retry does not add a question to the count
  const total = template.cases.length;

  /**
   * Draws the first question of the practice and, once answered, its
   * feedback.
   * @param {string} [chosen] - The option the child picked.
   */
  function drawQuestion(chosen = '') {
    const [{ question, isRetry }] = practice;
    const done = firstRoundDone(practice, total);
    // The bar counts the question on screen too, as in Figma; full on a retry
    const step = isRetry ? total : done + 1;
    // "2 de 3", or "Repaso" for a question that came back after a mistake
    const count = isRetry
      ? t('practice.review')
      : `${done + 1} ${t('practice.of')} ${total}`;
    const isRight = chosen === question.answer;
    // A wrong retry is not sent to the end again: the child corrects it now
    const canTryAgain = Boolean(chosen) && !isRight && Boolean(isRetry);

    let feedback = '';
    if (chosen && isRight)
      feedback = callout(question.ifRight ?? '', 'success');
    if (chosen && !isRight) feedback = callout(question.ifWrong ?? '', 'retry');

    const showNext = Boolean(chosen) && !canTryAgain;

    app.innerHTML = /* HTML */ `
      ${drawAppBar(
        drawBack(helpRoute),
        `<p class="practice__count">${count}</p>`,
      )}
      <main class="practice">
        <balam-progress-bar
          type="steps"
          value="${step}"
          max="${total}"
          label="${t('practice.steps')}"
        ></balam-progress-bar>
        <h1 class="practice__prompt">${question.prompt}</h1>
        ${question.hint ? callout(question.hint) : ''}
        <div class="practice__options">
          ${drawOptions(question, chosen, canTryAgain)}
        </div>
        <div aria-live="polite">${feedback}</div>
        ${
          showNext
            ? `<balam-button class="practice__next" text="${t('practice.next')}"></balam-button>`
            : ''
        }
      </main>
    `;

    app.querySelectorAll('.answer-option:not([disabled])').forEach((button) => {
      if (!(button instanceof HTMLButtonElement)) return;
      button.addEventListener('click', () => drawQuestion(button.value));
    });

    app.querySelector('.practice__next')?.addEventListener('click', () => {
      practice = answerPractice(template, practice, chosen, randomNumber());
      if (practice.length === 0) {
        drawEnd();
        return;
      }
      drawQuestion();
    });
  }

  /**
   * Draws the end: the child is ready to do the book exercise. The task is
   * shown again, so "Ana terminó esta tarea" is there too.
   */
  function drawEnd() {
    app.innerHTML = /* HTML */ `
      ${drawAppBar(drawBack(helpRoute))}
      <main class="practice">
        <span class="practice__done"
          >${icon('checkmark', { className: 'practice__done-icon' })}</span
        >
        <h1 class="practice__prompt">
          ${student} ${t(isFix ? 'practice.ready-fix' : 'practice.ready')}
          ${number}.
        </h1>
        ${callout(t('practice.reminder'), 'neutral', t('practice.reminder-title'))}
        ${exerciseBlock({ ...exercise, number })}
        ${isFix
          ? `<p class="practice__detail">${t('task.fix-note')}</p>`
          : drawMarkDone(student, { variant: 'default-primary' })}
        <balam-button
          class="practice__back"
          text="${t('practice.back')}"
          variant="tertiary"
        ></balam-button>
      </main>
    `;
    listenMarkDone(app, child.id, classId);
    app.querySelector('.practice__back')?.addEventListener('click', () => {
      location.hash = '#/progress';
    });
  }

  drawQuestion();
}
