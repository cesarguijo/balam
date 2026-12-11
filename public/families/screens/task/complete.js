/**
 * @file The end of an exercise or of the whole task: Balam celebrates, the
 * cards say what was done, and one button goes back to the path, where the ring fills.
 */

import { t } from '../../../js/i18n/es.js';
import { messageAt } from '../../js/balam-messages.js';

/**
 * Draws one card with a number.
 * @param {string} title - e.g. "Ejercicios".
 * @param {string} value - e.g. "3".
 * @returns {string} HTML of the card.
 */
function drawCard(title, value) {
  return /* HTML */ `
    <div class="complete__card">
      <p class="complete__card-title">${title}</p>
      <p class="complete__card-value">${value}</p>
    </div>
  `;
}

/**
 * Draws the screen: the jaguar, the message, the cards and the button.
 * @param {object} screen
 * @param {string} screen.title - e.g. "¡Tarea completa!".
 * @param {string} screen.message - What Balam says.
 * @param {string} screen.cards - HTML of the cards.
 * @param {string} screen.next - What comes next.
 * @returns {string} HTML of the screen.
 */
function drawScreen({ title, message, cards, next }) {
  return /* HTML */ `
    <main class="complete">
      <div class="complete__middle">
        <img
          class="complete__jaguar"
          src="/img/class-marker/current.svg"
          alt=""
        />
        <h1 class="complete__title">${title}</h1>
        <p class="complete__message">${message}</p>
        <div class="complete__cards">${cards}</div>
        <p>${next}</p>
      </div>
      <button class="flat-button complete__next">${t('practice.next')}</button>
    </main>
  `;
}

/**
 * Draws a number out of a total, e.g. "2 de 115".
 * @param {number} value
 * @param {number} total
 * @returns {string} HTML.
 */
function outOf(value, total) {
  return `${value} <small>${t('progress.of')} ${total}</small>`;
}

/**
 * Draws the end of the whole task.
 * @param {number} exercises - How many exercises the task had.
 * @param {number} classesDone - How many classes the child has done. It also
 * picks the message, so each task ends with a different one.
 * @param {number} totalClasses - How many classes the course has.
 * @param {boolean} [isPracticeOnly] - True for a class with only a practice:
 *   no exercises to count and nothing to hand in.
 * @param {{ score: number, hasTopics: boolean }} [exam] - At the end of the
 *   review of a unit: the practice score (ADR 0129).
 * @returns {string} HTML of the screen.
 */
export function drawComplete(
  exercises,
  classesDone,
  totalClasses,
  isPracticeOnly = false,
  exam,
) {
  // The score is only for practice, and the screen says so
  const note = exam
    ? `${t('practice.exam-not-real')} ${exam.hasTopics ? t('practice.exam-see-report') : ''}`
    : '';
  return drawScreen({
    title: t(exam ? 'complete.review' : 'task.complete'),
    message: t(messageAt('taskDone', classesDone)),
    cards:
      (isPracticeOnly
        ? ''
        : drawCard(t('complete.exercises'), String(exercises))) +
      drawCard(t('complete.classes'), outOf(classesDone, totalClasses)) +
      (exam ? drawCard(t('practice.exam-score'), outOf(exam.score, 50)) : ''),
    next: isPracticeOnly ? note : t('task.hand-in'),
  });
}

/**
 * Draws the end of one exercise, when the task has more.
 * @param {number} done - How many exercises of the task are done.
 * @param {number} total - How many it has.
 * @returns {string} HTML of the screen.
 */
export function drawExerciseDone(done, total) {
  const left = total - done;
  return drawScreen({
    title: t('complete.exercise'),
    message: t(messageAt('exerciseDone', done - 1)),
    cards: drawCard(t('complete.exercises'), outOf(done, total)),
    next:
      left === 1
        ? t('complete.one-left')
        : `${t('complete.left')} ${left} ${t('complete.to-finish')}`,
  });
}

/**
 * Draws the end of a practice that has no task after it: the exercise has
 * another practice to do first.
 * @param {number} part - The practice just done, from 1.
 * @param {number} parts - How many practices the exercise has.
 * @returns {string} HTML of the screen.
 */
export function drawPracticeDone(part, parts) {
  const left = parts - part;
  return drawScreen({
    title: t('complete.practice'),
    message: t(messageAt('practiceDone', part - 1)),
    cards: drawCard(t('complete.practices'), outOf(part, parts)),
    next:
      left === 1
        ? t('complete.one-practice-left')
        : `${t('complete.practices-left')} ${left} ${t('complete.practices-to-task')}`,
  });
}
