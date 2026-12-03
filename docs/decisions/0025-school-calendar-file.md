# 0025. School calendar in a fixed file

- **Date:** 2026-12-03
- **Status:** accepted

## Context

`expectedLesson` needs the school calendar (first Monday of classes and the
weeks without classes) to know which classes are due (ADR 0024). The
calendar is the same for every family, is known at the start of the school
year and rarely changes.

## Decision

The dates live in `public/js/school-year.js`, written like JSON (dates as
`'YYYY-MM-DD'` text). Each week off has a `kind` (`holiday` or `exam`) and a
`name`, e.g. `'Examen primer parcial'`. `public/js/school-calendar.js` turns
them into real dates for `expectedLesson` and checks them
(`schoolYearProblems`).

They are edited at `/review/calendar.html` (`npm run review`), which draws
the year month by month. Saving sends the dates to the review server, which
checks them again and rewrites `school-year.js`. The file can also be edited
by hand; `npm test` checks it.

It is a `.js` file, not `.json`: importing JSON needs
`with { type: 'json' }`, which older Android phones do not support.

## Alternatives considered

- **A `.json` file:** easier to recognize, but older Android phones cannot
  import it.
- **A Firestore document:** the teacher could change it from the app, but
  every family would spend one read per visit on the same data, and it needs
  an adapter, rules and a screen.

## Consequences

- It costs no reads and adds no code beyond the file.
- An unexpected suspension needs editing the file and `firebase deploy`.
  Revisit if this happens often or the teacher needs to change it from the
  phone.
- The file is for one school year: update it every year.
