/**
 * @file Teacher's progress section (ADR 0028): one tab per group, like the
 * child tabs of the families' app, and a carousel with one panel per group.
 * The browser scrolls the carousel sideways (CSS scroll snap), so swiping
 * shows the next group under the finger. Each panel lists the students
 * sorted by whom to call first (most classes behind, then most items to
 * fix); a row opens the student's review. The groups come from the copy on
 * the phone; "Actualizar lista" in the menu reads them again.
 */

import { avatar } from '../../../components/avatar/avatar.js';
import { loader } from '../../../components/loader/loader.js';
import '../../../components/button/button.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { expectedLesson } from '../../../js/lessons.js';
import { SCHOOL_CALENDAR } from '../../../js/school-calendar.js';
import { today } from '../../../js/today.js';
import { requireElement } from '../../../js/utils.js';
import { callOrder } from '../../../progress/js/review-state.js';
import { teacherSession } from '../../js/teacher-session.js';
import {
  getGroup,
  getSeenToday,
  pendingCount,
  refreshGroups,
  sendOutbox,
  takeRefreshResult,
} from '../../js/teacher-progress.js';
import { initials, summarize } from '../../js/student-summary.js';
import { loadGroupLessons } from '../../js/grade-classes.js';
import { gradeOfGroup } from '../../../js/lessons/grades-to-load.js';
import { CLASSES_PER_GRADE } from '../../../progress/js/year-end.js';
import { panelIndex } from '../../js/group-carousel.js';
import { idToText } from '../groups/groups.js';
import { absentIds } from '../../js/attendance.js';
import { dayKey } from '../../js/seen-today.js';

/**
 * @typedef {import('../../js/student-summary.js').StudentSummary} StudentSummary
 */

/**
 * Picks a number with its word in singular or plural, e.g. "1 clase atrás",
 * "3 clases atrás".
 * @param {number} count
 * @param {string} key - Start of the keys, e.g. `'teachers.progress.behind'`.
 * @returns {string}
 */
function counted(count, key) {
  return `${count} ${t(`${key}-${count === 1 ? 'one' : 'many'}`)}`;
}

/**
 * Draws the second line of a row: behind or ahead, then items to fix.
 * @param {StudentSummary} student
 * @returns {string} HTML of the line.
 */
function drawDetail(student) {
  const parts = [];
  if (student.behind > 0) {
    parts.push(
      `<span class="group-progress__behind">${counted(student.behind, 'teachers.progress.behind')}</span>`,
    );
  } else if (student.ahead > 0) {
    parts.push(counted(student.ahead, 'teachers.progress.ahead'));
  } else {
    parts.push(t('teachers.progress.up-to-date'));
  }
  if (student.toFix > 0) {
    parts.push(
      `<span class="group-progress__to-fix">${student.toFix} ${t('teachers.progress.to-fix')}</span>`,
    );
  }
  return parts.join(' · ');
}

/**
 * Draws one student row. The ones seen today look quieter but keep their
 * place. Every avatar has the same color: here color is kept for the states
 * (behind, to fix, up to date), so it does not compete with them.
 * @param {StudentSummary} student
 * @param {string} groupId - E.g. `'7-1'`.
 * @param {string | null} [withdrawnOn] - Last day attended, if they withdrew.
 * @returns {string} HTML of the row.
 */
function drawRow(student, groupId, withdrawnOn = null) {
  const seen = student.seen
    ? /* HTML */ `<span class="group-progress__seen">
        ${icon('check')} ${t('teachers.progress.seen')}
      </span>`
    : '';
  return /* HTML */ `
    <li>
      <a
        class="group-progress__row ${student.seen ? 'group-progress__row_seen' : ''} ripple"
        href="#/progress/student?group=${groupId}&child=${student.id}"
      >
        ${avatar({ text: initials(student.name), order: 1 })}
        <span class="group-progress__text">
          <span class="group-progress__name">${student.name}</span>
          <span class="group-progress__detail">
            ${withdrawnLabel(withdrawnOn) || drawDetail(student)}
          </span>
        </span>
        ${seen}
      </a>
    </li>
  `;
}

/**
 * Draws the "3 cambios sin enviar" notice, or nothing.
 * @param {number} count - Reviews waiting to be sent.
 * @returns {string}
 */
function drawUnsent(count) {
  if (count === 0) return '';
  return /* HTML */ `
    <p class="group-progress__unsent" role="status">
      ${icon('wifi-off')}
      <span>
        ${counted(count, 'teachers.progress.unsent')} ·
        ${t('teachers.progress.unsent-detail')}
      </span>
    </p>
  `;
}

/**
 * Draws how the last "Actualizar lista" went, or nothing.
 * @param {'done' | 'offline' | 'error' | null} result
 * @returns {string}
 */
function drawRefreshResult(result) {
  if (!result) return '';
  return /* HTML */ `
    <p class="group-progress__notice" role="status">
      ${t(`teachers.progress.refresh-${result}`)}
    </p>
  `;
}

/**
 * Draws one tab per group, like the child tabs of the families' app but
 * with no avatar: the group's name already says it all. The attendance
 * screen uses them too. With one group there is nothing to choose: it
 * shows the name, not a tab that does nothing.
 * @param {string[]} groupIds - The teacher's groups, e.g. `['7-1', '7-2']`.
 * @param {string} openId - The group shown, e.g. `'7-1'`.
 * @param {string} route - Where each tab goes, e.g. `'#/progress'`.
 * @returns {string} HTML of the tabs.
 */
export function drawTabs(groupIds, openId, route) {
  if (groupIds.length === 1) {
    return /* HTML */ `
      <div class="group-tabs">
        <p class="group-tabs__tab group-tabs__tab_selected">
          ${idToText(openId)}
        </p>
      </div>
    `;
  }
  const tabs = groupIds.map((id) => {
    const isOpen = id === openId;
    return /* HTML */ `
      <a
        class="group-tabs__tab ripple ${isOpen ? 'group-tabs__tab_selected' : ''}"
        href="${route}?group=${id}"
        ${isOpen ? 'aria-current="page"' : ''}
        data-tab="${id}"
      >
        ${idToText(id)}
      </a>
    `;
  });
  return `<nav class="group-tabs">${tabs.join('')}</nav>`;
}

/**
 * Marks the tab of the group in view.
 * @param {HTMLElement} container
 * @param {string} openId
 */
function markTab(container, openId) {
  container.querySelectorAll('[data-tab]').forEach((tab) => {
    const isOpen = tab.getAttribute('data-tab') === openId;
    tab.classList.toggle('group-tabs__tab_selected', isOpen);
    if (isOpen) {
      tab.setAttribute('aria-current', 'page');
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      tab.removeAttribute('aria-current');
    }
  });
}

/**
 * Draws gray rows shaped like the student list, while it loads.
 * Screen readers hear the loading text instead of the gray blocks.
 * @returns {string} HTML of the skeleton.
 */
function drawSkeleton() {
  const row = /* HTML */ `
    <li class="group-progress__row">
      <span class="avatar avatar--large group-progress__placeholder"></span>
      <span class="group-progress__text">
        <span
          class="group-progress__placeholder group-progress__placeholder_name"
        ></span>
        <span
          class="group-progress__placeholder group-progress__placeholder_detail"
        ></span>
      </span>
    </li>
  `;
  return /* HTML */ `
    <ul
      class="group-progress__list"
      role="status"
      aria-label="${t('teachers.progress.loading')}"
    >
      ${row.repeat(7)}
    </ul>
  `;
}

/**
 * Draws a short message in the middle of a panel, e.g. while loading.
 * @param {string} text - Already translated.
 * @param {string} [extra] - HTML under the text, e.g. the loader or a button.
 * @returns {string}
 */
function drawMessage(text, extra = '') {
  return /* HTML */ `
    <div class="group-progress__centered" role="status">
      <p class="group-progress__message">${text}</p>
      ${extra}
    </div>
  `;
}

/**
 * Fills one group's panel: its students in call order, or a message.
 * @param {HTMLElement} panel - The group's panel in the carousel.
 * @param {string} groupId - E.g. `'7-1'`.
 * @returns {Promise<void>}
 */
async function fillPanel(panel, groupId) {
  panel.innerHTML = drawSkeleton();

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
    panel.innerHTML = drawMessage(
      text,
      `<balam-button text="${t('progress.retry')}" variant="secondary" data-retry></balam-button>`,
    );
    panel
      .querySelector('[data-retry]')
      ?.addEventListener('click', () => fillPanel(panel, groupId));
    return;
  }

  const group = await loadGroupLessons(groupId, students);
  if (!group) {
    panel.innerHTML = drawMessage(t('teachers.progress.no-classes'));
    return;
  }
  const { classes } = group;
  const seenIds = getSeenToday();
  /** @param {import('../../js/to-student.js').Student} student */
  const toSummary = (student) => {
    // Each student has their own: a late one is expected less (ADR 0048)
    const expected = expectedLesson({
      ...SCHOOL_CALENDAR,
      today: today(),
      totalLessons: CLASSES_PER_GRADE[gradeOfGroup(groupId)],
      enrolledOn: student.progress.enrolledOn,
    });
    return summarize(student, { classes, expected, seenIds });
  };
  const active = students.filter((student) => !student.withdrawnOn);
  // Withdrawn students go last: nobody has to call them (ADR 0048)
  const withdrawn = students
    .filter((student) => student.withdrawnOn)
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  const sorted = callOrder(
    active.map(toSummary),
    absentIds(active, dayKey(today())),
  );
  const count = sorted.length;
  const countText = `${count} ${t(count === 1 ? 'teachers.progress.student' : 'teachers.progress.students')}`;
  const rows = [
    ...sorted.map((student) => drawRow(student, groupId)),
    ...withdrawn.map((student) =>
      drawRow(toSummary(student), groupId, student.withdrawnOn),
    ),
  ].join('');
  panel.innerHTML = /* HTML */ `
    <p class="group-progress__count">${countText}</p>
    ${
      students.length > 0
        ? `<ul class="group-progress__list">${rows}</ul>`
        : `<p class="group-progress__message">${t('teachers.progress.empty')}</p>`
    }
  `;
}

/**
 * Keeps the tabs and the address in step with the carousel: while it
 * scrolls, the tab of the panel in view is marked; when it stops, the
 * address changes too (without drawing again), so coming back from a
 * student opens the same group. A tab scrolls the carousel to its group.
 * It starts on the group in `container.dataset.groupId`, with no animation.
 * @param {HTMLElement} container - Holds the tabs and the carousel.
 * @param {HTMLElement} carousel - The `.group-carousel` element.
 * @param {string[]} groupIds - One panel per group, in the same order.
 * @param {string} route - The section's address, e.g. `'#/progress'`.
 */
export function listenCarousel(container, carousel, groupIds, route) {
  const openId = container.dataset.groupId ?? groupIds[0];
  carousel.scrollLeft = groupIds.indexOf(openId) * carousel.clientWidth;
  markTab(container, openId);

  const inView = () =>
    groupIds[
      panelIndex(carousel.scrollLeft, carousel.clientWidth, groupIds.length)
    ];

  carousel.addEventListener(
    'scroll',
    () => {
      const id = inView();
      if (id !== container.dataset.groupId) {
        container.dataset.groupId = id;
        markTab(container, id);
      }
    },
    { passive: true },
  );
  carousel.addEventListener('scrollend', () => {
    history.replaceState(null, '', `${route}?group=${inView()}`);
  });

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  container.querySelectorAll('[data-tab]').forEach((tab) => {
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      const index = groupIds.indexOf(tab.getAttribute('data-tab') ?? '');
      carousel.scrollTo({
        left: index * carousel.clientWidth,
        behavior: calm ? 'auto' : 'smooth',
      });
    });
  });

  // Turning the phone or resizing the window: stay on the same group
  new ResizeObserver(() => {
    const index = groupIds.indexOf(container.dataset.groupId ?? '');
    carousel.scrollLeft = index * carousel.clientWidth;
  }).observe(carousel);
}

/**
 * Shows the teacher's groups, opening the one named in the route, e.g.
 * `#/progress?group=7-2`, or the first one.
 * @param {HTMLElement} container - The layout's `<main>`.
 * @param {URLSearchParams} [params] - `group` from the route.
 */
export async function showProgress(container, params = new URLSearchParams()) {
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
          class="group-carousel__panel group-progress"
          data-group="${id}"
          aria-label="${idToText(id)}"
        ></section>
      `,
    )
    .join('');
  container.innerHTML = /* HTML */ `
    ${drawTabs(groupIds, openId, '#/progress')}
    <div class="group-progress__notices">
      ${drawRefreshResult(takeRefreshResult())}
      <div data-unsent>${drawUnsent(pendingCount())}</div>
    </div>
    <div class="group-carousel" data-carousel>${panels}</div>
  `;

  const carousel = requireElement(container, '[data-carousel]', HTMLElement);
  listenCarousel(container, carousel, groupIds, '#/progress');

  /** @param {string} id */
  const panelOf = (id) =>
    requireElement(carousel, `[data-group="${id}"]`, HTMLElement);
  // The open group first; then the others, so swiping shows them filled.
  // Each comes from the copy, or costs one read per student the first time.
  await fillPanel(panelOf(openId), openId);
  for (const id of groupIds.filter((other) => other !== openId)) {
    await fillPanel(panelOf(id), id);
  }

  // The notice goes away by itself once the outbox is sent
  if (pendingCount() > 0) {
    sendOutbox().then((left) => {
      const unsent = container.querySelector('[data-unsent]');
      if (unsent) unsent.innerHTML = drawUnsent(left);
    });
  }
}

/**
 * "Actualizar lista" in the menu: reads every group again from the server,
 * then draws the section again, which says how it went. While it reads, the
 * list says so.
 * @returns {Promise<void>}
 */
export async function refreshProgress() {
  const teacher = await teacherSession.getSession();
  if (!teacher) return;
  const notices = document.querySelector('.group-progress__notices');
  if (notices instanceof HTMLElement) {
    notices.innerHTML = drawMessage(
      t('teachers.progress.refreshing'),
      loader(),
    );
  }
  await refreshGroups(teacher.groupIds);
  // Draw the section again, with the new copies and the result
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
