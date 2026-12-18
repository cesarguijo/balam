# 0167. A compass of taps: how it moves and places the marks

- **Date:** 2026-12-17
- **Status:** accepted

## Context

Class 77 bisects an angle with ruler and compass ([ADR 0165](0165-angles-protractor-and-compass.md)).
Turning a real compass with a finger on a small phone is hard and measures
dexterity, not geometry. We had to decide how the compass moves and how the
pupil places the marks.

## Decision

The pupil decides **where** and **how wide**; the app draws.

- **Moving:** in «Mover», a tap near the vertex or a cut glides the needle there.
- **Opening:** in «Abrir», a slider. The opening stays until it is changed.
- **Marks:** «Trazar arco» draws only the stretch of the arc that is needed.
  «Deshacer» and «Limpiar» take it back.
- **Minimum opening:** for the arcs from A and B it is at least 3/4 of the
  distance between them (`smallestCrossOpening`). With less, «Trazar arco» is
  off and «Abertura» (or «Abrir») pulses in purple, also at level 3.
- **Ray:** with the three arcs drawn, the compass disappears and the ray takes
  two taps: the vertex, then the point where the arcs cross.
- **Checking:** only the final ray is checked, not each arc.
- **Fading help** (`compassHelp`): level 1 watches with «Siguiente», level 2
  builds with a prompt at each move, level 3 has only the task.

## Alternatives considered

- **Drag the pencil around:** closer to the real tool, but imprecise on a small
  screen and needs much more code.
- **Accept any opening that makes the arcs cross:** they can cross almost on the
  vertex, and then the ray cannot be placed well.
- **Draw the ray by itself:** the pupil would skip the step that answers the task.

## Consequences

The exercise works with taps only, at 320 px. The pupil does not practice the
hand movement of a real compass: that stays for the notebook and the classroom.
Revisit the 3/4 minimum if pupils get stuck on it.

Class 78 reuses all of it: a perpendicular through a point F of a line is the
bisector of the straight angle at F. The only changes: the first arc opens at
most 0.6 of the half line, the arcs go above the line, the result is a whole
line and a right-angle square marks F.
