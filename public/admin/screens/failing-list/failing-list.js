/**
 * @file Balam Admin's failing list (ADR 0047): the admin picks a group and a
 * partial and sees the students failing a subject (average below 70).
 * It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { readGrades } from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { failingList } from '../../js/partial-reports.js';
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
    <h1>${t('admin.failingList.title')}</h1>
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
      class="failing-list__choice ripple"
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
    <div class="failing-list">
      <p class="failing-list__message" role="status">${message}</p>
    </div>
  `;
  listenBack(app, onBack);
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
            .map((id) => choiceButton(`data-group="${id}"`, id, id === groupId))
            .join('')
        : '';
    const partialButtons = PARTIALS.map((partial) =>
      choiceButton(
        `data-partial="${partial}"`,
        `${t('admin.failingList.partial')} ${partial}`,
        false,
      ),
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar()}
      <div class="failing-list">
        <div class="failing-list__groups" data-groups>${groupButtons}</div>
        <p class="failing-list__label">
          ${t('admin.failingList.choose-partial')}
        </p>
        <div class="failing-list__partials" data-partials>
          ${partialButtons}
        </div>
        <p role="status" data-message></p>
        <p class="failing-list__message" data-missing></p>
        <ol class="failing-list__list" data-list></ol>
      </div>
    `;

    const message = requireElement(app, '[data-message]', HTMLElement);
    const missingNote = requireElement(app, '[data-missing]', HTMLElement);
    const list = requireElement(app, '[data-list]', HTMLElement);
    listenBack(app, onBack);

    /**
     * Writes the status line; the state picks how it looks.
     * @param {'loading' | 'summary' | 'none' | 'error'} state
     * @param {string} html - Already translated and safe.
     */
    function showStatus(state, html) {
      message.className = `failing-list__status failing-list__status--${state}`;
      message.innerHTML = html;
    }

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
        showStatus('loading', t('admin.failingList.loading'));
        missingNote.textContent = '';
        list.innerHTML = '';
        try {
          const { students } = await getStudents();
          const group = students.filter(
            (s) => isActive(s) && s.groupId === groupId,
          );
          const grades = await readGrades(groupId, year);
          const { failing, missing } = failingList(group, grades, partial);
          if (failing.length === 0) {
            showStatus(
              'none',
              `${icon('circle-check')}<span>${t('admin.failingList.none')}</span>`,
            );
          } else {
            const summary = t(
              failing.length === 1
                ? 'admin.failingList.one'
                : 'admin.failingList.many',
            );
            showStatus(
              'summary',
              summary.replace('{count}', String(failing.length)),
            );
          }
          missingNote.textContent =
            missing > 0 ? `${t('admin.failingList.missing')}${missing}` : '';
          list.innerHTML = failing
            .map(
              (student, index) => /* HTML */ `
                <li class="failing-list__row">
                  <p class="failing-list__name">
                    <span aria-hidden="true">${index + 1}.</span>
                    ${escapeHtml(student.name)}
                  </p>
                  <ul class="failing-list__subjects">
                    ${student.subjects
                      .map(
                        (subject) =>
                          `<li class="failing-list__subject">${t(`subject.${subject}`)}</li>`,
                      )
                      .join('')}
                  </ul>
                </li>
              `,
            )
            .join('');
        } catch (error) {
          const type = error instanceof EnrollError ? error.type : 'unknown';
          showStatus(
            'error',
            t(
              type === 'offline'
                ? 'admin.failingList.error.offline'
                : 'admin.failingList.error.unknown',
            ),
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
