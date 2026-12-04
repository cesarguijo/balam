/**
 * @file Teachers' routes: the screen table and the default route rule that
 * the teachers' app passes to the shared router (`startRouter`).
 */

import { showAttendance } from '../screens/attendance/attendance.js';
import { showFinals } from '../screens/finals/finals.js';
import { showProgress } from '../screens/progress/progress.js';
import { showLogin } from '../screens/login/login.js';
import { showGroups } from '../screens/groups/groups.js';
import { showTeacher } from '../screens/teachers/teachers.js';
import { showGroupMessage } from '../screens/group-messages/group-messages.js';

/** @typedef {import('../../js/router.js').Screen} Screen */

/**
 * The teachers' route table: maps each route to the function that shows its
 * screen.
 * @type {Record<string, Screen>}
 */
export const routes = {
  '#/login': showLogin,
  '#/progress': (app) => showTeacher(app, { primary: showProgress }),
  '#/groups': (app) => showTeacher(app, { primary: showGroups }),
  '#/finals': (app) => showTeacher(app, { primary: showFinals }),
  '#/attendance': (app) => showTeacher(app, { primary: showAttendance }),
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
