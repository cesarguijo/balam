import { toDay } from '../../js/school-calendar.js';
import { currentPartial } from './current-partial.js';

/**
 * How much of the year had passed when a student entered, counted in partials
 * with fractions: 0 on the first day, 2.5 in the middle of the third
 * (ADR 0048). Only class days count: Monday to Friday, outside the weeks off.
 * @param {string | null | undefined} enrolledOn - `YYYY-MM-DD`; without it the
 *   student was there from the start.
 * @param {{ startDate: string, lastDay: string, offWeeks: { monday: string, kind: string }[] }} year
 *   The dates of `school-year.js`.
 * @returns {number} 0 to 4.
 */
export function entryPoint(enrolledOn, { startDate, lastDay, offWeeks }) {
  if (!enrolledOn) return 0;
  const entry = toDay(enrolledOn);

  const weeksOff = new Set(
    offWeeks.map((week) => toDay(week.monday).getTime()),
  );
  const classDays = [];
  const end = toDay(lastDay);
  for (
    const day = toDay(startDate);
    day <= end;
    day.setDate(day.getDate() + 1)
  ) {
    const weekday = day.getDay();
    if (weekday === 0 || weekday === 6) continue;
    const monday = new Date(day);
    monday.setDate(day.getDate() - weekday + 1);
    if (!weeksOff.has(monday.getTime())) classDays.push(new Date(day));
  }

  const firstDay = classDays.find((day) => day >= entry);
  if (!firstDay) return 4;

  const partial = currentPartial(firstDay, offWeeks);
  const inPartial = classDays.filter(
    (day) => currentPartial(day, offWeeks) === partial,
  );
  // Entering in an exam week: its class days are all before
  const nextPartialDay = currentPartial(entry, offWeeks);
  if (nextPartialDay < partial) return partial - 1;
  const before = inPartial.filter((day) => day < entry).length;
  return partial - 1 + before / inPartial.length;
}
