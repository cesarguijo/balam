# 0113. Practice for an expression with two letters

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 1.22 of unit 2 asks for expressions in a and b with a = −2 and b = 6
(Teacher's Guide, class 11). The one new idea is that each letter gets its own
number.

## Decision

Reuse the `substitute` template (ADR 0108) with numbers the app gives (`letters` in `randomNumbers`) in x and y (see
[the screen plan](../design/exercise-1-22.md)). Where the numbers go in, the
`slot-expression` drawing marks the whole expression, because two letters
change. Where the value is asked for (screens 2 and 4), the drawing is the V of
the operations (ADR 0096), which the pupils already know.

`keepTogether` now also keeps sums such as "3 + (−5)" and "x − 2y" on one line.

## Alternatives considered

- **A drawing with one marked spot per letter:** clearer, but it is new code
  and style for a single exercise.

## Consequences

No new template or drawing.
