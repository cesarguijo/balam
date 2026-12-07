/**
 * @file Pure logic of the monthly attendance report (ADR 0042): suggests the
 * school days of a month, checks the number the admin types, and adds up the
 * absences and the enrollment (ADR 0048) of the homeroom group, split by girls
 * and boys. It does not know Firebase or the screen. All days are 'YYYY-MM-DD'
 * texts, so `<` and `>` compare them in calendar order.
 */

import { SCHOOL_YEAR, toDay } from '../../js/school-calendar.js';

/** @typedef {import('../../js/school-calendar.js').SchoolYear} SchoolYear */

/**
 * A student of the group, with what the report needs.
 * @typedef {object} ReportStudent
 * @property {string} id - Shared by `students/{id}` and `progress/{id}`.
 * @property {'F' | 'M'} sex
 * @property {string[]} absences - Days missed, as 'YYYY-MM-DD' (ADR 0031).
 * @property {string | null} [enrolledOn] - First day in the group; without it, the start of the school year.
 * @property {string | null} [withdrawnOn] - Last day attended; without it, the student is still here.
 */

/**
 * The numbers for one sex.
 * @typedef {object} SexReport
 * @property {number} initial - Students in the group when the month started.
 * @property {number} entered - Students who entered during the month.
 * @property {number} withdrew - Students who withdrew during the month.
 * @property {number} final - Students in the group when the month ended.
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
 * Says whether the student was in the group on a day.
 * @param {ReportStudent} student
 * @param {string} day
 * @returns {boolean}
 */
function wasInGroup({ enrolledOn, withdrawnOn }, day) {
  return (
    (!enrolledOn || day >= enrolledOn) && (!withdrawnOn || day <= withdrawnOn)
  );
}

/**
 * How many of the month's school days the student was expected. The principal
 * gives a number, not dates, so a student who was here for half of the
 * calendar's school days is expected for half of that number.
 * @param {ReportStudent} student
 * @param {string[]} calendarDays - The month's school days in the calendar.
 * @param {number} schoolDays - The principal's number.
 * @returns {number}
 */
function expectedDays(student, calendarDays, schoolDays) {
  // A month that is not in the calendar: there is nothing to compare with
  if (calendarDays.length === 0) return schoolDays;
  const here = calendarDays.filter((day) => wasInGroup(student, day)).length;
  return Math.round((schoolDays * here) / calendarDays.length);
}

/**
 * Adds up the numbers of the students of one sex.
 * @param {ReportStudent[]} students - Already of the same sex.
 * @param {string} month - e.g. `'2027-03'`.
 * @param {number} schoolDays - Days with classes in the month.
 * @param {string[]} calendarDays - The month's school days in the calendar.
 * @param {string} startDate - First day of the school year.
 * @returns {SexReport}
 */
function reportFor(students, month, schoolDays, calendarDays, startDate) {
  let initial = 0;
  let entered = 0;
  let withdrew = 0;
  let absences = 0;
  let possible = 0;
  for (const student of students) {
    const { enrolledOn, withdrawnOn } = student;
    // Enrolling before classes start is not entering late
    const entryMonth =
      enrolledOn && enrolledOn > startDate ? enrolledOn.slice(0, 7) : '';
    const exitMonth = withdrawnOn ? withdrawnOn.slice(0, 7) : '9999-99';
    if (entryMonth > month || exitMonth < month) continue;

    if (entryMonth === month) entered += 1;
    else initial += 1;
    if (exitMonth === month) withdrew += 1;

    absences += student.absences.filter(
      (day) => day.startsWith(`${month}-`) && wasInGroup(student, day),
    ).length;
    possible += expectedDays(student, calendarDays, schoolDays);
  }
  const attended = Math.max(possible - absences, 0);
  return {
    initial,
    entered,
    withdrew,
    final: initial + entered - withdrew,
    absences,
    percent: possible === 0 ? 0 : Math.round((attended / possible) * 100),
  };
}

/**
 * Builds the month's report for the group.
 * @param {ReportStudent[]} students - Also the withdrawn ones: the dates say in which months they count.
 * @param {number} year - e.g. 2027.
 * @param {number} month - 1 to 12.
 * @param {number} schoolDays - Days with classes, as the principal says (ADR 0042).
 * @param {SchoolYear} [schoolYear] - The school year; the real one by default.
 * @returns {MonthReport}
 */
export function monthReport(
  students,
  year,
  month,
  schoolDays,
  schoolYear = SCHOOL_YEAR,
) {
  const monthText = `${year}-${String(month).padStart(2, '0')}`;
  const calendarDays = schoolDaysOfMonth(year, month, schoolYear);
  const ofSex = (/** @type {'F' | 'M'} */ sex) =>
    reportFor(
      students.filter((student) => student.sex === sex),
      monthText,
      schoolDays,
      calendarDays,
      schoolYear.startDate,
    );
  return { schoolDays, girls: ofSex('F'), boys: ofSex('M') };
}
