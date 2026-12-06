/**
 * @file Balam Admin's honor roll (ADR 0047): the admin picks a group and a
 * partial and sees the students whose cumulative average is 91 or more.
 * It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { readGrades } from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { HONOR_ROLL_MIN, honorRoll } from '../../js/partial-reports.js';
import { getStudents } from '../../js/students-list.js';

/**
 * Draws a screen that only has a title, a message and the back button.
 * @param {HTMLElement} app
 * @param {string} message - Already translated.
 * @param {() => void} onBack
 */
function showMessage(app, message, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="honor-roll">
      <h1 class="text-title">${t('admin.honorRoll.title')}</h1>
      <p class="honor-roll__message">${message}</p>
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
 * Shows the honor roll inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showHonorRoll(app, onBack) {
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
        `<balam-button data-partial="${partial}" text="${t('admin.honorRoll.partial')} ${partial}" variant="secondary"></balam-button>`,
    ).join('');
    app.innerHTML = /* HTML */ `
      <div class="honor-roll">
        <h1 class="text-title">${t('admin.honorRoll.title')}</h1>
        <div class="honor-roll__buttons" data-groups>${groupButtons}</div>
        <p class="honor-roll__message">
          ${t('admin.honorRoll.choose-partial')}
        </p>
        <div class="honor-roll__buttons" data-partials>${partialButtons}</div>
        <p class="honor-roll__message" role="status" data-message></p>
        <ol class="honor-roll__list" data-list></ol>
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
        message.textContent = t('admin.honorRoll.loading');
        list.innerHTML = '';
        try {
          const { students } = await getStudents();
          const group = students.filter(
            (s) => s.deletedAt === null && s.groupId === groupId,
          );
          const grades = await readGrades(groupId, year);
          const { honored, missing } = honorRoll(group, grades, partial);
          const notes = [
            honored.length === 0
              ? t('admin.honorRoll.none').replace(
                  '{min}',
                  String(HONOR_ROLL_MIN),
                )
              : `${t('admin.honorRoll.partial')} ${partial} · ${honored.length}`,
            missing > 0 ? `${t('admin.honorRoll.missing')}${missing}` : '',
          ];
          message.textContent = notes.filter((note) => note !== '').join(' · ');
          list.innerHTML = honored
            .map(
              (student) => /* HTML */ `
                <li class="honor-roll__row">
                  <span>${escapeHtml(student.name)}</span>
                  <strong>${student.average}</strong>
                </li>
              `,
            )
            .join('');
        } catch (error) {
          const type = error instanceof EnrollError ? error.type : 'unknown';
          message.textContent = t(
            type === 'offline'
              ? 'admin.honorRoll.error.offline'
              : 'admin.honorRoll.error.unknown',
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
        showMessage(app, t('admin.honorRoll.empty'), onBack);
        return;
      }
      groupId = groupIds[0];
      drawInterface(groupIds);
    })
    .catch(() => {
      showMessage(app, t('admin.honorRoll.error.unknown'), onBack);
    });
}
