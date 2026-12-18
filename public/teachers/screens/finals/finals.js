/**
 * @file Teacher's grades section (ADR 0032): each student's math grade for
 * the current partial, to copy to the paper report card. Like attendance,
 * one tab and one carousel panel per group. The grade comes from the same
 * copy of the group, so it costs no extra reads.
 */

import '../../../components/button/button.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { t } from '../../../js/i18n/es.js';
import { today } from '../../../js/today.js';
import { SCHOOL_YEAR } from '../../../js/school-calendar.js';
import { requireElement } from '../../../js/utils.js';
import { currentPartial } from '../../../progress/js/current-partial.js';
import { teacherSession } from '../../js/teacher-session.js';
import { getGroup } from '../../js/teacher-progress.js';
import { loadGroupLessons } from '../../js/grade-classes.js';
import { gradeOfGroup } from '../../../js/lessons/grades-to-load.js';
import { studentGrade } from '../../../progress/js/student-grade.js';
import { yearEndOfGrade } from '../../../progress/js/year-end.js';
import { drawTabs, listenCarousel } from '../progress/progress.js';
import { idToText } from '../groups/groups.js';

/**
 * Draws the grades of the group named in the route, e.g.
 * `#/finals?group=7-2`, or of the first one.
 * @param {HTMLElement} container - The layout's `<main>`.
 * @param {URLSearchParams} [params] - `group` from the route.
 */
export async function showFinals(container, params = new URLSearchParams()) {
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
    ${drawTabs(groupIds, openId, '#/finals')}
    <div class="group-carousel" data-carousel>${panels}</div>
  `;
  const carousel = requireElement(container, '[data-carousel]', HTMLElement);
  listenCarousel(container, carousel, groupIds, '#/finals');

  const partial = currentPartial(today(), SCHOOL_YEAR.offWeeks);
  /** @param {string} id */
  const panelOf = (id) =>
    requireElement(carousel, `[data-group="${id}"]`, HTMLElement);
  // The open group first; then the others, so swiping shows them filled
  await fillList(panelOf(openId), openId, partial);
  for (const id of groupIds.filter((other) => other !== openId)) {
    await fillList(panelOf(id), id, partial);
  }
}

/**
 * Fills a panel with the group's students and their grades, in
 * alphabetical order like the report card, or a message.
 * @param {HTMLElement} box - Where the list is drawn.
 * @param {string} groupId - E.g. `'7-1'`.
 * @param {number} partial - 1 to 4.
 * @returns {Promise<void>}
 */
async function fillList(box, groupId, partial) {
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
      ?.addEventListener('click', () => fillList(box, groupId, partial));
    return;
  }

  if (students.length === 0) {
    box.innerHTML = drawMessage(t('teachers.progress.empty'));
    return;
  }
  const group = await loadGroupLessons(groupId, students);
  if (!group) {
    box.innerHTML = drawMessage(t('teachers.progress.no-classes'));
    return;
  }
  // The loaded classes tell where each class ends
  const options = {
    yearEndPosition: yearEndOfGrade(gradeOfGroup(groupId)),
    partial,
    classes: group.classes,
  };
  const rows = [...students]
    .sort((a, b) => a.name.localeCompare(b.name, 'es'))
    .map((student) => {
      const grade = studentGrade(student.progress, options);
      return /* HTML */ `
        <li class="partial-grades__row">
          <span class="partial-grades__name">
            ${student.name} ${withdrawnLabel(student.withdrawnOn)}
            ${
              grade
                ? `<small class="partial-grades__parts">
                  ${t('progress.homework')} ${grade.homework} ·
                  ${t('progress.mastery')} ${grade.mastery}
                </small>`
                : ''
            }
          </span>
          <span class="partial-grades__grade">${grade?.total ?? '—'}</span>
        </li>
      `;
    })
    .join('');
  box.innerHTML = /* HTML */ `
    <h2 class="partial-grades__title">
      ${t('teachers.finals.partial')} ${partial}
    </h2>
    <p class="partial-grades__hint">${t('teachers.finals.hint')}</p>
    <ul class="partial-grades__list">
      ${rows}
    </ul>
  `;
}

/**
 * Draws a message in place of the list, with an optional button.
 * @param {string} text - What the message says.
 * @param {string} [extra] - HTML under the text, e.g. a retry button.
 * @returns {string} HTML of the message.
 */
function drawMessage(text, extra = '') {
  return /* HTML */ `
    <div class="partial-grades__centered" role="status">
      <p class="partial-grades__message">${text}</p>
      ${extra}
    </div>
  `;
}
