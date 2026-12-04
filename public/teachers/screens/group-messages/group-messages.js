import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { html } from '../../js/html.js';
import { teacherSession } from '../../js/teacher-session.js';
import { groupAvatar, idToText } from '../groups/groups.js';
import '../../../components/page-title/page-title.js';
import {
  drawNotice,
  drawNoticeDays,
} from '../../../components/notice-day/notice-day.js';
import {
  isForAll,
  missingGroups,
  shareButtonText,
  splitNotice,
  targetGroups,
} from '../../../js/notice.js';
import { t } from '../../../js/i18n/es.js';
import '../../../components/message-composer/message-composer.js';
import {
  BalamMessageComposer,
  NoticeSendEvent,
} from '../../../components/message-composer/message-composer.js';
import { BalamActionSheet } from '../../../components/action-sheet/action-sheet.js';
import { assertType, requireElement } from '../../../js/utils.js';
import {
  deleteNotice,
  editNotice,
  getRecentAllGroupsNotices,
  getRecentNoticesRetrying,
  NoticeError,
  noticesForGroup,
  publishNotice,
} from '../../../js/notices.js';
import { BalamNoticeEditor } from '../../../components/notice-editor/notice-editor.js';
/**
 * @param {HTMLElement} app
 * @param {URLSearchParams} [params]
 */
export async function showGroupMessage(app, params) {
  const teacher = await teacherSession.getSession();
  if (!teacher) {
    location.replace('#/login');
    return;
  }

  const groupId = params?.get('group') ?? '';
  const isOwnGroup = groupId === 'all' || teacher.groupIds?.includes(groupId);
  if (!isOwnGroup) {
    location.replace('#/groups');
    return;
  }

  const start = html`
    <balam-page-title text="${idToText(groupId)}" back="#/groups">
      ${groupAvatar(groupId, teacher.groupIds ?? [])}
    </balam-page-title>
  `;

  const { notices } = isForAll(groupId)
    ? await getRecentAllGroupsNotices(teacher.groupIds ?? [])
    : await getRecentNoticesRetrying(teacher.groupIds ?? [], async () => {
        const fresh = await teacherSession.refresh();
        return fresh.groupIds ?? [];
      }).then((result) => ({
        notices: noticesForGroup(result.notices, groupId),
      }));
  notices.reverse();

  app.innerHTML = html`
    <div class="group-messages">
      ${drawAppBar(start)}
      <div data-messages-notices class="group-messages__notices">
        ${drawNoticeDays(notices)}
      </div>
      <balam-action-sheet data-action-sheet></balam-action-sheet>
      <balam-message-composer></balam-message-composer>
      <balam-notice-editor></balam-notice-editor>
    </div>
  `;

  const editor = requireElement(app, 'balam-notice-editor', BalamNoticeEditor);

  const composer = requireElement(
    app,
    'balam-message-composer',
    BalamMessageComposer,
  );

  // Only with a mouse: on a phone the keyboard would cover the messages
  const hasMouse = window.matchMedia('(pointer: fine)').matches;
  if (hasMouse) composer.focus();

  /** @type {import('../../../js/notice.js').Notice | null} */
  let editing = null;

  composer.addEventListener('notice-send', async (event) => {
    assertType(event, NoticeSendEvent);
    const text = event.text;

    composer.setAttribute('status', 'sending');
    let id;
    const groupIds = targetGroups(groupId, teacher.groupIds ?? []);
    try {
      id = await publishNotice(groupIds, { text }, isForAll(groupId));
    } catch {
      composer.setAttribute('status', 'offline');
      return;
    }

    const now = new Date();
    notices.push({
      id,
      text,
      createdAt: now,
      updatedAt: now,
      groupIds: groupIds,
      deleted: false,
    });

    noticeList.innerHTML = drawNoticeDays(notices);
    noticeList.scrollTop = noticeList.scrollHeight;
    composer.removeAttribute('status');
    composer.clear();
  });

  editor.addEventListener('notice-send', async (event) => {
    assertType(event, NoticeSendEvent);
    const editComposer = event.target;
    assertType(editComposer, BalamMessageComposer);
    if (!editing) return;
    editComposer.setAttribute('status', 'sending');
    await saveEdit(editing, event.text, editComposer);
  });

  const sheet = requireElement(app, '[data-action-sheet]', BalamActionSheet);

  const noticeList = requireElement(
    app,
    '[data-messages-notices]',
    HTMLElement,
  );

  noticeList.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    // The tap may land on the title or the time, so climb to the notice
    const article = event.target.closest('[data-notice-day]');
    if (!(article instanceof HTMLElement)) return;

    const notice = notices.find((item) => item.id === article.dataset.noticeId);
    if (!notice) return; // a tap between notices, or on a day label
    const { title, body } = splitNotice(notice.text);
    /** @type {import('../../../components/action-sheet/action-sheet.js').ActionSheetOptions} */
    const actionSheetOption = {
      iconName: 'megaphone',
      title: title,
      subtitle: body,
      items: [
        {
          iconName: 'copy',
          text: t('notice.copy.title'),
          description: t('notice.copy.description'),
          action: () => navigator.clipboard.writeText(notice.text),
        },
        // Only if some group of the teacher does not see it yet
        ...(missingGroups(notice.groupIds, teacher.groupIds ?? []).length > 0
          ? [
              {
                iconName: /** @type {const} */ ('share'),
                text: t('notice.share.title'),
                description: t('notice.share.description'),
                action: () => chooseGroups(notice),
              },
            ]
          : []),
        {
          iconName: 'edit',
          text: t('notice.edit.title'),
          description: t('notice.edit.description'),
          action: () => {
            editing = notice;
            editor.open(notice);
          },
        },
        {
          iconName: 'trash',
          text: t('notice.delete.title'),
          description: t('notice.delete.description'),
          variant: 'danger',
          action: () => confirmDelete(notice),
        },
      ],
    };
    sheet.open(actionSheetOption);
  });

  /**
   * Shows the teacher's groups that do not see the notice yet, to turn on
   * the ones to share it with.
   * @param {import('../../../js/notice.js').Notice} notice
   */
  function chooseGroups(notice) {
    sheet.openChoices({
      title: t('notice.share.choose-title'),
      // The bubble as in the chat; notice-day styles need this wrapper
      preview: html`<div class="notice-day notice-day--compact">
        <ol class="notice-day__list">
          ${drawNotice(notice)}
        </ol>
      </div>`,
      choices: missingGroups(notice.groupIds, teacher.groupIds ?? []).map(
        (id) => ({ value: id, text: idToText(id) }),
      ),
      confirmText: shareButtonText,
      onConfirm: (groupIds) => share(notice, groupIds),
    });
  }

  /**
   * Publishes a copy of the notice for the chosen groups, with today's
   * date: for those families it is new today (ADR 0017). Creating it sends
   * the push, like any new notice. The copy only shows here in "Todos";
   * a group screen only lists its own group.
   * @param {import('../../../js/notice.js').Notice} notice - The notice to copy.
   * @param {string[]} groupIds - The groups the copy is for.
   */
  async function share(notice, groupIds) {
    let id;
    try {
      id = await publishNotice(groupIds, { text: notice.text }, false);
    } catch (error) {
      assertType(error, NoticeError);
      showError(t('notice.share.error-title'), error.type);
      return;
    }
    if (!isForAll(groupId)) return;
    const now = new Date();
    notices.push({
      id,
      text: notice.text,
      createdAt: now,
      updatedAt: now,
      groupIds,
      deleted: false,
    });
    noticeList.innerHTML = drawNoticeDays(notices);
    noticeList.scrollTop = noticeList.scrollHeight;
  }

  /**
   * Asks before deleting, because a deleted notice cannot be recovered.
   * @param {import('../../../js/notice.js').Notice} notice
   */
  function confirmDelete(notice) {
    sheet.open({
      iconName: 'trash',
      title: t('notice.delete.confirm-title'),
      subtitle: splitNotice(notice.text).title,
      items: [
        {
          iconName: 'x',
          text: t('notice.delete.cancel'),
          description: t('notice.delete.cancel-description'),
          action: () => {}, // the sheet already closed itself
        },
        {
          iconName: 'trash',
          text: t('notice.delete.confirm'),
          description: t('notice.delete.confirm-description'),
          variant: 'danger',
          action: () => removeFromScreen(notice),
        },
      ],
    });
  }

  /**
   * Deletes the notice in Firestore and, if it worked, redraws the list.
   * @param {import('../../../js/notice.js').Notice} notice
   */
  async function removeFromScreen(notice) {
    try {
      await deleteNotice(notice.id);
    } catch (error) {
      assertType(error, NoticeError);
      showError(t('notice.delete.error-title'), error.type);
      return;
    }
    const index = notices.indexOf(notice);
    notices.splice(index, 1);
    noticeList.innerHTML = drawNoticeDays(notices);
  }

  /**
   * Saves the new text in Firestore and, if it worked, updates the notice
   * already in memory, redraws the list (no new read from Firestore) and
   * closes the editor. If it failed, the editor stays open with the text.
   * @param {import('../../../js/notice.js').Notice} notice - The notice being edited.
   * @param {string} text - Its new text.
   * @param {BalamMessageComposer} editComposer - The editor's box, which shows "sending" or "offline".
   */
  async function saveEdit(notice, text, editComposer) {
    try {
      await editNotice(notice.id, { text });
    } catch (error) {
      assertType(error, NoticeError);
      editComposer.setAttribute('status', 'offline');
      return;
    }
    notice.text = text;
    notice.updatedAt = new Date();
    editing = null;
    noticeList.innerHTML = drawNoticeDays(notices);
    editComposer.removeAttribute('status');
    editComposer.clear();
    editor.close();
  }

  /**
   * Tells why the notice was not deleted or shared.
   * @param {string} title - What failed, already translated.
   * @param {import('../../../js/notices.js').NoticeErrorType} type
   */
  function showError(title, type) {
    sheet.open({
      iconName: 'alert-triangle',
      title,
      subtitle:
        type === 'offline'
          ? t('notice.delete.error-offline')
          : t('notice.delete.error-unknown'),
      items: [],
      closeText: t('notice.delete.error-ok'),
    });
  }
}
