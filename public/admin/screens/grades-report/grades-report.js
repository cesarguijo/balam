/**
 * @file Balam Admin's grades report (ADR 0044): counts the students of the
 * group by ranges the admin types each time, for the average of each
 * subject and for the final average. It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { readGrades } from '../../js/grades-adapter.js';
import {
  SUBJECTS,
  countByRanges,
  finalAverage,
  parseRanges,
  rangeShare,
  rangeTone,
  subjectAverage,
} from '../../js/grades.js';
import { EnrollError } from '../../js/enroll.js';
import { isActive } from '../../js/students.js';
import { getStudents } from '../../js/students-list.js';

/** @typedef {import('../../js/grades.js').Range} Range */

/**
 * Draws one card: the title and one row with a bar per range.
 * @param {string} title - e.g. `Ciencias Naturales`.
 * @param {(number | null)[]} averages - One per student.
 * @param {Range[]} ranges
 * @param {string} [modifier] - Extra class, for the final average card.
 * @returns {string} HTML.
 */
function drawTable(title, averages, ranges, modifier = '') {
  const { counts, noRange, missing } = countByRanges(averages, ranges);
  const rows = ranges
    .map(
      (range, index) => /* HTML */ `
        <li class="grades-report__row">
          <span>${escapeHtml(range.name)} (${range.from}-${range.to})</span>
          <strong>${counts[index]}</strong>
          <span class="grades-report__track" aria-hidden="true">
            <span
              class="grades-report__bar grades-report__bar--${rangeTone(index, ranges.length)}"
              style="inline-size: ${rangeShare(counts[index], averages.length)}%"
            ></span>
          </span>
        </li>
      `,
    )
    .join('');
  const notes = [
    noRange > 0 ? `${t('admin.gradesReport.no-range')}${noRange}` : '',
    missing > 0 ? `${t('admin.gradesReport.missing')}${missing}` : '',
  ]
    .filter((note) => note !== '')
    .join(' · ');
  return /* HTML */ `
    <section class="grades-report__table ${modifier}">
      <h2 class="grades-report__subject">${title}</h2>
      <ul class="grades-report__list">
        ${rows}
      </ul>
      ${notes && `<p class="grades-report__note">${notes}</p>`}
    </section>
  `;
}

/**
 * The app bar with the back arrow and the title.
 * @returns {string} HTML.
 */
function appBar() {
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.gradesReport.title')}</h1>
  `);
}

/**
 * Shows the grades report inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showGradesReport(app, onBack) {
  const year = new Date().getFullYear();
  let groupId = '';

  /** Connects the arrow of the app bar. */
  function listenBack() {
    requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
      'click',
      onBack,
    );
  }

  /**
   * Draws the screen with only a message, when there is no report to make.
   * @param {string} text - Already translated.
   */
  function drawMessage(text) {
    app.innerHTML = /* HTML */ `
      ${appBar()}
      <div class="grades-report">
        <p class="grades-report__message" role="status">${text}</p>
      </div>
    `;
    listenBack();
  }

  /**
   * Draws the report interface with group selection.
   * @param {string[]} groupIds
   */
  function drawInterface(groupIds) {
    const groupButtons =
      groupIds.length > 1
        ? groupIds
            .map(
              (id) => /* HTML */ `
                <button
                  type="button"
                  class="grades-report__group ripple"
                  data-group="${id}"
                  aria-pressed="${id === groupId}"
                >
                  ${id}
                </button>
              `,
            )
            .join('')
        : '';
    app.innerHTML = /* HTML */ `
      ${appBar()}
      <div class="grades-report">
        <div class="grades-report__groups" data-groups>${groupButtons}</div>
        <div class="grades-report__card">
          <label class="grades-report__label" for="ranges">
            ${t('admin.gradesReport.ranges')}
          </label>
          <textarea
            id="ranges"
            class="grades-report__ranges"
            rows="4"
            data-ranges
          ></textarea>
        </div>
        <balam-button
          data-make
          text="${t('admin.gradesReport.make')}"
        ></balam-button>
        <p class="grades-report__message" role="status" data-message></p>
        <div data-tables></div>
      </div>
    `;

    const groupsBox = requireElement(app, '[data-groups]', HTMLElement);
    const rangesField = requireElement(
      app,
      '[data-ranges]',
      HTMLTextAreaElement,
    );
    const message = requireElement(app, '[data-message]', HTMLElement);
    const tables = requireElement(app, '[data-tables]', HTMLElement);
    const makeButton = requireElement(app, '[data-make]', BalamButton);

    rangesField.value = t('admin.gradesReport.example');
    listenBack();

    groupsBox.addEventListener('click', (event) => {
      const button = /** @type {HTMLElement} */ (event.target).closest(
        '[data-group]',
      );
      if (!button) return;
      groupId = button.getAttribute('data-group') ?? '';
      drawInterface(groupIds);
    });

    makeButton.addEventListener('click', async () => {
      const ranges = parseRanges(rangesField.value);
      if (ranges === null) {
        message.textContent = t('admin.gradesReport.invalid');
        return;
      }
      message.textContent = t('admin.gradesReport.loading');
      tables.innerHTML = '';
      try {
        const { students } = await getStudents();
        const ids = students
          .filter((s) => isActive(s) && s.groupId === groupId)
          .map((s) => s.id);
        const grades = await readGrades(groupId, year);
        message.textContent = `${groupId} · ${ids.length} ${t('admin.gradesReport.students')}`;
        tables.innerHTML =
          drawTable(
            t('admin.gradesReport.final'),
            ids.map((id) => finalAverage(grades[id])),
            ranges,
            'grades-report__table--final',
          ) +
          SUBJECTS.map((subject) =>
            drawTable(
              t(`subject.${subject}`),
              ids.map((id) => subjectAverage(grades[id]?.[subject])),
              ranges,
            ),
          ).join('');
      } catch (error) {
        const type = error instanceof EnrollError ? error.type : 'unknown';
        message.textContent = t(
          type === 'offline'
            ? 'admin.gradesReport.error.offline'
            : 'admin.gradesReport.error.unknown',
        );
      }
    });
  }

  getStudents()
    .then(({ students }) => {
      const groupIds = [
        ...new Set(
          students.filter((s) => s.deletedAt === null).map((s) => s.groupId),
        ),
      ].sort();
      if (groupIds.length === 0) {
        drawMessage(t('admin.gradesReport.empty'));
        return;
      }
      groupId = groupIds[0];
      drawInterface(groupIds);
    })
    .catch(() => drawMessage(t('admin.gradesReport.error.unknown')));
}
