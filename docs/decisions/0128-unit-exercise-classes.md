# 0128. The exercise classes at the end of a unit

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Each unit of the Teacher Guide ends with "Ejercicios de la unidad": classes
that review the whole unit. The catalog already counted them
(`exerciseClasses`) and left their ids free (unit 1: `g7-c028` and
`g7-c029`), but no lesson file had them, so the path jumped from lesson 3 of
unit 1 to unit 2.

## Decision

- A file `unit-N-exercises.js` per unit, with the ids the catalog left free.
- In `LESSONS_7` it is lesson `0` of its unit: it belongs to the unit but to
  no lesson.
- The book numbers these exercises 1, 2, 3…, so `bookNumber(0, 5)` gives `'5'`,
  not `'0.5'`.
- On the path and in the guide the title is "Repaso: <unit title>" (e.g.
  "Repaso: Números positivos y negativos") and the small line says only
  "Unidad 1" (`lessonTitle`, `placeText`).
- These classes have no notebook work: each one is a review exam on the phone
  (ADR 0129).

## Alternatives considered

- **A fourth lesson of unit 1:** the book has no such lesson, and the numbers
  of the exercises would be wrong (4.1 instead of 1).
- **A new field such as `isUnitReview`:** one more idea to learn; the lesson
  number already says it.

## Consequences

- `lessonOfClass` also gives `0` for an unknown class; then the exercise shows
  only its number. That case should not happen.
- Exercise 5 has no answer key: the drawing of the guide uses other numbers
  (−11/4 and 17/5) than the book (−2/3 and 11/5).
- The other units get their exercise classes the same way when we reach them.
