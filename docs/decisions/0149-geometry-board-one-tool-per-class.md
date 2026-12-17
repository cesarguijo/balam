# 0149. A geometry board of our own, one tool per class

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Unit 4 (sets of points) is the first unit where pupils build figures, not
only compute. Class 1 (`g7-c070`) has no book exercises: it shows what a point,
a line and a plane are and how to name them. The next classes ask to draw
segments and rays, measure them, find a midpoint, draw a bisector and spot
collinear points; unit 5 goes on with angles.

The pupils need something like GeoGebra that works with a finger on a basic
Android phone, often offline. At the same time, a board with every tool at
once is too much to learn while the geometry itself is new (Sweller: the tool
must not take the working memory the content needs).

## Decision

- **Our own board:** a custom element `<balam-board>` (ADR 0005) that draws
  with SVG and listens to pointer events. No library.
- **Pure logic first:** the geometry lives in
  `public/progress/js/geometry.js` with tests: snap a touch to the grid, the
  next free letter, the line through two points cut at the edges of the board,
  the length of a segment in squares of the grid (`lengthInSquares`), and later midpoint and whether three points are collinear.
- **One new tool per class**, taught together with its concept. The class
  says which tools the board shows; older tools stay, new ones come one at a
  time:

  | Class  | New tool                                | Concept                        |
  | ------ | --------------------------------------- | ------------------------------ |
  | 70     | Point (tap), Line (tap two points)      | point, line, how to name them  |
  | 71     | Segment, Ray (length on the grid later) | segment, ray, length           |
  | 72     | Move: drag P and see PA and PB          | midpoint, congruence, bisector (Line, ADR 0155) |
  | 73     | Shows when a point lies on a line       | collinear points               |
  | Unit 5 | Turn a ray                              | angles                         |

- **Changing tools:** the board takes `tools="point line"`. With two or more
  tools, radio buttons side by side sit above the board (`Punto | Recta`),
  the tool in use in the selection color. The browser keeps exactly one
  selected, and the pupil always sees which tool is on. Guessing the tool
  from what is tapped was dropped: it stops working in class 71, where
  segment and ray both start by tapping a point. Changing tools lets go of a
  point chosen for a half-made line.
- **Four tools in 320 px:** the class says which tools show (the `tools`
  attribute), and the buttons are never hidden behind a menu. With one or
  two tools they sit in one row; with three or more they go in two columns
  of equal buttons, because «Semirrecta» does not fit in a quarter of 272 px.
  The older tools stay in class 71 so the pupil can compare a line, a segment
  and a ray on the same points; a class that does not need one leaves it out.
- **Made for a finger:** points snap to the nearest grid crossing; every
  point is touched in a circle of at least 48 px; touching an existing point
  picks it instead of adding another one on top.
- **Lines have a lowercase name** (ℓ, m, n…), written by one of the arrows,
  because the book calls a line both «recta AB» and «recta ℓ». Segments and
  rays are named by their points only.
- **Names come from the app:** a new point takes the next free capital
  letter (A, B, C…), as the book names them. The pupil does not type.
- **A line reaches the edges of the board** with an arrow at each end, because
  it has no beginning and no end. A segment stops at its points, with no
  arrows. A ray starts at the first point tapped, passes through the second
  and reaches the edge, with one arrow only at that end. The three tools use
  the same two taps (`tapForPair`); only what is drawn changes.
- **Length goes under the board** (class 71, Segment tool): one line of text
  with the last segment drawn, «AB = 4 cuadritos», right under the board and
  with its height always reserved. Not on the segment: letters, arrows and
  other segments would crowd it on 272 px (Sweller). The names tie the text
  to the points. A slanted segment is often not a whole number of squares
  (one across and one up is √2): the text then says «AB no mide un número
  exacto de cuadritos», and never a decimal, because radicals come later.
  Lines and rays have no length, so they write nothing. It uses the text
  color, no new color or token.
- **Class 72, Move tool:** A and B are fixed (the first two `points`, set by
  the class) and the pupil drags one point, P (`movable`). The board draws PA
  and PB. Only P moves, so there is nothing else to pick (Sweller): a finger
  near P and another point gets P. P jumps from crossing to crossing
  (`snapToGrid`) and the light halo already used for a chosen point marks it
  while it is dragged; no new color. It never lands on A or B (`canDropOn`):
  PA or PB would be 0. Dropping outside the board lands inside, because
  `snapToGrid` clamps; if the browser cancels the drag, P stays on its last
  free crossing. `touch-action: none` is set only with Move, so the other
  tools let the page scroll. The drag is not part of Undo.
- **PA and PB go under the board**, in the same reserved space as the length
  of class 71: «PA = 3 cuadritos», «PB = 3 cuadritos» and, when they match
  (`isCongruent`, which compares squares of lengths, no decimals), «PA y PB
  son congruentes». A small tick (`--board-tick-size`) crosses the middle of
  each segment, as in the book. A length that is not whole says «no mide un
  número exacto», as in class 71. The midpoint of AB lands on a crossing only
  if both differences (A to B) are even, so the class template must choose
  A and B that way (`midpoint` says it with `onCrossing`).
- **Two taps anywhere:** with Line, Segment or Ray, a tap on an empty place
  puts the point there. Tapping the grid and seeing nothing happen confused
  the first person who tried it.
- **Class 70 practice** (template `lines`, the class has no book exercises):
  draw line AB; «how long is it?» (it cannot be measured); pick another name
  of the line (three points on it, one off); name a plane drawn as a
  parallelogram. The lines are flat, upright or slanted, so a line does not
  always look the same. The errors they aim at are in
  `docs/investigacion.md`.
- **Class 72 practice** (template `midpoint`, exercise 3): drag P to the
  midpoint of AB; then, with no board, AM is given and AC is asked. AB is drawn.
  The pupil presses «Comprobar», so lifting the finger does not answer.
  Positions are written in squares, between 1 and 7, the crossings of a
  320 px phone. Any point that meets the goal is right (`boardGoalMet`).
  The bisector is exercise 2.5, drawn with the Line tool: any line through
  the midpoint (ADR 0155). The «PA = PB» step was taken out.
- **Practices use templates** (ADR 0022): the letters and
  the positions of the points change on every try. No timer.
- **The plane is not drawn by the pupil** in class 70: it is shown as a
  parallelogram named P and recognized in a question.

## Alternatives considered

- **Embedding GeoGebra:** complete and well known, but it weighs several MB,
  needs internet to load and shows far more tools than a class needs.
- **Only multiple choice with pictures:** light, but the pupils would never
  build anything, and the unit is about building.
- **Canvas instead of SVG:** fast, but each point would have to be found by
  hand on every touch; SVG elements are already in the page, can carry
  `aria` labels and take CSS variables for colors.
- **All tools from the first day, with a menu:** familiar to GeoGebra users,
  but it adds choices the pupil cannot use yet (Hick, Sweller).

## Consequences

- We write and keep the geometry code ourselves; it grows only when a class
  needs a tool (YAGNI).
- The board must stay small in KB and work at 320 px wide.
- Snapping to the grid makes exact constructions easy (a midpoint lands on a
  crossing), but some book figures will need positions chosen so they fit the
  grid.
- Revisit if a later unit needs free constructions that the grid cannot hold
  (circles through any point, compass constructions), or if the board grows
  close to the size of a library.
