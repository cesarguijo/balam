# 0158. Rays and distance in the class 71 practice

- **Date:** 2026-12-16
- **Status:** accepted

## Context

The unit 4 review exam (docs/unit-4-review-plan.md) asks to name and draw a
ray and to find the shortest way between two points. Class 71 taught neither
in its practice: the board could draw rays, but its button said «Semirrecta»,
a word the book never uses, and nothing asked about distance. The teacher's
guide does both in class 71: example 2.1 (p. 112) defines the ray as «la
parte de una recta que comienza en un punto y se extiende en un solo
sentido», named from its starting point (rayo AB), and example 2.3 (p. 113)
says the shortest way between two points is the segment that joins them, and
its length is the distance.

## Decision

- The board says «Rayo», the book's word, on its button and its
  screen-reader label. ADR 0149 still says «Semirrecta»: it is history.
- The practice of exercise 1 (`segment-length`) gets three screens, in the
  book's order: ray (2.1), then the ruler (2.4), then distance (2.3), then
  the review of class 70.
  1. `ray`: «Traza el rayo CD» on the board, with only the Rayo tool, so
     the one task is where to start. It must be right to go on. A ray from
     C through any point past D, or between C and D, is right: it is the same
     ray. Starting at D (ray DC) has its own hint, «empieza en C»; anything
     else gets one general hint (`rayMistake`, `progress/js/rays.js`).
  2. `ray-name`: a ray to look at and three names: `rayo CD`, `rayo DC`
     (read from the arrow end, the real mistake) and `recta CD`.
  3. `shortest`: three ways from one point to another on the grid, each with
     its length in cm, as in the guide: the segment, one going round above
     and one below. All in the same colour; none is marked before answering
     (ADR 0130). The right answer's feedback says what distance is, so it
     needs no screen of its own.
- Every number comes from `rayNumbers`: letters never A, B (the homework) nor
  E, F (the exam); a ray always has room past its second point, so it is
  seen to go on; the ways go round 2 and 3 squares away, so the three lengths
  always differ and their labels never touch.

## Alternatives considered

- **A practice of its own for rays.** Each exercise has one practice, and
  class 71's book exercises are about segments. Adding them to exercise 1
  keeps the book's order without inventing an exercise.
- **All four tools on the ray screen.** Choosing the tool is a second task on
  the same screen; the name screen already asks ray against line.
- **Curved ways, as drawn in the guide.** Ways made of grid pieces can be
  checked by counting squares, and the board only draws straight pieces.

## Consequences

- Class 71's first practice has 8 screens instead of 5.
- The board can show ways of several pieces (`paths`) with a label each.
- The tests find each screen by its `step`, not its position, so adding a
  screen does not break them.
