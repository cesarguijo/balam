/**
 * @file Pure logic of withdrawing a student (ADR 0048): suggests the last
 * day attended and checks the date the admin confirms. It does not know
 * Firebase or the screen. All days are 'YYYY-MM-DD' texts, so `<` and `>`
 * compare them in calendar order.
 */

import { dayFromText, isRealDay } from '../../js/dates.js';
import { SCHOOL_YEAR } from '../../js/school-calendar.js';
import { schoolDaysOfMonth } from './attendance-report.js';

/** @typedef {import('../../js/school-calendar.js').SchoolYear} SchoolYear */

/**
 * One school day, as the screen lists it.
 * @typedef {object} AttendanceDay
 * @property {string} day
 * @property {boolean} absent
 */

/**
 * What can be wrong with the date. The screen turns it into a message with
 * `t('admin.withdraw.error.<type>')`.
 * @typedef {'empty' | 'date' | 'future' | 'before-enrolled'} WithdrawalError
 */

/** How many school days the screen lists. */
const DAYS_SHOWN = 10;

/**
 * Lists the school days a student was expected, newest first.
 * @param {string | null} enrolledOn - First day in the group; `null` counts from the start of the school year.
 * @param {string} until - Last day to list.
 * @param {SchoolYear} schoolYear
 * @returns {string[]}
 */
function expectedDays(enrolledOn, until, schoolYear) {
  const { startDate } = schoolYear;
  const from =
    enrolledOn !== null && enrolledOn > startDate ? enrolledOn : startDate;
  let [year, month] = from.split('-').map(Number);
  const days = [];
  while (`${year}-${String(month).padStart(2, '0')}` <= until.slice(0, 7)) {
    days.push(...schoolDaysOfMonth(year, month, schoolYear));
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  return days.filter((day) => day >= from && day <= until).reverse();
}

/**
 * Suggests the last day attended: the last school day without an absence.
 * Only absences are saved (ADR 0031), so a day when the teacher forgot
 * attendance looks attended. That is why it also gives the days before the
 * suggestion: an attended day surrounded by absences looks odd.
 * @param {object} student
 * @param {string | null} student.enrolledOn
 * @param {string[]} student.absences
 * @param {string} until - Today, or the saved date when correcting it.
 * @param {SchoolYear} [schoolYear] - The real one by default.
 * @returns {{ day: string | null, recentDays: AttendanceDay[] }} `day` is
 * `null` if the student never attended. `recentDays` starts at the
 * suggestion and goes back in time.
 */
export function suggestLastDay(
  { enrolledOn, absences },
  until,
  schoolYear = SCHOOL_YEAR,
) {
  const days = expectedDays(enrolledOn, until, schoolYear).map((day) => ({
    day,
    absent: absences.includes(day),
  }));
  const position = days.findIndex(({ absent }) => !absent);
  const start = Math.max(position, 0);
  return {
    day: position === -1 ? null : days[position].day,
    recentDays: days.slice(start, start + DAYS_SHOWN),
  };
}

/**
 * Checks the last day the admin typed.
 * @param {string} text - As typed, e.g. `04/12/2026`.
 * @param {string} today
 * @param {string | null} enrolledOn
 * @returns {{ valid: true, day: string } | { valid: false, error: WithdrawalError }}
 */
export function checkLastDay(text, today, enrolledOn) {
  const day = dayFromText(text.trim());
  if (day === '') return { valid: false, error: 'empty' };
  if (!isRealDay(day)) return { valid: false, error: 'date' };
  if (day > today) return { valid: false, error: 'future' };
  if (enrolledOn !== null && day < enrolledOn) {
    return { valid: false, error: 'before-enrolled' };
  }
  return { valid: true, day };
}

/**
 * Says whether the day changes the report of a month that already ended.
 * @param {string} day
 * @param {string} today
 * @returns {boolean}
 */
export function isEarlierMonth(day, today) {
  return day.slice(0, 7) < today.slice(0, 7);
}
