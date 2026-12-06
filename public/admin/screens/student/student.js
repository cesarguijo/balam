/**
 * @file Balam Admin's student screen: opens from a row of the search and
 * offers what the admin can do with that child. It is only a menu: the
 * edit and notes screens do the work.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { card } from '../../../components/card/card.js';
import { list } from '../../../components/list/list.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { showEditStudent } from '../edit-student/edit-student.js';
import { showNotes } from '../notes/notes.js';

/** @typedef {import('../../js/students.js').Student} Student */

/**
 * Shows the options for one student inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {Student} student - The child chosen in the search.
 * @param {() => void} onBack - Runs when the admin goes back to the search.
 */
export function showStudent(app, student, onBack) {
  const showAgain = () => showStudent(app, student, onBack);
  const start = /* HTML */ `
    <button
      class="icon-button ripple"
      data-student-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${escapeHtml(student.name)}</h1>
  `;
  const rows = list([
    {
      tag: 'button',
      selector: 'data-student-edit',
      leading: icon('edit'),
      content: t('admin.students.edit'),
      trailing: icon('chevron-right'),
    },
    {
      tag: 'button',
      selector: 'data-student-notes',
      leading: icon('file-text'),
      content: t('admin.students.notes'),
      trailing: icon('chevron-right'),
    },
  ]);

  app.innerHTML = /* HTML */ `
    <div class="student">
      ${drawAppBar(start)}
      <main class="student__content">${card(rows)}</main>
    </div>
  `;

  requireElement(app, '[data-student-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  requireElement(app, '[data-student-edit]', HTMLElement).addEventListener(
    'click',
    () => showEditStudent(app, student, showAgain),
  );
  requireElement(app, '[data-student-notes]', HTMLElement).addEventListener(
    'click',
    () => showNotes(app, student, showAgain),
  );
}
