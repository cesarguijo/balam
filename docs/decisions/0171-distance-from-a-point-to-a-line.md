# 0171. The distance from a point to a line: the point figure plus one tap

- **Date:** 2026-12-18
- **Status:** accepted

## Context

Class 80 (exercise 5) asks for the point O on line m such that PO is the
distance from P to m, with P above m and below it. The pupil has to see what
the distance is, not only how to build it.

## Decision

- Not a new figure: `point` of [ADR 0169](0169-perpendicular-from-a-point-on-the-same-board.md)
  with `distance`. After the perpendicular, one tap on O.
- The question says first what is looked for (the shortest way from P to m).
- With O tapped, the board draws PO thick and PA and PB dashed: they are
  longer. Tapping A or B instead is named (`oblique`).
- Screen 1 (watch) has P above, screen 2 (steps) below, screen 3 by chance.

## Alternatives considered

- **A warm-up to choose the shortest segment:** one more screen for an idea
  the final drawing already shows.
- **A fourth figure:** the construction is the same as in 3.2.

## Consequences

`mediatrix-board.js` passes 950 lines; splitting it by figure is a task of its
own. `.board__status[hidden]` now hides the pill: before, at the last level an
old warning could stay on screen.
