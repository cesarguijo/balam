/**
 * @file Balam Admin's student screen: opens from a row of the search and
 * offers what the admin can do with that child. It is only a menu: the
 * edit, notes, enrollment and withdrawal screens do the work.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { card } from '../../../components/card/card.js';
import { list } from '../../../components/list/list.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { describeStudent } from '../../js/students.js';
import { showEditStudent } from '../edit-student/edit-student.js';
import { showNotes } from '../notes/notes.js';
import { showReEnroll } from '../re-enroll/re-enroll.js';
import { showWithdraw } from '../withdraw/withdraw.js';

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
  const facts = describeStudent(student);
  const data = [
    [
      t('admin.student.id'),
      facts.idNumber
        ? escapeHtml(facts.idNumber)
        : `<span class="student__missing">${t('admin.student.no-id')}</span>`,
    ],
    [
      t('admin.students.grade'),
      facts.groupId
        ? escapeHtml(facts.groupId)
        : `<span class="student__missing">${t('admin.students.not-enrolled')}</span>`,
    ],
    [t('admin.students.year'), String(facts.year)],
    [
      t('admin.student.family'),
      /* HTML */ `
        <span
          class="student__chip student__chip--${facts.hasFamily ? 'with' : 'without'}"
        >
          ${icon(facts.hasFamily ? 'house' : 'house-dashed')}
          ${t(facts.hasFamily ? 'admin.students.with-family' : 'admin.students.without-family')}
        </span>
      `,
    ],
  ]
    .map(
      ([label, value]) => /* HTML */ `
        <dt class="text-body student__label">${label}</dt>
        <dd class="text-label student__value">${value}</dd>
      `,
    )
    .join('');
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
    {
      tag: 'button',
      selector: 'data-student-re-enroll',
      leading: icon('user-plus'),
      content: t('admin.re-enroll.title'),
      trailing: icon('chevron-right'),
    },
    // Without a group there is nothing to withdraw from (ADR 0049)
    ...(student.groupId
      ? [
          {
            tag: 'button',
            selector: 'data-student-withdraw',
            leading: icon('user-off'),
            content: t(
              student.withdrawnOn
                ? 'admin.withdraw.correct'
                : 'admin.students.withdraw',
            ),
            trailing: icon('chevron-right'),
          },
        ]
      : []),
  ]);

  app.innerHTML = /* HTML */ `
    <div class="student">
      ${drawAppBar(start)}
      <main class="student__content">
        ${withdrawnLabel(student.withdrawnOn)}
        ${card(`<dl class="student__data">${data}</dl>`)}
        <div class="student__options">${card(rows)}</div>
      </main>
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
  requireElement(app, '[data-student-re-enroll]', HTMLElement).addEventListener(
    'click',
    () =>
      showReEnroll(app, student, {
        onBack: showAgain,
        // A student who enrolls again is no longer withdrawn
        onSaved: (groupId) =>
          showStudent(app, { ...student, groupId, withdrawnOn: null }, onBack),
      }),
  );
  app.querySelector('[data-student-withdraw]')?.addEventListener('click', () =>
    showWithdraw(app, student, {
      onBack: showAgain,
      onSaved: (withdrawnOn) =>
        showStudent(app, { ...student, withdrawnOn }, onBack),
    }),
  );
}
