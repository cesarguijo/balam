/**
 * @file Practice screen (ADR 0054): short questions about one exercise,
 * before doing it in the notebook. A wrong answer shows the question solved
 * and comes back at the end (ADR 0022). At the end it opens the exercise.
 */

import { answerOption } from '../../../components/answer-option/answer-option.js';
import { lessonTop } from '../../../components/lesson-top/lesson-top.js';
import { illustration } from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { playSound } from '../../../js/sound.js';
import { canSpeak, speak, stopSpeaking } from '../../../js/speech.js';
import { findChild, findLearn } from '../../js/child-task.js';
import { messageAt, momentOf } from '../../js/balam-messages.js';
import { exerciseId } from '../../js/learn.js';
import { saveStep } from '../../js/saved-steps.js';
import {
  answerPractice,
  firstRoundDone,
  hasPractice,
  startPractice,
} from '../../../progress/js/practice.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 * @typedef {import('../../../js/lessons.js').Exercise} Exercise
 */

/**
 * Picks a random whole number.
 * @param {number} from - The smallest.
 * @param {number} to - The largest.
 * @returns {number}
 */
function randomBetween(from, to) {
  return from + Math.floor(Math.random() * (to - from + 1));
}

/**
 * Picks the numbers of a question. Random, so a retry does not repeat them.
 * - division: from the times tables, e.g. 3 and 4 for 12 ÷ 3.
 * - sign: 5, 10, 15… up to 55, like minutes on a clock.
 * @param {'sign' | 'division'} type - The type of the template.
 * @returns {import('../../../progress/js/practice.js').Numbers}
 */
function randomNumbers(type) {
  if (type === 'division') {
    return { divisor: randomBetween(2, 6), quotient: randomBetween(3, 9) };
  }
  return 5 * randomBetween(1, 11);
}

/** Short words of encouragement, one per question in turn. */
const CHEERS = /** @type {const} */ ([
  'practice.cheer-1',
  'practice.cheer-2',
  'practice.cheer-3',
]);

/**
 * Draws the sheet with the key idea and the question solved. It starts
 * closed; the bulb opens it over the question.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {Exercise} exercise - Where it comes from, for the key idea.
 * @returns {string} HTML of the sheet.
 */
function drawExampleSheet(question, exercise) {
  return /* HTML */ `
    <dialog class="action-sheet" aria-label="${t('worked-example.title')}">
      <form class="practice__sheet" method="dialog">
        <div class="practice__sheet-top">
          <h2 class="practice__sheet-title">
            ${icon('bulb')} ${t('worked-example.title')}
          </h2>
          <button
            class="icon-button"
            aria-label="${t('practice.close-example')}"
          >
            ${icon('x')}
          </button>
        </div>
        <div class="practice__idea">
          <strong>${t('practice.key-idea')}</strong>
          ${exercise.keyIdea ?? ''}
        </div>
        <div class="practice__solved">
          <p>${question.solution ?? ''}</p>
          ${illustration(question.solutionIllustration ?? '')}
        </div>
        <button class="flat-button">${t('practice.close-example')}</button>
      </form>
    </dialog>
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
    .map((option, index) => {
      let state = 'default';
      if (chosen === option) {
        state = chosen === question.answer ? 'correct' : 'wrong';
      } else if (chosen && !canTryAgain) {
        state = 'disabled';
      }
      return answerOption(option, state, 'ABCDEF'[index]);
    })
    .join('');
}

/**
 * Which message comes next. It starts at random: a practice is short, so it
 * would always begin with the same ones.
 */
let turn = randomBetween(0, 59);

/**
 * Draws the panel under an answer: right or not yet, what Balam says, why,
 * and "Continuar".
 * @param {PracticeQuestion} question - The question on screen.
 * @param {boolean} isRight
 * @param {boolean} isRetry - True on a question that came back.
 * @param {string} name - The student's name.
 * @returns {string} HTML of the panel.
 */
function drawFeedback(question, isRight, isRetry, name) {
  const canTryAgain = !isRight && isRetry;
  const balam = t(messageAt(momentOf(isRight, isRetry), turn));
  turn += 1;
  // The title already says it is right
  const why = isRight
    ? (question.ifRight ?? '').replace(/^¡Correcto!\s*/, '')
    : (question.solution ?? '');
  const comesBack =
    isRight || isRetry ? '' : `${name} ${t('practice.comes-back')}`;

  return /* HTML */ `
    <div
      class="practice__feedback practice__feedback--${isRight ? 'right' : 'wrong'}"
    >
      <div>
        <p class="practice__verdict">
          ${icon(isRight ? 'circle-check' : 'refresh')}
          ${t(isRight ? 'practice.right' : 'practice.not-yet')}
        </p>
        <p class="practice__balam">${balam}</p>
      </div>
      <p>${why} ${comesBack}</p>
      ${isRight ? '' : illustration(question.solutionIllustration ?? '')}
      ${
        canTryAgain
          ? ''
          : `<button class="flat-button practice__next ${isRight ? 'flat-button--success' : ''}">${t('practice.next')}</button>`
      }
    </div>
  `;
}

/**
 * Shows the practice of one exercise:
 * `#/practice?child=ana-123&class=g7-c003&exercise=5`.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`, `class` and `exercise` from the
 * route.
 */
export async function showPractice(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }
  const { id: childId } = child;
  const classId = params.get('class') ?? '';
  const number = Number(params.get('exercise'));
  const back = `#/path?child=${childId}`;
  const exercise = findLearn(childId, classId)?.steps.find(
    (step) => step.exercise.number === number,
  )?.exercise;
  if (!exercise || !hasPractice(exercise)) {
    location.replace(back);
    return;
  }

  let practice = startPractice([exercise], randomNumbers);
  // The total never changes: a retry does not add a question to the count
  const total = practice.length;

  /** Saves the practice, finished or skipped, and opens the exercise. */
  function openExercise() {
    saveStep('practiced', childId, exerciseId(classId, number));
    const task = new URLSearchParams(params);
    task.set('step', 'do');
    // replace: going back from the exercise does not return to the questions
    location.replace(`#/task?${task}`);
  }

  /**
   * Draws the first question of the practice and, once answered, its
   * feedback. After a mistake, the question solved.
   * @param {string} [chosen] - The option the child picked.
   */
  function drawQuestion(chosen = '') {
    const [{ question, exercise: source, isRetry }] = practice;
    const done = firstRoundDone(practice, total);
    // The bar counts the question on screen too, as in Figma; full on a retry
    const step = isRetry ? total : done + 1;
    // "Pregunta 2 de 3", or "Repaso" for one that came back after a mistake
    const count = isRetry
      ? t('practice.review')
      : `${t('practice.question')} ${done + 1} ${t('practice.of')} ${total}`;
    const isRight = chosen === question.answer;
    // A wrong retry is not sent to the end again: the child corrects it now
    const canTryAgain = Boolean(chosen) && !isRight && Boolean(isRetry);
    const cheer = t(
      source.isWarmUp ? 'practice.warm-up' : CHEERS[done % CHEERS.length],
    );
    // What the voice reads: the encouragement first, then the question
    const aloud = `${cheer} ${question.prompt}`;

    app.innerHTML = /* HTML */ `
      ${lessonTop({
        close: back,
        value: step,
        max: total,
        status: count,
        end: `<button class="lesson-top__end practice__bulb ripple" type="button" aria-label="${t('practice.example')}">${icon('bulb')}</button>`,
      })}
      <main class="practice">
        <p class="practice__detail">
          ${cheer}
        </p>
        <h1 class="practice__prompt">${question.prompt}</h1>
        ${
          canSpeak()
            ? `<button class="icon-button icon-button--outline ripple practice__listen" type="button" aria-label="${t('practice.listen')}">${icon('volume')}</button>`
            : ''
        }
        ${question.illustration ? illustration(question.illustration) : ''}
        <div class="practice__options">
          ${drawOptions(question, chosen, canTryAgain)}
        </div>
        ${
          chosen
            ? drawFeedback(question, isRight, Boolean(isRetry), child.name)
            : `<button class="flat-button flat-button--secondary practice__skip">${t('practice.skip')} ${icon('arrow-right')}</button>`
        }
        ${drawExampleSheet(question, source)}
      </main>
    `;

    // Small phones: bring the feedback into view, or go up for a new question
    if (chosen) {
      app
        .querySelector('.practice__feedback')
        ?.scrollIntoView({ block: 'nearest' });
    } else {
      window.scrollTo(0, 0);
    }

    // The voice only reads when asked; any redraw silences it
    stopSpeaking();
    app
      .querySelector('.practice__listen')
      ?.addEventListener('click', () => speak(aloud));

    const sheet = app.querySelector('dialog');
    app
      .querySelector('.practice__bulb')
      ?.addEventListener('click', () => sheet?.showModal());
    // A tap on the dark background is a tap on the dialog itself
    sheet?.addEventListener('click', (event) => {
      if (event.target === sheet) sheet.close();
    });

    app.querySelectorAll('.answer-option:not([disabled])').forEach((button) => {
      if (!(button instanceof HTMLButtonElement)) return;
      button.addEventListener('click', () => {
        const isRight = button.value === question.answer;
        playSound(isRight ? 'right' : 'notYet');
        drawQuestion(button.value);
      });
    });

    app
      .querySelector('.practice__skip')
      ?.addEventListener('click', openExercise);
    app.querySelector('.practice__next')?.addEventListener('click', () => {
      practice = answerPractice(practice, chosen, randomNumbers);
      if (practice.length === 0) {
        openExercise();
        return;
      }
      drawQuestion();
    });
  }

  // Leaving the practice, by any way, silences the voice
  window.addEventListener('hashchange', stopSpeaking, { once: true });
  drawQuestion();
}
