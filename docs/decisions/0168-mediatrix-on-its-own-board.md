# 0168. The perpendicular bisector: its own board, on the same compass

- **Date:** 2026-12-17
- **Status:** accepted

## Context

Class 79 (exercise 3.3) asks for the perpendicular bisector of a side of a
triangle. The compass of [ADR 0167](0167-compass-of-taps.md) assumes an angle:
a vertex, two sides and three arcs. This construction has two ends, two arcs
and a line through their crossings.

## Decision

- `<balam-mediatrix-board>` extends `BalamBoard`: it reuses the compass, the
  buttons and the animations, and only changes the construction.
- The pupil **taps the side first**. Without it the board does not know which
  way the first arc goes, and choosing the side is part of the task.
- One arc from each end, wide enough to pass over both crossings. Then two
  taps, one on each crossing.
- Level 2 **locks the opening** for the second arc and says why. Level 3
  leaves it free.
- Only the end is checked (`checkMediatrix`): `wrong-side` or
  `wrong-opening`.

## Alternatives considered

- **More `if` in `board.js`:** the file is already very long and both
  constructions would be mixed.
- **Draw whole circles:** no side to tap, but they do not fit at 320 px and
  hide the triangle.

## Consequences

Exercises 3.2 and 3.4 can reuse this board. The compass hooks of `BalamBoard`
(`canDraw`, `nextArc`, `needleOn`, `compassSpots`, `restingMode`) are now what a new
construction overrides.
