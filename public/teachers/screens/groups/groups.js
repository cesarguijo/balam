/**
 * @file Teacher's grades section: the classes the teacher teaches, to
 * review each student's homework. For now it is a test version, to check
 * that the login reaches it.
 */

import { avatar } from '../../../components/avatar/avatar.js';
import { list } from '../../../components/list/list.js';
import { t } from '../../../js/i18n/es.js';
import { html } from '../../js/html.js';
import { teacherSession } from '../../js/teacher-session.js';

/**
 * Draws the grades section inside the teacher layout.
 * @param {HTMLElement} container - The layout's `<main>`, where the section is drawn.
 */
export async function showGroups(container) {
  const teacher = await teacherSession.getSession();
  console.log(teacher);
  if (teacher === null) {
    teacherSession.logOut();
    return;
  }
  if (!teacher.groupIds) {
    container.innerHTML = /* HTML */ `<p>
      ${t('teachers.groups.no-groups-yet')}
    </p>`;
  } else {
    container.innerHTML = drawGroupList(teacher.groupIds);
  }
}

/**
 *
 * @param {string} id
 */
export function idToText(id) {
  const groups = id.split('-');

  /** @type {Record<string,string>} */
  const grades = {
    7: 'Séptimo',
    8: 'Octavo',
    9: 'Noveno',
  };
  if (id === 'all') return `${t('teachers.groups.all-groups')}`;

  return `${grades[groups[0]]} - ${groups[1]}`;
}

/**
 * Draws the list of the teacher's groups, with "all groups" first.
 * @param {string[]} groupIds - The teacher's groups.
 * @returns {string} The HTML of the list.
 */
export function drawGroupList(groupIds) {
  /** @type {import('../../../components/list/list.js').ListItemOptions[  ]} */
  const items = [
    {
      leading: groupAvatar('all', groupIds),
      content: /* HTML */ ` <div class="all-groups group__content">
        <span class="group__name">${t('teachers.groups.all-groups')}</span>
        <span class="group__last-message">Suspension de clases</span>
      </div>`,
      tag: 'a',
      link: '#/group-messages?group=all',
    },
  ];
  groupIds.forEach((id) => {
    const groupName = idToText(id);
    const content = /* HTML */ ` <div class="group__content">
      <span class="group__name">${groupName}</span>
      <span class="group__last-message">Aun no hay mensajes</span>
    </div>`;
    items.push({
      leading: groupAvatar(id, groupIds),
      content: content,
      tag: 'a',
      link: `#/group-messages?group=${id}`,
    });
  });
  return html`<div class="groups">${list(items)}</div>`;
}

/**
 * Draws a group's avatar, with the same color in every screen.
 * @param {string} groupId - The group, e.g. "7-1", or "all".
 * @param {string[]} groupIds - The teacher's groups, to know its color.
 * @returns {string} HTML of the avatar.
 */
export function groupAvatar(groupId, groupIds) {
  if (groupId === 'all') return avatar({ iconName: 'groups' });
  return avatar({ text: groupId, order: groupIds.indexOf(groupId) + 1 });
}
