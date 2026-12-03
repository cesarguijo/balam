/**
 * @file School calendar (ADR 0025): turns the dates of `school-year.js`
 * into what `expectedLesson` needs, and checks them. It is a fixed file, not
 * a Firestore document: it is the same for every family and rarely
 * changes, so it costs no reads. It is pure, so it runs in Node too.
 */

import { SCHOOL_YEAR } from './school-year.js';

export { SCHOOL_YEAR };

/**
 * A week without classes.
 * @typedef {object} OffWeek
 * @property {string} monday - Monday of the week, as 'YYYY-MM-DD', e.g. '2027-03-22'.
 * @property {'holiday' | 'exam'} kind - Why there are no classes.
 * @property {string} name - E.g. 'Semana Santa' or 'Examen primer parcial'.
 */

/**
 * The school year as it is saved: dates as 'YYYY-MM-DD' text.
 * @typedef {object} SchoolYear
 * @property {string} startDate - Monday of the first week of classes.
 * @property {string} lastDay - Last day of classes.
 * @property {OffWeek[]} offWeeks - Holidays and exam weeks.
 */

/**
 * Turns 'YYYY-MM-DD' into a local date. `new Date('2027-02-08')` would read
 * it as midnight in London, which here is still the day before.
 * @param {string} text - E.g. '2027-02-08'.
 * @returns {Date} That day at 00:00, local time.
 */
export function toDay(text) {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Turns the saved school year into real dates, as `expectedLesson` needs.
 * @param {SchoolYear} year - The saved dates.
 * @returns {{ startDate: Date, offWeeks: Date[] }} The calendar.
 */
export function toCalendar(year) {
  return {
    startDate: toDay(year.startDate),
    offWeeks: year.offWeeks.map((week) => toDay(week.monday)),
  };
}

/**
 * Lists what is wrong with a school year, so the review page can show it
 * before saving. An empty list means it is fine.
 * @param {SchoolYear} year - The dates to check.
 * @returns {string[]} One message per problem, e.g. ["2027-03-24 is not a Monday"].
 */
export function schoolYearProblems(year) {
  const problems = [];
  const isDate = (text) =>
    typeof text === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(text);

  if (!isDate(year.startDate)) problems.push('The start date is missing');
  else if (toDay(year.startDate).getDay() !== 1) {
    problems.push(`The start date ${year.startDate} is not a Monday`);
  }
  if (!isDate(year.lastDay)) problems.push('The last day is missing');
  else if (isDate(year.startDate) && year.lastDay <= year.startDate) {
    problems.push('The last day is before the start date');
  }

  const mondays = new Set();
  year.offWeeks.forEach((week, index) => {
    const which = `Week off ${index + 1}`;
    if (!isDate(week.monday)) problems.push(`${which} has no date`);
    else if (toDay(week.monday).getDay() !== 1) {
      problems.push(`${which}: ${week.monday} is not a Monday`);
    } else if (mondays.has(week.monday)) {
      problems.push(`${which}: ${week.monday} is repeated`);
    }
    mondays.add(week.monday);
    if (week.kind !== 'holiday' && week.kind !== 'exam') {
      problems.push(`${which} is neither a holiday nor an exam`);
    }
    if (typeof week.name !== 'string' || week.name.trim() === '') {
      problems.push(`${which} has no name`);
    }
  });
  return problems;
}

/** The calendar as `expectedLesson` needs it: real dates. */
export const SCHOOL_CALENDAR = toCalendar(SCHOOL_YEAR);

/**
 * Last day of classes. `expectedLesson` does not need it; the calendar test
 * and the review page use it to check that every class fits.
 */
export const LAST_DAY_OF_CLASSES = toDay(SCHOOL_YEAR.lastDay);
