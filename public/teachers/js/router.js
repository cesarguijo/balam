/**
 * @file Teachers' routes: the screen table and the default route rule that
 * the teachers' app passes to the shared router (`startRouter`).
 */

import { showAttendance } from '../screens/attendance/attendance.js';
import { showFinals } from '../screens/finals/finals.js';
import {
  refreshProgress,
  showProgress,
} from '../screens/progress/progress.js';
import { t } from '../../js/i18n/es.js';
import { showLogin } from '../screens/login/login.js';
import { showGroups } from '../screens/groups/groups.js';
import { showTeacher } from '../screens/teachers/teachers.js';
import { showGroupMessage } from '../screens/group-messages/group-messages.js';
import { showReview } from '../screens/review/review.js';
import { showQuiz } from '../screens/quiz/quiz.js';

/** @typedef {import('../../js/router.js').Screen} Screen */

/**
 * Menu options of the progress section.
 * @type {import('../../components/menu/menu.js').BalamMenuItem[]}
 */
const progressMenu = [
  {
    icon: 'refresh',
    text: t('teachers.progress.refresh'),
    action: () => {
      refreshProgress().catch((error) => console.warn('Refresh failed', error));
    },
  },
  {
    icon: 'clipboard-check',
    text: t('teachers.quiz.title'),
    // Opens the quiz of the group in view in the list
    action: () => {
      const list = document.querySelector('[data-group-id]');
      const groupId = list instanceof HTMLElement ? list.dataset.groupId : '';
      location.hash = `#/progress/quiz?group=${groupId ?? ''}`;
    },
  },
];

/**
 * The teachers' route table: maps each route to the function that shows its
 * screen.
 * @type {Record<string, Screen>}
 */
export const routes = {
  '#/login': showLogin,
  '#/progress': (app, params) =>
    showTeacher(app, {
      primary: (box) => showProgress(box, params),
      section: '#/progress',
      menu: progressMenu,
    }),
  '#/progress/student': (app, params) =>
    showTeacher(app, {
      primary: (box) => showProgress(box, params),
      secondary: (box) => showReview(box, params),
      section: '#/progress',
      menu: progressMenu,
    }),
  '#/progress/quiz': (app, params) =>
    showTeacher(app, {
      primary: (box) => showProgress(box, params),
      secondary: (box) => showQuiz(box, params),
      section: '#/progress',
      menu: progressMenu,
    }),
  '#/groups': (app) => showTeacher(app, { primary: showGroups }),
  '#/finals': (app, params) =>
    showTeacher(app, { primary: (box) => showFinals(box, params) }),
  '#/attendance': (app, params) =>
    showTeacher(app, { primary: (box) => showAttendance(box, params) }),
  '#/group-messages': (app, params) =>
    showTeacher(app, {
      primary: showGroups,
      secondary: (box) => showGroupMessage(box, params),
      section: '#/groups',
    }),
};

/**
 * Picks the teachers' default route: always the login, because teachers have
 * no welcome screen (ADR 0012).
 * @returns {Promise<string>} The route to show.
 */
export async function pickTeacherDefault() {
  return '#/login';
}
