/**
 * @file The two grades on top of the path: the open partial so far and the
 * points of the year. Tapping one explains it in a panel that comes down
 * from under the top, which stays in view.
 */

import '../../../components/progress-bar/progress-bar.js';
import { percentRing } from '../../../components/progress-ring/progress-ring.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { today } from '../../../js/today.js';
import {
  accumulatedPoints,
  gradesSoFar,
  partialsSoFar,
  PASSING_GRADE,
  PASSING_POINTS,
  YEAR_POINTS,
} from '../../js/family-grades.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../../js/child-task.js').ChildPath} ChildPath
 * @typedef {ReturnType<typeof gradesSoFar>} Graded
 */

/**
 * Draws what a panel says: a title, the number, its bar with a mark at the
 * minimum to pass, and the explanation.
 * @param {object} panel
 * @param {string} panel.title - e.g. "Nota del parcial 1".
 * @param {number} panel.value - e.g. 3.
 * @param {number} panel.max - e.g. 100.
 * @param {number} panel.passing - Where the mark goes, e.g. 70.
 * @param {string} panel.text - HTML of the explanation.
 * @returns {string} HTML of the panel's content.
 */
function drawPanel({ title, value, max, passing, text }) {
  return /* HTML */ `
    <h2 class="grades__title">${title}</h2>
    <p class="grades__value">
      <strong>${value}</strong> ${t('progress.of')} ${max}
    </p>
    <div class="grades__bar" style="--_mark: ${(passing / max) * 100}%">
      <balam-progress-bar
        type="course"
        value="${value}"
        max="${max}"
        label="${title}"
      ></balam-progress-bar>
      <span class="grades__mark">${t('grades.minimum')}: ${passing}</span>
    </div>
    ${text}
  `;
}

/**
 * Explains the grade of the open partial and its two halves.
 * @param {Graded} grades - From `gradesSoFar`.
 * @returns {string} HTML of the panel's content.
 */
function drawPartial(grades) {
  const grade = grades.at(-1);
  if (!grade) return `<p>${t('progress.grade-later')}</p>`;
  return drawPanel({
    title: `${t('progress.grade')} ${grade.partial} ${grade.open ? t('progress.so-far') : ''}`,
    value: grade.total,
    max: 100,
    passing: PASSING_GRADE,
    text: /* HTML */ `
      <p>
        <strong>${t('grades.homework')}: ${grade.homework}</strong>
        ${t('progress.of')} 50. ${t('grades.homework-help')}
      </p>
      <p>
        <strong>${t('grades.mastery')}: ${grade.mastery}</strong>
        ${t('progress.of')} 50. ${t('grades.mastery-help')}
      </p>
    `,
  });
}

/**
 * Explains the points of the year and how many are left to pass.
 * @param {Graded} grades - From `gradesSoFar`.
 * @returns {string} HTML of the panel's content.
 */
function drawYear(grades) {
  if (grades.length === 0) return `<p>${t('progress.grade-later')}</p>`;
  const points = accumulatedPoints(grades);
  const left = PASSING_POINTS - points;
  const goal =
    left > 0
      ? `${t('grades.left')} <strong>${left}</strong> ${t('grades.to-pass')}`
      : t('grades.passed');
  // The points to pass only make sense with every partial (ADR 0048)
  const hasAll = grades.length === partialsSoFar(today()).length;
  return drawPanel({
    title: t('grades.year'),
    value: points,
    max: YEAR_POINTS,
    passing: PASSING_POINTS,
    text: /* HTML */ `
      <p>${t('grades.year-help')}</p>
      ${hasAll ? `<p>${goal}</p>` : ''}
    `,
  });
}

/** What draws each panel. @type {Record<string, (grades: Graded) => string>} */
const panels = { partial: drawPartial, year: drawYear };

/**
 * Draws the two grades, as buttons, and their panel, closed. A dash when
 * there is no grade.
 * @param {TaskProgress} progress - The child's progress.
 * @param {ChildPath} path - From `loadChildPath`.
 * @returns {string} HTML of the grades.
 */
export function drawGrades(progress, path) {
  const grades = gradesSoFar(progress, today(), path);
  const points = accumulatedPoints(grades);
  const last = grades.at(-1);

  return /* HTML */ `
    <button
      class="grades__button"
      data-grade="partial"
      aria-expanded="false"
      aria-label="${t('progress.grade')} ${last?.partial ?? ''}: ${last?.total ?? t('progress.grade-later')}"
    >
      ${icon('file-pencil')} ${last?.total ?? '–'}
    </button>
    <button
      class="grades__button"
      data-grade="year"
      aria-expanded="false"
      aria-label="${t('grades.year')}: ${last ? points : t('progress.grade-later')}"
    >
      <span class="grades__points">
        ${percentRing((points / YEAR_POINTS) * 100)} ${icon('star')}
      </span>
      ${last ? points : '–'}
    </button>
    <div class="grades__cover" hidden>
      <div class="grades__panel" role="status"></div>
    </div>
  `;
}

/**
 * Makes the grades open their panel. The same number, the dark area or
 * Escape close it; the other number changes what it says.
 * @param {HTMLElement} top - The top of the path, with the grades inside.
 * @param {TaskProgress} progress - The child's progress.
 * @param {ChildPath} path - From `loadChildPath`.
 */
export function listenGrades(top, progress, path) {
  const grades = gradesSoFar(progress, today(), path);
  const cover = top.querySelector('.grades__cover');
  const panel = top.querySelector('.grades__panel');
  const buttons = [...top.querySelectorAll('[data-grade]')];
  if (!(cover instanceof HTMLElement) || !panel) return;

  /** @param {Element | null} active - The number to explain; `null` closes. */
  const open = (active) => {
    cover.hidden = active === null;
    for (const button of buttons) {
      button.setAttribute('aria-expanded', String(button === active));
    }
    const name = active?.getAttribute('data-grade') ?? '';
    panel.innerHTML = panels[name]?.(grades) ?? '';
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      open(isOpen ? null : button);
    });
  }
  cover.addEventListener('click', (event) => {
    if (event.target === cover) open(null);
  });
  top.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') open(null);
  });
}
