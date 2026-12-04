import { toDay } from '../../js/school-calendar.js';

/**
 * The partial a day belongs to, from the exam weeks of the school year
 * (ADR 0032). Each exam week closes its partial, so during an exam week the
 * teacher still reads that partial's grade. After the last exam week comes
 * the 4th partial, which ends with the school year.
 * @param {Date} day - E.g. today.
 * @param {{ monday: string, kind: string }[]} offWeeks - The weeks without
 *   classes from `school-year.js`; only the ones with kind `'exam'` count.
 * @returns {number} 1 to 4.
 */
export function currentPartial(day, offWeeks) {
  const closed = offWeeks.filter((week) => {
    if (week.kind !== 'exam') return false;
    const nextMonday = toDay(week.monday);
    nextMonday.setDate(nextMonday.getDate() + 7);
    return day >= nextMonday;
  });
  return Math.min(closed.length + 1, 4);
}
