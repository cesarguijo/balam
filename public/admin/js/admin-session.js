/**
 * @file Admins' session: the shared `createSession` set up for admin
 * accounts. It is the only thing Balam Admin's screens import for the
 * session (ADR 0008, ADR 0038).
 */

import { createSession } from '../../js/create-session.js';
import { clearStudents } from './students-list.js';
import { toAdmin } from './to-admin.js';

/** @typedef {import('./to-admin.js').Admin} Admin */

/**
 * Session functions for admin accounts: log in, log out, read the stored
 * admin and refresh it from the server.
 * @type {import('../../js/create-session.js').Session<Admin>}
 */
export const adminSession = createSession({
  key: 'admin',
  collection: 'admins',
  convert: toAdmin,
  onLogOut: clearStudents,
});
