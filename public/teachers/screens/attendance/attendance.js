/**
 * @file Teacher's attendance section: the students of a group, each one
 * with a switch to mark who is absent today (ADR 0031). Like progress, one
 * tab and one carousel panel per group: swiping shows the next group.
 */

import '../../../components/button/button.js';
import { drawSwitch } from '../../../components/switch/switch.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { t } from '../../../js/i18n/es.js';
import { today } from '../../../js/today.js';
import { formatDayLongMonth } from '../../../js/dates.js';
import { requireElement } from '../../../js/utils.js';
import { teacherSession } from '../../js/teacher-session.js';
import { getGroup, saveAttendance } from '../../js/teacher-progress.js';
import { absentIds } from '../../js/attendance.js';
import { dayKey } from '../../js/seen-today.js';
import { drawTabs, listenCarousel } from '../progress/progress.js';
import { idToText } from '../groups/groups.js';

/**
 * Draws today's attendance of the group named in the route, e.g.
 * `#/attendance?group=7-2`, or of the first one.
 * @param {HTMLElement} container - The layout's `<main>`.
 * @param {URLSearchParams} [params] - `group` from the route.
 */
export async function showAttendance(
  container,
  params = new URLSearchParams(),
) {
  const teacher = await teacherSession.getSession();
  if (!teacher) {
    location.replace('#/login');
    return;
  }
  const { groupIds } = teacher;
  const asked = params.get('group') ?? '';
  const openId = groupIds.includes(asked) ? asked : groupIds[0];

  container.dataset.groupId = openId;

  const panels = groupIds
    .map(
      (id) => /* HTML */ `
        <section
          class="group-carousel__panel"
          data-group="${id}"
          aria-label="${idToText(id)}"
        ></section>
      `,
    )
    .join('');
  container.innerHTML = /* HTML */ `
    ${drawTabs(groupIds, openId, '#/attendance')}
    <div class="group-carousel" data-carousel>${panels}</div>
  `;
  const carousel = requireElement(container, '[data-carousel]', HTMLElement);
  listenCarousel(container, carousel, groupIds, '#/attendance');

  // One listener for every switch: the change bubbles up from the switch
  container.addEventListener('change', (event) => {
    const input = /** @type {HTMLInputElement} */ (event.target);
    const row = input.closest('[data-child]');
    const childId = row?.getAttribute('data-child');
    if (!row || !childId) return;
    saveAttendance(childId, input.checked);
    paintRow(row, input.checked);
  });

  /** @param {string} id */
  const panelOf = (id) =>
    requireElement(carousel, `[data-group="${id}"]`, HTMLElement);
  // The open group first; then the others, so swiping shows them filled
  await fillList(panelOf(openId), openId);
  for (const id of groupIds.filter((other) => other !== openId)) {
    await fillList(panelOf(id), id);
  }
}

/**
 * Fills the list with the group's students, or a message: no internet
 * without a copy, another error (both with a retry button), or no students.
 * @param {HTMLElement} box - Where the list is drawn.
 * @param {string} groupId - E.g. `'7-1'`.
 * @returns {Promise<void>}
 */
async function fillList(box, groupId) {
  let students;
  try {
    ({ students } = await getGroup(groupId));
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    const text =
      error.type === 'offline'
        ? t('teachers.progress.offline')
        : t('teachers.progress.error');
    box.innerHTML = drawMessage(
      text,
      `<balam-button text="${t('progress.retry')}" variant="secondary" data-retry></balam-button>`,
    );
    box
      .querySelector('[data-retry]')
      ?.addEventListener('click', () => fillList(box, groupId));
    return;
  }

  if (students.length === 0) {
    box.innerHTML = drawMessage(t('teachers.progress.empty'));
    return;
  }
  const absent = absentIds(students, dayKey(today()));
  const rows = students
    .map((student) => {
      if (student.withdrawnOn) {
        // Stays in the list, with no switch: there is nothing to mark
        return /* HTML */ `
          <li>
            <div class="attendance__label attendance__label_withdrawn">
              <span class="attendance__name">
                ${student.name} ${withdrawnLabel(student.withdrawnOn)}
              </span>
            </div>
          </li>
        `;
      }
      const isAbsent = absent.includes(student.id);
      return /* HTML */ `
        <li>
          <label
            class="attendance__label ${isAbsent ? 'attendance__label_absent' : ''}"
            data-child="${student.id}"
          >
            <span class="attendance__name">${student.name}</span>
            <span class="attendance__state" aria-hidden="true" data-state>
              ${stateText(isAbsent)}
            </span>
            ${drawSwitch(isAbsent, false, true)}
          </label>
        </li>
      `;
    })
    .join('');
  box.innerHTML = /* HTML */ `
    <h2 class="attendance__title">${t('teachers.attendance.title')}</h2>
    <p class="attendance__date">
      ${t('teachers.attendance.today')} · ${formatDayLongMonth(today())}
    </p>
    <ul class="attendance__list">
      ${rows}
    </ul>
  `;
}

/**
 * The word next to the switch, so the color is not the only clue.
 * @param {boolean} isAbsent - Whether the switch is on.
 * @returns {string} "Faltó" or "Vino".
 */
function stateText(isAbsent) {
  return isAbsent
    ? t('teachers.attendance.absent')
    : t('teachers.attendance.present');
}

/**
 * Updates a row after its switch changes: the word and the pink background.
 * @param {Element} row - The row's `<label>`.
 * @param {boolean} isAbsent - Whether the switch is now on.
 */
function paintRow(row, isAbsent) {
  row.classList.toggle('attendance__label_absent', isAbsent);
  const state = row.querySelector('[data-state]');
  if (state) state.textContent = stateText(isAbsent);
}

/**
 * Draws a message in place of the list, with an optional button.
 * @param {string} text - What the message says.
 * @param {string} [extra] - HTML under the text, e.g. a retry button.
 * @returns {string} HTML of the message.
 */
function drawMessage(text, extra = '') {
  return /* HTML */ `
    <div class="attendance__centered" role="status">
      <p class="attendance__message">${text}</p>
      ${extra}
    </div>
  `;
}
