# 0162. Lines through pairs of four points

- **Date:** 2026-12-17
- **Status:** accepted

## Context

The unit 4 review exam (docs/unit-4-review-plan.md, gap 4) asks how many
lines go through pairs of four points with no three in a line. The guide
never teaches the count: it only applies «por dos puntos pasa una sola
recta» (example 2.11) to every pair. Exercise 6 of class 73 already asks how
many lines go through two points and whether three are collinear.

## Decision

- A new step `pairs` in the `collinear` template of exercise 6, after
  `three`. It must be right to go on.
- Question: «¿Cuántas rectas se pueden trazar por parejas de A, B, C y D?»
  Options 4 · 6 · 12. The traps: 4 = only the sides of the figure; 12 =
  counting AB and BA as two lines.
- Feedback: the list AB, AC, AD, BC, BD, CD. A mistake says that BA is the
  same line as AB.
- Numbers (`pairsNumbers`, `progress/js/collinear.js`): four points A to D,
  no three collinear, so every pair gives its own line. They change on
  every try.
- Drawing: the four points and no line (`boardFigure` with only `points`).
  The pupil counts the lines; drawing six would give the answer.
- Worked example (exercise 6): from A come AB, AC, AD; from B, BC, BD; from C,
  CD: 3 + 2 + 1 = 6.

## Alternatives considered

- **Draw the lines on the board:** the count would be reading, not thinking.
- **A new exercise:** it is not homework of the book, and a step inside
  exercise 6 reuses the template, the screen and the review.
- **The formula n(n − 1) / 2:** a grade 7 student has not seen it; 3 + 2 + 1
  is a count they can follow.

## Consequences

- `showBoardFigure` accepts a figure with no line, ray or segment.
- The step is not tested with other numbers of points (5 points = 10 lines):
  the exam asks for four.
