/**
 * @file Balam Admin's age statistics (ADR 0043): a table with grade, age and
 * how many girls (N) and boys (V) have that age today. The groups come from
 * the student list kept on the device. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { requireElement } from '../../../js/utils.js';
import { readGroupsAges } from '../../js/age-adapter.js';
import { ageReport } from '../../js/age-report.js';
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
 * Draws the table: one row per grade and age, and the totals at the end.
 * @param {AgeReport} report
 * @returns {string} HTML.
 */
function drawTable(report) {
  const rows = report.rows
    .map(
      (row) => /* HTML */ `
        <tr>
          <td class="age-report__cell">${row.grade}.º</td>
          <td class="age-report__cell">${row.age}</td>
          <td class="age-report__cell age-report__cell--number">${row.girls}</td>
          <td class="age-report__cell age-report__cell--number">${row.boys}</td>
        </tr>
      `,
    )
    .join('');
  return /* HTML */ `
    <table class="age-report__table">
      <thead>
        <tr>
          <th class="age-report__cell" scope="col">${t('admin.ages.grade')}</th>
          <th class="age-report__cell" scope="col">${t('admin.ages.age')}</th>
          <th class="age-report__cell age-report__cell--number" scope="col">
            <abbr title="${t('admin.ages.girls')}">${t('admin.ages.girls-short')}</abbr>
          </th>
          <th class="age-report__cell age-report__cell--number" scope="col">
            <abbr title="${t('admin.ages.boys')}">${t('admin.ages.boys-short')}</abbr>
          </th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
      <tfoot>
        <tr>
          <th class="age-report__cell" scope="row" colspan="2">
            ${t('admin.ages.total')}
          </th>
          <td class="age-report__cell age-report__cell--number">${report.girls}</td>
          <td class="age-report__cell age-report__cell--number">${report.boys}</td>
        </tr>
      </tfoot>
    </table>
  `;
}

/**
 * Shows the age statistics inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAgeReport(app, onBack) {
  const today = todayText();
  app.innerHTML = /* HTML */ `
    <div class="age-report">
      <h1 class="text-title">${t('admin.ages.title')}</h1>
      <p class="age-report__message" data-date>
        ${t('admin.ages.date')}${new Date().toLocaleDateString('es')}
      </p>
      <p class="age-report__message" role="status" data-message>
        ${t('admin.ages.loading')}
      </p>
      <div class="age-report__box" data-table></div>
      <balam-button
        data-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const message = requireElement(app, '[data-message]', HTMLElement);
  const tableBox = requireElement(app, '[data-table]', HTMLElement);
  requireElement(app, '[data-back]', BalamButton).addEventListener(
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
      tableBox.innerHTML = drawTable(report);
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
