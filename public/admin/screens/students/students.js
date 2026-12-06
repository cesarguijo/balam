/**
 * @file Balam Admin's student search (ADR 0040): finds a child by name or
 * identity number in the list kept on the device, with the group and the
 * enrollment year to tell two children with the same name apart. It does
 * not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { findStudents } from '../../js/students.js';
import { showEditStudent } from '../edit-student/edit-student.js';
import { showNotes } from '../notes/notes.js';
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
        <li class="students__row">
          <p class="students__name">${escapeHtml(student.name)}</p>
          <p class="students__detail">
            ${t('admin.students.grade')} ${escapeHtml(student.groupId)} ·
            ${t('admin.students.year')}
            ${new Date(student.createdAt).getFullYear()}
            ${student.idNumber ? `· ${escapeHtml(student.idNumber)}` : ''}
          </p>
          <p class="students__detail">
            ${
              student.hasFamily
                ? t('admin.students.with-family')
                : t('admin.students.without-family')
            }
          </p>
          <balam-button
            data-edit="${escapeHtml(student.id)}"
            text="${t('admin.students.edit')}"
            variant="tertiary"
          ></balam-button>
          <balam-button
            data-notes="${escapeHtml(student.id)}"
            text="${t('admin.students.notes')}"
            variant="tertiary"
          ></balam-button>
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
  app.innerHTML = /* HTML */ `
    <div class="students">
      <h1 class="text-title">${t('admin.students.title')}</h1>
      <balam-text-field
        data-students-search
        label="${t('admin.students.search')}"
        hidden
      ></balam-text-field>
      <p class="students__message" role="status" data-students-message>
        ${t('admin.students.loading')}
      </p>
      <ul class="students__list" data-students-list></ul>
      <balam-button
        data-students-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const search = requireElement(app, '[data-students-search]', HTMLElement);
  const message = requireElement(app, '[data-students-message]', HTMLElement);
  const list = requireElement(app, '[data-students-list]', HTMLElement);
  requireElement(app, '[data-students-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  getStudents()
    .then(({ students, offline }) => {
      message.hidden = !offline;
      if (offline) message.textContent = t('admin.students.offline');
      search.hidden = false;
      list.innerHTML = drawRows(findStudents(students, ''));
      // One listener for the whole list, because the rows are drawn again
      list.addEventListener('click', (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-edit], [data-notes]',
        );
        const id =
          button?.getAttribute('data-edit') ??
          button?.getAttribute('data-notes');
        const student = students.find((candidate) => candidate.id === id);
        if (!student) return;
        if (button?.hasAttribute('data-notes')) {
          showNotes(app, student, showAgain);
        } else {
          showEditStudent(app, student, showAgain);
        }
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
