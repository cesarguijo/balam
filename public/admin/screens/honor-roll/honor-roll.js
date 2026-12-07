/**
 * @file Balam Admin's honor roll (ADR 0047): the admin picks a group and a
 * partial and sees the students whose cumulative average is 91 or more.
 * It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { readGrades } from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { HONOR_ROLL_MIN, honorRoll } from '../../js/partial-reports.js';
import { isActive } from '../../js/students.js';
import { getStudents } from '../../js/students-list.js';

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
    <h1>${t('admin.honorRoll.title')}</h1>
  `);
}

/**
 * One button of the group or partial selector.
 * @param {string} data - e.g. `data-group="7A"`.
 * @param {string} text - Already translated.
 * @param {boolean} pressed - Whether it is the chosen one.
 * @returns {string} HTML.
 */
function choiceButton(data, text, pressed) {
  return /* HTML */ `
    <button
      type="button"
      class="honor-roll__choice ripple"
      ${data}
      aria-pressed="${pressed}"
    >
      ${text}
    </button>
  `;
}

/**
 * Connects the arrow of the app bar.
 * @param {HTMLElement} app
 * @param {() => void} onBack
 */
function listenBack(app, onBack) {
  requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
    'click',
    onBack,
  );
}

/**
 * Draws a screen that only has the app bar and a message.
 * @param {HTMLElement} app
 * @param {string} message - Already translated.
 * @param {() => void} onBack
 */
function showMessage(app, message, onBack) {
  app.innerHTML = /* HTML */ `
    ${appBar()}
    <div class="honor-roll">
      <p class="honor-roll__message" role="status">${message}</p>
    </div>
  `;
  listenBack(app, onBack);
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
            .map((id) => choiceButton(`data-group="${id}"`, id, id === groupId))
            .join('')
        : '';
    const partialButtons = PARTIALS.map((partial) =>
      choiceButton(
        `data-partial="${partial}"`,
        `${t('admin.honorRoll.partial')} ${partial}`,
        false,
      ),
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar()}
      <div class="honor-roll">
        <div class="honor-roll__groups" data-groups>${groupButtons}</div>
        <p class="honor-roll__label">${t('admin.honorRoll.choose-partial')}</p>
        <div class="honor-roll__partials" data-partials>${partialButtons}</div>
        <p class="honor-roll__summary" role="status" data-message></p>
        <ol class="honor-roll__list" data-list></ol>
        <p class="honor-roll__message" data-missing></p>
      </div>
    `;

    const message = requireElement(app, '[data-message]', HTMLElement);
    const missingNote = requireElement(app, '[data-missing]', HTMLElement);
    const list = requireElement(app, '[data-list]', HTMLElement);
    listenBack(app, onBack);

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
        for (const option of app.querySelectorAll('[data-partial]')) {
          option.setAttribute('aria-pressed', String(option === button));
        }
        missingNote.textContent = '';
        message.textContent = t('admin.honorRoll.loading');
        list.innerHTML = '';
        try {
          const { students } = await getStudents();
          const group = students.filter(
            (s) => isActive(s) && s.groupId === groupId,
          );
          const grades = await readGrades(groupId, year);
          const { honored, missing } = honorRoll(group, grades, partial);
          const word = t(
            honored.length === 1
              ? 'admin.honorRoll.student'
              : 'admin.honorRoll.students',
          );
          message.textContent =
            honored.length === 0
              ? t('admin.honorRoll.none').replace(
                  '{min}',
                  String(HONOR_ROLL_MIN),
                )
              : `${t('admin.honorRoll.partial')} ${partial} · ${honored.length} ${word}`;
          missingNote.textContent =
            missing > 0 ? `${t('admin.honorRoll.missing')}${missing}` : '';
          list.innerHTML = honored
            .map(
              (student, index) => /* HTML */ `
                <li class="honor-roll__row">
                  <span class="honor-roll__position" aria-hidden="true">
                    ${index + 1}
                  </span>
                  <span class="honor-roll__name"
                    >${escapeHtml(student.name)}</span
                  >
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
