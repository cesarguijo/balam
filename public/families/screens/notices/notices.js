/**
 * @file Notices section: shows the family the recent notices of the selected
 * child, inside the content area of the family layout (screens/family).
 */

import { drawNoticeDays } from '../../../components/notice-day/notice-day.js';
import { loader } from '../../../components/loader/loader.js';
import { t } from '../../../js/i18n/es.js';
import {
  getRecentNoticesRetrying,
  noticesForGroup,
} from '../../../js/notices.js';
import { familySession } from '../../js/family-session.js';
import { getListState } from './list-state.js';

/** @typedef {import('../../js/family-session.js').Family} Family */
/** @typedef {import('../../js/family-session.js').Child} Child */
/** @typedef {import('../../../js/notices.js').RecentNotices} RecentNotices */
/** @typedef {import('../../../js/notices.js').NoticeError} NoticeError */

/**
 * What one download brought: the notices (or the error) and the family as
 * it was used, refreshed from the server if the first try was refused.
 * @typedef {object} Download
 * @property {RecentNotices | NoticeError} result - The notices of every child, or why they failed.
 * @property {Family} family - The family whose groups were asked for.
 */

/**
 * The last download and the `<main>` it was made for. The tabs of one
 * layout share it, so switching child only filters what already arrived:
 * no loader and no read. Entering the section again draws a new `<main>`,
 * so it downloads again and brings what changed meanwhile.
 * @type {{ container: HTMLElement, download: Promise<Download> } | null}
 */
let last = null;

/**
 * Shows the notices of one child inside the content area. It only draws the
 * list: the header, the child tabs and the nav belong to the family layout.
 * It asks for the notices of every child at once, so a notice for two
 * siblings is read once; then it keeps only the selected child's group.
 * @param {HTMLElement} container - The layout's `<main>`, where the notices are drawn.
 * @param {Family} family - The family, for the groups of all their children.
 * @param {Child} child - The selected child, whose notices are shown.
 */
export async function showNotices(container, family, child) {
  container.dataset.childId = child.id;
  if (last?.container !== container) {
    drawState(container, undefined, child);
    last = { container, download: download(family) };
  }

  const { result, family: latest } = await last.download;

  // The family may have picked another child while waiting
  if (container.dataset.childId !== child.id) return;
  // After a refresh the child may be in another group: find them by id
  const current = latest.children.find((each) => each.id === child.id) ?? child;
  drawState(container, result, current);

  container
    .querySelector('[data-notices-retry]')
    ?.addEventListener('click', () => {
      last = null; // Forces a new download
      showNotices(container, latest, current);
    });
}

/**
 * Downloads the notices of every child. If the server refuses the groups,
 * reads the family again and retries once (see `getRecentNoticesRetrying`).
 * @param {Family} family - The family saved on the phone.
 * @returns {Promise<Download>} Never rejects: an error comes in `result`.
 */
async function download(family) {
  let latest = family;
  /** @type {RecentNotices | NoticeError} */
  const result = await getRecentNoticesRetrying(
    groupIdsOf(family),
    async () => {
      latest = await familySession.refresh();
      return groupIdsOf(latest);
    },
  ).catch((error) => {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    return error;
  });
  return { result, family: latest };
}

/**
 * Returns the groups of all the children, to ask for their notices at once.
 * @param {Family} family - The family.
 * @returns {string[]} One groupId per child, e.g. `['7-1', '8-1']`.
 */
function groupIdsOf(family) {
  return family.children.map((child) => child.groupId);
}

/**
 * Draws what `getListState` says for the selected child: the loader, the
 * list, or a message. The notices are filtered first, so "empty" means this
 * child has no notices, even if a sibling has.
 * @param {HTMLElement} container - Where the notices are drawn.
 * @param {RecentNotices | NoticeError | undefined} result - What arrived so far; `undefined` while waiting.
 * @param {Child} child - The selected child.
 */
function drawState(container, result, child) {
  container.dataset.childId = child.id;
  const forChild =
    result && 'notices' in result
      ? { ...result, notices: noticesForGroup(result.notices, child.groupId) }
      : result;
  const state = getListState(forChild);

  if (state === 'loading') {
    container.innerHTML = /* HTML */ `
      <div class="notices notices_centered" role="status">
        ${loader()}
        <p class="notices__message">${t('notices.loading')}</p>
      </div>
    `;
  } else if (state === 'empty') {
    container.innerHTML = drawMessage(t('notices.empty'), false);
  } else if (state === 'offline') {
    container.innerHTML = drawMessage(t('notices.offline'), true);
  } else if (state === 'error') {
    container.innerHTML = drawMessage(t('notices.error'), true);
  } else {
    // 'ready' or 'cached': there are notices; 'cached' may be out of date
    const notices = forChild && 'notices' in forChild ? forChild.notices : [];
    const warning =
      state === 'cached'
        ? `<p class="notices__warning" role="status">${t('notices.cached')}</p>`
        : '';
    container.innerHTML = /* HTML */ `
      <div class="notices">${warning}${drawNoticeDays(notices)}</div>
    `;
  }
}

/**
 * Draws a short message in the middle, with a retry button when retrying
 * may help (no internet or a server error).
 * @param {string} text - The message, already translated.
 * @param {boolean} canRetry - Whether to show the "Intentar de nuevo" button.
 * @returns {string} HTML of the message.
 */
function drawMessage(text, canRetry) {
  const retry = canRetry
    ? /* HTML */ `
        <button
          class="button button--secondary"
          type="button"
          data-notices-retry
        >
          <span class="button__body">
            <span class="button__label">${t('notices.retry')}</span>
          </span>
        </button>
      `
    : '';
  return /* HTML */ `
    <div class="notices notices_centered">
      <p class="notices__message">${text}</p>
      ${retry}
    </div>
  `;
}
