# 0169. The perpendicular from a point: the same board, a second figure

- **Date:** 2026-12-17
- **Status:** accepted

## Context

Class 79 has two constructions with the same tool: the perpendicular bisector
of a side (exercise 3.3, [ADR 0168](0168-mediatrix-on-its-own-board.md)) and
the perpendicular from a point P outside a line m (exercise 3.2). The second
one is the first one with a different start: one arc from P cuts m in two
points A and B, and then the bisector of A and B is the perpendicular.

## Decision

- `<balam-mediatrix-board>` takes a **figure**: `triangle` (3.3) or `point`
  (3.2). It is not a new board.
- In the point figure the first arc, from P, is kept in `arcs`; the arcs
  from the cuts are the rest (`arcsFromEnds`). The cuts A and B are the
  ends of the bisector.
- The arcs from A and B are short and only below m (`farSideArc`). P is
  already on the perpendicular, so one crossing is enough: the line goes
  through P and that crossing, as in the book.
- The check is `checkPerpendicular`: the arcs from A and B must have the same
  opening, and the line must pass through P.
- The help levels are the ones of every compass practice (`compassHelp`):
  level 1 watches the demo, level 2 says the next move, level 3 only the task.

## Alternatives considered

- **A second board for 3.2:** it would copy the compass, the buttons and the
  animations. Two files to keep in step for one difference.
- **Pre-drawn first arc at the lower levels:** it would be a new help that
  the other compass practices do not have. The levels already do this work.

## Consequences

The board grows a `kind` in its figure and a few `if`s for the point. Any
future construction with a line and a point (class 80, the distance from a
point to a line) can use the same figure. If a third figure comes, split the
figures into their own functions before adding it.
