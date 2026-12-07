/**
 * @file Balam Admin's age statistics (ADR 0043): a table with grade, age and
 * how many girls (N) and boys (V) have that age today. The groups come from
 * the student list kept on the device. It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { requireElement } from '../../../js/utils.js';
import { readGroupsAges } from '../../js/age-adapter.js';
import { ageReport, groupByGrade } from '../../js/age-report.js';
import { EnrollError } from '../../js/enroll.js';
import { getStudents } from '../../js/students-list.js';

/** @typedef {import('../../js/age-report.js').AgeReport} AgeReport */

/**
 * Today as `YYYY-MM-DD`, using the device's local day.
 * @returns {string}
 */
function todayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * Draws the card with the totals of all grades.
 * @param {AgeReport} report
 * @returns {string} HTML.
 */
function drawTotals(report) {
  return /* HTML */ `
    <p class="age-report__card age-report__totals">
      <span>${t('admin.ages.total')}</span>
      <span>${t('admin.ages.girls')} ${report.girls}</span>
      <span>${t('admin.ages.boys')} ${report.boys}</span>
    </p>
  `;
}

/**
 * Draws one card for a grade: one row per age.
 * @param {{ grade: number, rows: AgeReport['rows'] }} group
 * @returns {string} HTML.
 */
function drawGrade({ grade, rows }) {
  const lines = rows
    .map(
      (row) => /* HTML */ `
        <tr>
          <th class="age-report__cell" scope="row">
            ${row.age} ${t('admin.ages.years')}
          </th>
          <td class="age-report__cell age-report__cell--number">
            ${row.girls}
          </td>
          <td class="age-report__cell age-report__cell--number">${row.boys}</td>
        </tr>
      `,
    )
    .join('');
  return /* HTML */ `
    <section class="age-report__card">
      <h2 class="age-report__grade">${grade}.º</h2>
      <table class="age-report__table">
        <thead>
          <tr>
            <th class="age-report__cell" scope="col">${t('admin.ages.age')}</th>
            <th class="age-report__cell age-report__cell--number" scope="col">
              ${t('admin.ages.girls')}
            </th>
            <th class="age-report__cell age-report__cell--number" scope="col">
              ${t('admin.ages.boys')}
            </th>
          </tr>
        </thead>
        <tbody>
          ${lines}
        </tbody>
      </table>
    </section>
  `;
}

/**
 * Shows the age statistics inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAgeReport(app, onBack) {
  const today = todayText();
  const appBar = drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.ages.title')}</h1>
  `);

  app.innerHTML = /* HTML */ `
    ${appBar}
    <div class="age-report">
      <p class="age-report__message" data-date>
        ${t('admin.ages.date')}${new Date().toLocaleDateString('es')}
      </p>
      <p class="age-report__message" role="status" data-message>
        ${t('admin.ages.loading')}
      </p>
      <div class="age-report__list" data-list></div>
    </div>
  `;

  const message = requireElement(app, '[data-message]', HTMLElement);
  const list = requireElement(app, '[data-list]', HTMLElement);
  requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
    'click',
    onBack,
  );

  getStudents()
    .then(({ students }) => {
      const groups = [
        ...new Set(
          students
            .filter((student) => student.deletedAt === null)
            .map((student) => student.groupId),
        ),
      ];
      if (groups.length === 0) {
        message.textContent = t('admin.ages.empty');
        return null;
      }
      return readGroupsAges(groups);
    })
    .then((rows) => {
      if (rows === null) return;
      const report = ageReport(rows, today);
      list.innerHTML =
        drawTotals(report) + groupByGrade(report.rows).map(drawGrade).join('');
      message.textContent =
        report.incomplete > 0
          ? `${t('admin.ages.incomplete')}${report.incomplete}`
          : '';
    })
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      message.textContent = t(
        type === 'offline'
          ? 'admin.ages.error.offline'
          : 'admin.ages.error.unknown',
      );
    });
}
