/**
 * @file Balam Admin's monthly attendance report (ADR 0042): the group's
 * attendance for one month, split by girls and boys. The group comes from
 * the student list kept on the device. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { requireElement } from '../../../js/utils.js';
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
      <p class="attendance-report__percent text-title">${numbers.percent}%</p>
      <p class="attendance-report__detail">
        ${numbers.students} ${t('admin.attendance.students')} ·
        ${numbers.absences} ${t('admin.attendance.absences')}
      </p>
    </li>
  `;
}

/**
 * Shows the attendance report inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAttendanceReport(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="attendance-report">
      <h1 class="text-title">${t('admin.attendance.title')}</h1>
      <div class="attendance-report__groups" data-groups></div>
      <div class="attendance-report__months">
        <balam-button
          data-previous
          text="${t('admin.attendance.previous')}"
          variant="tertiary"
        ></balam-button>
        <p class="attendance-report__month" data-month></p>
        <balam-button
          data-next
          text="${t('admin.attendance.next')}"
          variant="tertiary"
        ></balam-button>
      </div>
      <div class="attendance-report__days">
        <balam-text-field
          data-days
          type="number"
          label="${t('admin.attendance.days')}"
        ></balam-text-field>
        <balam-button
          data-days-save
          text="${t('admin.attendance.days-save')}"
          variant="secondary"
        ></balam-button>
      </div>
      <p class="attendance-report__message" role="status" data-message>
        ${t('admin.attendance.loading')}
      </p>
      <ul class="attendance-report__list" data-list></ul>
      <balam-button
        data-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const groupsBox = requireElement(app, '[data-groups]', HTMLElement);
  const monthLabel = requireElement(app, '[data-month]', HTMLElement);
  const message = requireElement(app, '[data-message]', HTMLElement);
  const list = requireElement(app, '[data-list]', HTMLElement);
  const daysField = requireElement(app, '[data-days]', HTMLElement);
  const saveButton = requireElement(app, '[data-days-save]', BalamButton);
  requireElement(app, '[data-back]', BalamButton).addEventListener(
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
    message.textContent =
      (saved === null ? `${t('admin.attendance.days-suggested')} ` : '') +
      (withoutSex > 0
        ? `${t('admin.attendance.without-sex')}${withoutSex}`
        : '');
    list.innerHTML =
      drawSex(t('admin.attendance.girls'), report.girls) +
      drawSex(t('admin.attendance.boys'), report.boys);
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
   * Says what went wrong in the message line.
   * @param {unknown} error
   */
  function showError(error) {
    const type = error instanceof EnrollError ? error.type : 'unknown';
    message.textContent = t(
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
      message.textContent = t('admin.attendance.days-invalid');
      return;
    }
    saveButton.setAttribute('text', t('admin.attendance.days-saving'));
    try {
      await saveSchoolDays(groupId, monthKey(), days);
      savedDays.set(monthKey(), days);
      drawReport();
      message.textContent = t('admin.attendance.days-saved');
    } catch (error) {
      showError(error);
    }
    saveButton.setAttribute('text', t('admin.attendance.days-save'));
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
  requireElement(app, '[data-previous]', BalamButton).addEventListener(
    'click',
    () => moveMonth(-1),
  );
  requireElement(app, '[data-next]', BalamButton).addEventListener(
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
      // One button per group; usually there is only one (the homeroom)
      groupsBox.innerHTML = groups
        .map(
          (id) =>
            `<balam-button data-group="${id}" text="${id}" variant="secondary"></balam-button>`,
        )
        .join('');
      groupsBox.addEventListener('click', (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-group]',
        );
        if (!button) return;
        groupId = button.getAttribute('data-group') ?? '';
        loadGroup();
      });
      groupId = groups[0];
      loadGroup();
    })
    .catch(() => {
      message.textContent = t('admin.attendance.error.unknown');
    });
}
