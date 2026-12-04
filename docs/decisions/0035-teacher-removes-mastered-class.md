# 0035. The teacher can remove a class marked as mastered by mistake

- **Date:** 2026-12-04
- **Status:** accepted

## Context

The teacher adds classes to `masteredClasses` when grading the weekly quiz
(ADR 0020, ADR 0033). The partial grade counts that list (ADR 0032), so the
rules only let it grow: a class is never taken away.

A teacher can make a mistake: tap the wrong row, or grade the wrong student.
That class then raises the grade, and it never comes back in a quiz. Today
only a script with the Admin SDK can fix it, and the teacher is the person
who notices the mistake.

Enrollment, moving a student to the next year and moving a student to
another group belong to a future admin app, not to the teacher's app. Fixing
a quiz mark does belong to the teacher.

## Decision

A teacher of the student's group can **remove one class at a time** from
`masteredClasses`. The rules check that:

1. Only `masteredClasses` and `updatedAt` change.
2. The new list is the old list minus exactly one class.
3. The list never gets shorter than `yearStartMastered`, so the classes
   finished this year never go below zero.

The app asks for confirmation before saving. Nothing else is stored: the
removed class is not mastered any more, so it comes back by itself in the
next quiz (ADR 0033).

## Alternatives considered

- **Keep using a script:** the teacher must wait for someone with the Admin
  SDK, and the wrong grade stays in the meantime.
- **Let the teacher save any list:** one bad write could erase a whole year
  of progress.
- **Only undo the last quiz:** mistakes are often noticed later, and it needs
  one more field to remember that quiz.
- **Keep a history of removed classes:** nobody needs it yet (YAGNI).

## Consequences

- No extra reads: the app already has the progress document.
- Removing needs the internet: a rare fix is not worth an outbox. The quizzes
  waiting in the outbox are sent first, so a class still waiting is not
  added back after removing it.
- The button is at the bottom of the student's review, under "Clases
  dominadas", far from the review taps so it is not tapped by mistake. Only the
  classes of the student's grade are listed.
- A grade can go down after the fix. If that partial is already written on
  the paper report card, the teacher decides whether to correct it by hand.
- The rule cannot tell a class mastered this year from one counted in
  `yearStartMastered`. Removing an older class lowers this year's grade by
  one class; the minimum length keeps it from going below zero. It is rare,
  so we accept it.
- A family still cannot change `masteredClasses`.
- Revisit if teachers remove classes often: that would mean the grading
  screen makes mistakes too easy.
