# 0175. Like terms: tap to group, then type the result

- **Date:** 2026-12-18
- **Status:** proposed

## Context

Choosing among three results can be guessed, and the pupil never does the
steps of the Teacher's Guide: group the like terms, then add them.

## Decision

Exercise 1.4 ends with two problems in `<guided-steps>` (ADR 0151):

1. **Group:** tap each term into `(□ + □) + (□ + □)`. Tap, not drag
   (ADR 0064).
2. **Write:** type the result with keys that hold only digits, `x`, `y`, `+`
   and `−`, so the phone keyboard never opens.

The last problem has only step 2, so the help fades. The order of the terms
does not matter. The checks are pure (`progress/js/like-terms-steps.js`).

## Alternatives

- **Options to choose from:** recognises, does not produce.
- **The phone keyboard:** switching between digits, letters and the minus sign
  is slow.

## Consequences

Only exercise 1.4 for now. After the teacher tries it with a pupil, decide
whether 1.5 to 1.7 use it too.
