/**
 * @file Admin converter: turns unknown data into a clean Admin. Like
 * `to-teacher.js`, it is pure (no Firebase, no browser) so it can be tested
 * in Node.
 *
 * `admins/{uid}` has no fields yet (ADR 0038): the only data is the
 * username, which the adapter takes from the Auth email.
 */

import { assertObject, assertText } from '../../js/utils.js';

/**
 * An admin account, as Balam Admin uses it after logging in.
 * @typedef {object} Admin
 * @property {string} username - Name the admin logs in with, taken from the Auth email, e.g. `'profe.cesar'`.
 */

/**
 * Turns data of unknown origin into an Admin, or fails if it does not have
 * its shape. Fields added on the server later are not kept.
 * @param {unknown} data - E.g. `snapshot.data()` of `admins/{uid}` plus `username`.
 * @returns {Admin} The admin, with only the username.
 * @throws {TypeError} If the data is not an object or has no text username.
 */
export function toAdmin(data) {
  assertObject(data, 'The admin is not an object');
  assertText(data.username, 'The admin has no text username');
  return { username: data.username };
}
