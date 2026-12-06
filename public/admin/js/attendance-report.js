/**
 * @file Pure logic of the monthly attendance report (ADR 0042): suggests the
 * school days of a month, checks the number the admin types, and adds up the
 * absences of the homeroom group, split by girls and boys. It does not know Firebase or the screen.
 */

import { SCHOOL_YEAR, toDay } from '../../js/school-calendar.js';

/** @typedef {import('../../js/school-calendar.js').SchoolYear} SchoolYear */

/**
 * A student of the group, with what the report needs.
 * @typedef {object} ReportStudent
 * @property {string} id - Shared by `students/{id}` and `progress/{id}`.
 * @property {'F' | 'M'} sex
 * @property {string[]} absences - Days missed, as 'YYYY-MM-DD' (ADR 0031).
 */

/**
 * The numbers for one sex.
 * @typedef {object} SexReport
 * @property {number} students - How many students there are.
 * @property {number} absences - Absences in the month, added up.
 * @property {number} percent - Attendance, 0 to 100, rounded; 0 if there were no classes.
 */

/**
 * @typedef {object} MonthReport
 * @property {number} schoolDays - Days with classes in the month.
 * @property {SexReport} girls
 * @property {SexReport} boys
 */

/**
 * Turns a date into 'YYYY-MM-DD' using its local day.
 * @param {Date} date
 * @returns {string}
 */
function toText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Suggests the days with classes in a month (the principal's number is the real one): Monday to Friday, inside the
 * school year, and not in a holiday or exam week.
 * @param {number} year - e.g. 2027.
 * @param {number} month - 1 to 12.
 * @param {SchoolYear} [schoolYear] - The school year; the real one by default.
 * @returns {string[]} Days as 'YYYY-MM-DD', oldest first.
 */
export function schoolDaysOfMonth(year, month, schoolYear = SCHOOL_YEAR) {
  const first = toText(toDay(schoolYear.startDate));
  const last = schoolYear.lastDay;
  const offMondays = schoolYear.offWeeks.map((week) => week.monday);
  const days = [];
  const date = new Date(year, month - 1, 1);
  while (date.getMonth() === month - 1) {
    const text = toText(date);
    const weekday = date.getDay(); // 0 = Sunday, 6 = Saturday
    // Monday of this week: go back (weekday - 1) days; Sunday goes back 6
    const monday = new Date(date);
    monday.setDate(date.getDate() - ((weekday + 6) % 7));
    const isSchoolDay =
      weekday !== 0 &&
      weekday !== 6 &&
      text >= first &&
      text <= last &&
      !offMondays.includes(toText(monday));
    if (isSchoolDay) days.push(text);
    date.setDate(date.getDate() + 1);
  }
  return days;
}

/**
 * Checks the number of school days the admin typed.
 * @param {string} text - What was typed, e.g. `'18'`.
 * @returns {number | null} The whole number from 1 to 31, or `null` if it is not valid.
 */
export function parseSchoolDays(text) {
  if (!/^\d{1,2}$/.test(text.trim())) return null;
  const days = Number(text);
  return days >= 1 && days <= 31 ? days : null;
}

/**
 * Adds up the numbers of the students of one sex.
 * @param {ReportStudent[]} students - Already of the same sex.
 * @param {string} monthPrefix - e.g. `'2027-03-'`; only absences of that month count.
 * @param {number} schoolDays - Days with classes in the month.
 * @returns {SexReport}
 */
function reportFor(students, monthPrefix, schoolDays) {
  let absences = 0;
  for (const student of students) {
    absences += student.absences.filter((day) =>
      day.startsWith(monthPrefix),
    ).length;
  }
  const possible = students.length * schoolDays;
  const percent =
    possible === 0 ? 0 : Math.round(((possible - absences) / possible) * 100);
  return { students: students.length, absences, percent };
}

/**
 * Builds the month's report for the group.
 * @param {ReportStudent[]} students - The students still in the group.
 * @param {number} year - e.g. 2027.
 * @param {number} month - 1 to 12.
 * @param {number} schoolDays - Days with classes, as the principal says (ADR 0042).
 * @returns {MonthReport}
 */
export function monthReport(students, year, month, schoolDays) {
  const monthPrefix = `${year}-${String(month).padStart(2, '0')}-`;
  const ofSex = (/** @type {'F' | 'M'} */ sex) =>
    students.filter((student) => student.sex === sex);
  return {
    schoolDays,
    girls: reportFor(ofSex('F'), monthPrefix, schoolDays),
    boys: reportFor(ofSex('M'), monthPrefix, schoolDays),
  };
}
