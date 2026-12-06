/**
 * @file Balam Admin's failing list (ADR 0047): the admin picks a group and a
 * partial and sees the students failing a subject (average below 70).
 * It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { readGrades } from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { failingList } from '../../js/partial-reports.js';
import { getStudents } from '../../js/students-list.js';

/**
 * Draws a screen that only has a title, a message and the back button.
 * @param {HTMLElement} app
 * @param {string} message - Already translated.
 * @param {() => void} onBack
 */
function showMessage(app, message, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="failing-list">
      <h1 class="text-title">${t('admin.failingList.title')}</h1>
      <p class="failing-list__message">${message}</p>
      <balam-button
        data-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;
  requireElement(app, '[data-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );
}

/**
 * Shows the failing list inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showFailingList(app, onBack) {
  const year = new Date().getFullYear();
  let groupId = '';

  /**
   * Draws the group buttons, the partial buttons and the (still empty) list.
   * @param {string[]} groupIds
   */
  function drawInterface(groupIds) {
    const groupButtons =
      groupIds.length > 1
        ? groupIds
            .map(
              (id) =>
                `<balam-button data-group="${id}" text="${id}" variant="${id === groupId ? 'primary' : 'secondary'}"></balam-button>`,
            )
            .join('')
        : '';
    const partialButtons = PARTIALS.map(
      (partial) =>
        `<balam-button data-partial="${partial}" text="${t('admin.failingList.partial')} ${partial}" variant="secondary"></balam-button>`,
    ).join('');
    app.innerHTML = /* HTML */ `
      <div class="failing-list">
        <h1 class="text-title">${t('admin.failingList.title')}</h1>
        <div class="failing-list__buttons" data-groups>${groupButtons}</div>
        <p class="failing-list__message">
          ${t('admin.failingList.choose-partial')}
        </p>
        <div class="failing-list__buttons" data-partials>${partialButtons}</div>
        <p class="failing-list__message" role="status" data-message></p>
        <ol class="failing-list__list" data-list></ol>
        <balam-button
          data-back
          text="${t('admin.enroll.back')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;

    const message = requireElement(app, '[data-message]', HTMLElement);
    const list = requireElement(app, '[data-list]', HTMLElement);
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      onBack,
    );

    requireElement(app, '[data-groups]', HTMLElement).addEventListener(
      'click',
      (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-group]',
        );
        if (!button) return;
        groupId = button.getAttribute('data-group') ?? '';
        drawInterface(groupIds);
      },
    );

    requireElement(app, '[data-partials]', HTMLElement).addEventListener(
      'click',
      async (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-partial]',
        );
        if (!button) return;
        const partial = Number(button.getAttribute('data-partial'));
        message.textContent = t('admin.failingList.loading');
        list.innerHTML = '';
        try {
          const { students } = await getStudents();
          const group = students.filter(
            (s) => s.deletedAt === null && s.groupId === groupId,
          );
          const grades = await readGrades(groupId, year);
          const { failing, missing } = failingList(group, grades, partial);
          const notes = [
            failing.length === 0
              ? t('admin.failingList.none')
              : `${t('admin.failingList.partial')} ${partial} · ${failing.length}`,
            missing > 0 ? `${t('admin.failingList.missing')}${missing}` : '',
          ];
          message.textContent = notes.filter((note) => note !== '').join(' · ');
          list.innerHTML = failing
            .map(
              (student) => /* HTML */ `
                <li class="failing-list__row">
                  <strong>${escapeHtml(student.name)}</strong>
                  <span>
                    ${student.subjects.length} ·
                    ${student.subjects.map((s) => t(`subject.${s}`)).join(', ')}
                  </span>
                </li>
              `,
            )
            .join('');
        } catch (error) {
          const type = error instanceof EnrollError ? error.type : 'unknown';
          message.textContent = t(
            type === 'offline'
              ? 'admin.failingList.error.offline'
              : 'admin.failingList.error.unknown',
          );
        }
      },
    );
  }

  getStudents()
    .then(({ students }) => {
      const groupIds = [
        ...new Set(
          students.filter((s) => s.deletedAt === null).map((s) => s.groupId),
        ),
      ].sort();
      if (groupIds.length === 0) {
        showMessage(app, t('admin.failingList.empty'), onBack);
        return;
      }
      groupId = groupIds[0];
      drawInterface(groupIds);
    })
    .catch(() => {
      showMessage(app, t('admin.failingList.error.unknown'), onBack);
    });
}
