/**
 * @file Which students the teacher saw today (ADR 0028): the list shows
 * "Visto hoy" on them. It lives only on the phone and starts empty each day.
 * Pure, tested in Node; `teacher-progress.js` keeps it in `localStorage`.
 */

/**
 * The students seen on one day.
 * @typedef {object} SeenToday
 * @property {string} day - The day, e.g. `'2026-12-04'`.
 * @property {string[]} ids - Ids of the students seen that day.
 */

/**
 * Gives a date as `YYYY-MM-DD` in local time, to compare days.
 * @param {Date} date
 * @returns {string} E.g. `'2026-12-04'`.
 */
export function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Gives the ids of the students seen on a day. A list from another day does
 * not count.
 * @param {SeenToday | null} seen - What the phone stored.
 * @param {Date} today
 * @returns {string[]}
 */
export function seenIds(seen, today) {
  if (!seen || seen.day !== dayKey(today)) return [];
  return seen.ids;
}

/**
 * Adds a student to the students seen today, starting a new list on a new day.
 * @param {SeenToday | null} seen - What the phone stored.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {Date} today
 * @returns {SeenToday} A new list.
 */
export function markSeen(seen, childId, today) {
  const ids = seenIds(seen, today);
  if (ids.includes(childId)) return { day: dayKey(today), ids };
  return { day: dayKey(today), ids: [...ids, childId] };
}
