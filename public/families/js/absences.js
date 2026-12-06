/**
 * @file Absences of a child for the attendance tab (ADR 0031). It is pure
 * (no Firebase, no browser), so it can be tested in Node.
 */

/**
 * Turns the saved absences into dates, newest first. A date `YYYY-MM-DD`
 * sorts as text in the same order as in time, so a text sort is enough.
 * Each date is built with the day's numbers: `new Date('2026-12-04')` would
 * be midnight in London, which is still December 3 in Honduras.
 * @param {string[]} absences - Days the child missed, e.g. `['2026-12-02']`.
 * @returns {Date[]} The same days as local dates, newest first.
 */
export function absenceDays(absences) {
  return [...absences]
    .sort()
    .reverse()
    .map((day) => {
      const [year, month, date] = day.split('-').map(Number);
      return new Date(year, month - 1, date);
    });
}
