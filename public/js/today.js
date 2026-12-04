/**
 * @file Today's date, with a way to pretend another day while developing:
 * open the app with `?today=2027-02-22` before the `#`, e.g.
 * `http://127.0.0.1:5500/public/families/?today=2027-02-22#/progress`.
 * It only works on this computer (localhost), like the emulators, so a
 * family can never see the path on a wrong day.
 */

import { toDay } from './school-calendar.js';

/** Computers where `?today=` is obeyed: the same ones that use the emulators. */
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

/**
 * Chooses the date the app uses as today. Pure, so it can be tested.
 * @param {object} place - Where the app is running.
 * @param {string} place.search - The query of the address, e.g. '?today=2027-02-22'.
 * @param {string} place.hostname - E.g. '127.0.0.1' or 'balam-math.web.app'.
 * @param {Date} place.now - The real date.
 * @returns {Date} The pretended day on localhost with a valid `?today=`; otherwise `now`.
 */
export function chooseToday({ search, hostname, now }) {
  const pretended = new URLSearchParams(search).get('today');
  if (!LOCAL_HOSTS.includes(hostname) || pretended === null) return now;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pretended)) return now;
  return toDay(pretended);
}

/**
 * The date the screens use as today.
 * @returns {Date} The real date, or the one in `?today=` on localhost.
 */
export function today() {
  return chooseToday({
    search: location.search,
    hostname: location.hostname,
    now: new Date(),
  });
}
