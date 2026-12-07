/**
 * @file Balam Admin's student search (ADR 0040): finds a child by name or
 * identity number in the list kept on the device, with the group and the
 * enrollment year to tell two children with the same name apart. It does
 * not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { card } from '../../../components/card/card.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { findStudents } from '../../js/students.js';
import { showStudent } from '../student/student.js';
import { getStudents } from '../../js/students-list.js';

/** @typedef {import('../../js/students.js').Student} Student */

/**
 * Draws the rows of the list.
 * @param {Student[]} students
 * @returns {string} HTML.
 */
function drawRows(students) {
  if (students.length === 0) {
    return `<li class="students__empty">${t('admin.students.empty')}</li>`;
  }
  return students
    .map(
      (student) => /* HTML */ `
        <li>
          ${card(/* HTML */ `
            <button
              class="students__row ripple"
              data-student="${escapeHtml(student.id)}"
            >
              <span class="students__info">
                <span class="students__name text-label">
                  ${escapeHtml(student.name)}
                </span>
                ${withdrawnLabel(student.withdrawnOn)}
                <span class="students__detail text-body">
                  ${
                    student.groupId
                      ? `${t('admin.students.grade')} ${escapeHtml(student.groupId)}`
                      : t('admin.students.not-enrolled')
                  }
                  · ${t('admin.students.year')}
                  ${new Date(student.createdAt).getFullYear()}
                  ${student.idNumber ? `· ${escapeHtml(student.idNumber)}` : ''}
                </span>
                <span class="students__detail students__family text-body">
                  ${icon(student.hasFamily ? 'house' : 'house-dashed')}
                  ${
                    student.hasFamily
                      ? t('admin.students.with-family')
                      : t('admin.students.without-family')
                  }
                </span>
              </span>
              ${icon('chevron-right')}
            </button>
          `)}
        </li>
      `,
    )
    .join('');
}

/**
 * Shows the student search inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showStudents(app, onBack) {
  const showAgain = () => showStudents(app, onBack);
  const start = /* HTML */ `
    <button
      class="icon-button ripple"
      data-students-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.students.title')}</h1>
  `;
  app.innerHTML = /* HTML */ `
    <div class="students">
      ${drawAppBar(start)}
      <main class="students__content">
        <balam-text-field
          data-students-search
          left-icon="search"
          placeholder="${t('admin.students.search')}"
          hidden
        ></balam-text-field>
        <p class="students__message" role="status" data-students-message>
          ${t('admin.students.loading')}
        </p>
        <ul class="students__list" data-students-list></ul>
      </main>
    </div>
  `;

  const search = requireElement(app, '[data-students-search]', HTMLElement);
  const message = requireElement(app, '[data-students-message]', HTMLElement);
  const list = requireElement(app, '[data-students-list]', HTMLElement);
  requireElement(
    app,
    '[data-students-back]',
    HTMLButtonElement,
  ).addEventListener('click', onBack);

  getStudents()
    .then(({ students, offline }) => {
      message.hidden = !offline;
      if (offline) message.textContent = t('admin.students.offline');
      search.hidden = false;
      // The field has no visible label (the design shows only the
      // placeholder), so the input gets its name for screen readers here.
      search
        .querySelector('input')
        ?.setAttribute('aria-label', t('admin.students.search'));
      list.innerHTML = drawRows(findStudents(students, ''));
      // One listener for the whole list, because the rows are drawn again
      list.addEventListener('click', (event) => {
        const row = /** @type {HTMLElement} */ (event.target).closest(
          '[data-student]',
        );
        const student = students.find(
          (candidate) => candidate.id === row?.getAttribute('data-student'),
        );
        if (student) showStudent(app, student, showAgain);
      });
      search.addEventListener('input', () => {
        const text = search.querySelector('input')?.value ?? '';
        list.innerHTML = drawRows(findStudents(students, text));
      });
    })
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      message.textContent = t(
        type === 'offline'
          ? 'admin.students.error.offline'
          : `admin.enroll.error.${type}`,
      );
    });
}
