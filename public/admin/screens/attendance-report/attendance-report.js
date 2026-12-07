/**
 * @file Balam Admin's monthly attendance report (ADR 0042): the group's
 * attendance and enrollment (ADR 0048) for one month, split by girls and boys. The group comes from
 * the student list kept on the device. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import {
  readGroupAttendance,
  readSchoolDays,
  saveSchoolDays,
} from '../../js/attendance-adapter.js';
import {
  monthReport,
  parseSchoolDays,
  schoolDaysOfMonth,
} from '../../js/attendance-report.js';
import { EnrollError } from '../../js/enroll.js';
import { getStudents } from '../../js/students-list.js';

/** @typedef {import('../../js/attendance-report.js').MonthReport} MonthReport */
/** @typedef {import('../../js/attendance-report.js').SexReport} SexReport */

/**
 * Draws the numbers of one sex.
 * @param {string} title - e.g. `Niñas`.
 * @param {SexReport} numbers
 * @returns {string} HTML.
 */
function drawSex(title, numbers) {
  return /* HTML */ `
    <li class="attendance-report__row">
      <p class="attendance-report__name">${title}</p>
      <p class="attendance-report__percent text-display">${numbers.percent}%</p>
      <p class="attendance-report__detail">
        ${numbers.absences} ${t('admin.attendance.absences')}
      </p>
    </li>
  `;
}

/**
 * Draws the enrollment table, in the order of the paper report.
 * @param {MonthReport} report
 * @returns {string} HTML.
 */
function drawEnrollment({ girls, boys }) {
  const rows = /** @type {const} */ ([
    'initial',
    'entered',
    'withdrew',
    'final',
  ]);
  const lines = rows
    .map(
      (row) => /* HTML */ `
        <tr>
          <th class="attendance-report__cell" scope="row">
            ${t(`admin.attendance.${row}`)}
          </th>
          <td class="attendance-report__cell">${girls[row]}</td>
          <td class="attendance-report__cell">${boys[row]}</td>
        </tr>
      `,
    )
    .join('');
  return /* HTML */ `
    <li class="attendance-report__row">
      <table class="attendance-report__table">
        <thead>
          <tr>
            <th
              class="attendance-report__cell attendance-report__name"
              scope="col"
            >
              ${t('admin.attendance.enrollment')}
            </th>
            <th class="attendance-report__cell" scope="col">
              ${t('admin.attendance.girls')}
            </th>
            <th class="attendance-report__cell" scope="col">
              ${t('admin.attendance.boys')}
            </th>
          </tr>
        </thead>
        <tbody>
          ${lines}
        </tbody>
      </table>
    </li>
  `;
}

/**
 * Shows the attendance report inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAttendanceReport(app, onBack) {
  const appBar = drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.attendance.title')}</h1>
  `);

  app.innerHTML = /* HTML */ `
    ${appBar}
    <div class="attendance-report">
      <div class="attendance-report__groups" data-groups></div>
      <div class="attendance-report__months">
        <button
          type="button"
          class="icon-button ripple"
          data-previous
          aria-label="${t('admin.attendance.previous')}"
        >
          ${icon('chevron-left')}
        </button>
        <p class="attendance-report__month" data-month></p>
        <button
          type="button"
          class="icon-button ripple"
          data-next
          aria-label="${t('admin.attendance.next')}"
        >
          ${icon('chevron-right')}
        </button>
      </div>
      <p class="attendance-report__message" role="status" data-message>
        ${t('admin.attendance.loading')}
      </p>
      <ul class="attendance-report__list" data-list></ul>
      <div class="attendance-report__days">
        <div class="attendance-report__days-row">
          <balam-text-field
            data-days
            type="number"
            label="${t('admin.attendance.days')}"
          ></balam-text-field>
          <balam-button
            data-days-save
            text="${t('admin.attendance.days-save')}"
            loading-text="${t('admin.attendance.days-saving')}"
            variant="secondary"
          ></balam-button>
        </div>
        <p class="attendance-report__note" role="status" data-note></p>
      </div>
    </div>
  `;

  const groupsBox = requireElement(app, '[data-groups]', HTMLElement);
  const monthLabel = requireElement(app, '[data-month]', HTMLElement);
  const message = requireElement(app, '[data-message]', HTMLElement);
  const note = requireElement(app, '[data-note]', HTMLElement);
  const list = requireElement(app, '[data-list]', HTMLElement);
  const daysField = requireElement(app, '[data-days]', HTMLElement);
  const saveButton = requireElement(app, '[data-days-save]', BalamButton);
  requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
    'click',
    onBack,
  );

  const today = new Date();
  let year = today.getFullYear();
  let month = today.getMonth() + 1;
  let groupId = '';
  let rows =
    /** @type {import('../../js/attendance-report.js').ReportStudent[]} */ ([]);
  let withoutSex = 0;
  /** School days the principal gave, by month (`2027-03`); read once each. */
  const savedDays = /** @type {Map<string, number | null>} */ (new Map());

  /** @returns {string} The month as `2027-03`. */
  const monthKey = () => `${year}-${String(month).padStart(2, '0')}`;
  /** @returns {HTMLInputElement | null} The input inside the days field. */
  const daysInput = () => daysField.querySelector('input');

  /** Draws the month's numbers from the students and days already read. */
  function drawReport() {
    const first = new Date(year, month - 1, 1);
    monthLabel.textContent = first.toLocaleDateString('es', {
      month: 'long',
      year: 'numeric',
    });
    const saved = savedDays.get(monthKey()) ?? null;
    const days = saved ?? schoolDaysOfMonth(year, month).length;
    const input = daysInput();
    if (input) input.value = String(days);
    const report = monthReport(rows, year, month, days);
    note.textContent =
      saved === null ? t('admin.attendance.days-suggested') : '';
    message.textContent =
      withoutSex > 0 ? `${t('admin.attendance.without-sex')}${withoutSex}` : '';
    list.innerHTML =
      drawSex(t('admin.attendance.girls'), report.girls) +
      drawSex(t('admin.attendance.boys'), report.boys) +
      drawEnrollment(report);
  }

  /** Reads the month's school days if they are not known yet, then draws. */
  async function loadMonth() {
    const key = monthKey();
    try {
      if (!savedDays.has(key)) {
        savedDays.set(key, await readSchoolDays(groupId, key));
      }
      drawReport();
    } catch (error) {
      showError(error);
    }
  }

  /**
   * Says what went wrong.
   * @param {unknown} error
   * @param {HTMLElement} [line] - Where to write it; the message line by default.
   */
  function showError(error, line = message) {
    const type = error instanceof EnrollError ? error.type : 'unknown';
    line.textContent = t(
      type === 'offline'
        ? 'admin.attendance.error.offline'
        : 'admin.attendance.error.unknown',
    );
  }

  /** Reads the group once; changing the month does not read it again. */
  async function loadGroup() {
    message.textContent = t('admin.attendance.loading');
    list.innerHTML = '';
    savedDays.clear();
    try {
      ({ students: rows, withoutSex } = await readGroupAttendance(groupId));
      await loadMonth();
    } catch (error) {
      showError(error);
    }
  }

  saveButton.addEventListener('click', async () => {
    const days = parseSchoolDays(daysInput()?.value ?? '');
    if (days === null) {
      note.textContent = t('admin.attendance.days-invalid');
      return;
    }
    saveButton.loading = true;
    try {
      await saveSchoolDays(groupId, monthKey(), days);
      savedDays.set(monthKey(), days);
      drawReport();
      note.textContent = t('admin.attendance.days-saved');
    } catch (error) {
      showError(error, note);
    }
    saveButton.loading = false;
  });

  /**
   * Moves the month and draws again.
   * @param {number} step - `-1` for the month before, `1` for the next.
   */
  function moveMonth(step) {
    const moved = new Date(year, month - 1 + step, 1);
    year = moved.getFullYear();
    month = moved.getMonth() + 1;
    if (groupId !== '') loadMonth();
  }
  requireElement(app, '[data-previous]', HTMLButtonElement).addEventListener(
    'click',
    () => moveMonth(-1),
  );
  requireElement(app, '[data-next]', HTMLButtonElement).addEventListener(
    'click',
    () => moveMonth(1),
  );

  getStudents()
    .then(({ students }) => {
      const groups = [
        ...new Set(
          students
            .filter((student) => student.deletedAt === null)
            .map((student) => student.groupId),
        ),
      ].sort();
      if (groups.length === 0) {
        message.textContent = t('admin.attendance.empty');
        return;
      }
      groupId = groups[0];
      // With only one group there is nothing to choose
      if (groups.length > 1) {
        groupsBox.innerHTML = groups
          .map(
            (id) => /* HTML */ `
              <button
                type="button"
                class="attendance-report__group ripple"
                data-group="${escapeHtml(id)}"
                aria-pressed="${id === groupId}"
              >
                ${escapeHtml(id)}
              </button>
            `,
          )
          .join('');
      }
      groupsBox.addEventListener('click', (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-group]',
        );
        if (!button) return;
        groupId = button.getAttribute('data-group') ?? '';
        for (const other of groupsBox.querySelectorAll('[data-group]')) {
          other.setAttribute('aria-pressed', String(other === button));
        }
        loadGroup();
      });
      loadGroup();
    })
    .catch(() => {
      message.textContent = t('admin.attendance.error.unknown');
    });
}
