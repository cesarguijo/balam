/**
 * @file The school year's dates (ADR 0025). The calendar review page
 * (`npm run review` → /review/calendar.html) rewrites this file when you
 * save; it can also be edited by hand. Dates are 'YYYY-MM-DD' text, and
 * `startDate` and every `monday` must be a Monday.
 */

/** @type {import('./school-calendar.js').SchoolYear} */
export const SCHOOL_YEAR = {
  startDate: '2026-11-23',
  lastDay: '2027-10-30',
  offWeeks: [
    { monday: '2027-03-22', kind: 'holiday', name: 'Semana Santa' },
    { monday: '2027-04-05', kind: 'exam', name: 'Examen primer parcial' },
    { monday: '2027-06-14', kind: 'exam', name: 'Examen segundo parcial' },
    { monday: '2027-07-05', kind: 'holiday', name: 'Receso Intersemestral' },
    { monday: '2027-08-30', kind: 'exam', name: 'Examen tercer parcial' },
    { monday: '2027-09-13', kind: 'holiday', name: 'Marchas de Independencia' },
    { monday: '2027-10-04', kind: 'holiday', name: 'Feriado morazánico' },
  ],
};
