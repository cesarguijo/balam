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
  and later distance, midpoint and whether three points are collinear.
- **One new tool per class**, taught together with its concept. The class
  says which tools the board shows; older tools stay, new ones come one at a
  time:

  | Class          | New tool                              | Concept                        |
  | -------------- | ------------------------------------- | ------------------------------ |
  | 70             | Point (tap), Line (tap two points)    | point, line, how to name them  |
  | 71             | Segment, Ray, length on the grid      | segment, ray, length           |
  | 72             | Drag a point and see both lengths     | midpoint, congruence, bisector |
  | 73             | Shows when a point lies on a line     | collinear points               |
  | Unit 5         | Turn a ray                            | angles                         |

- **Changing tools:** the board takes `tools="point line"`. With two or more
  tools, radio buttons side by side sit above the board (`Punto | Recta`),
  the tool in use in the selection color. The browser keeps exactly one
  selected, and the pupil always sees which tool is on. Guessing the tool
  from what is tapped was dropped: it stops working in class 71, where
  segment and ray both start by tapping a point. Changing tools lets go of a
  point chosen for a half-made line.
- **Made for a finger:** points snap to the nearest grid crossing; every
  point is touched in a circle of at least 48 px; touching an existing point
  picks it instead of adding another one on top.
- **Names come from the app:** a new point takes the next free capital
  letter (A, B, C…), as the book names them. The pupil does not type.
- **A line reaches the edges of the board** with an arrow at each end, because
  it has no beginning and no end. A segment stops at its points.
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
