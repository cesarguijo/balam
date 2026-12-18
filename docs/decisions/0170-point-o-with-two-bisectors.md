# 0170. The point at the same distance from three points: two bisectors on one board

- **Date:** 2026-12-18
- **Status:** accepted

## Context

Class 79 (exercise 3.4) asks for the point O at the same distance from A, B
and C, drawing the bisectors of AB and BC. That is two constructions whose
lines must end up together, on a 320 px screen.

## Decision

- A third figure of `<balam-mediatrix-board>`: three loose points, placed on a
  circle around the middle of the board, so O is always inside.
- One screen. **The arcs of a bisector are erased** once its line is drawn.
- **Short arcs**, only where they cross: one «Trazar arco» draws both.
- The pupil taps two points to trace each segment. **Any two segments** are
  accepted: AC gives the same O. The help suggests AB and BC, like the book.
- At the end, dashed OA, OB and OC with the same tick.
- The homework is not `inClass`: each pupil draws their own three points.

## Alternatives considered

- **One screen per bisector:** O only appears with both lines together.
- **Long arcs, as in 3.3:** eight long arcs do not leave room.

## Consequences

`mediatrix-board.js` now has three figures; a fourth one would be the moment
to split it.
