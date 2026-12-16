# 0150. A sliding ruler on the board to measure segments

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Class 71 (`g7-c071`), exercise 2.1: «Trace el segmento AB con 8 cm de
longitud». The book's worked example (2.4) puts the **0 of a ruler** on the
first point, counts 4 cm and marks F and G.

The board (ADR 0149) measures in squares of the grid and writes «AB = 4
cuadritos» under it while the pupil draws. That skips the step the book
teaches, and it lets the pupil tap until the text says the number asked
without measuring (Arzarello et al., 2002: dragging with no plan, not dragging
towards a goal).

The research (`docs/investigacion.md`, exercise 2.1) shows two common
errors with a ruler: counting the marks instead of the spaces (one unit too
many), and not putting the 0 on the start. Irwin and Ell (2004) found that
89 % of the children did not know that the first number marks the **end** of
the first unit. Getting it right with the 0 already in place may only be the
procedure (Kamii and Clark, 1997). A ruler whose 0 is **not** on the point
brings the idea out (Kamii, 2006).

## Decision

- **The board can show a ruler** (attribute `ruler`). It is not a tool among
  the radio buttons: it sits on the board together with the tool in use, so
  there is no extra choice to make.
- **A square counts as 1 cm**, so the pupil reads the same unit as in the
  book. The ruler says «cm» and, next to it, so does every length. It is not
  a real centimetre: each phone screen has its own size. Boards without a
  ruler still measure in squares.
- **It has millimetre marks, without numbers**, like the pupils' own ruler.
  Points still snap to whole centimetres. So the texts say «de número en
  número», not «no cuentes las rayitas».
- **It only slides.** The pupil drags it with one finger, and its 0 jumps
  from crossing to crossing (`snapToGrid`), so it always lines up with a
  point.
- **A «Girar regla» button** turns it horizontal or vertical, around its 0.
  No two-finger gestures and no slanted ruler: they are hard on a basic
  phone, and a slanted segment is rarely a whole number of squares.
- **Its numbers sit on the crossings, from 0 to 6, in squares**, the same as
  a real ruler: each number marks where a unit ends. Six squares is the
  longest straight segment at 320 px (crossings 1 to 7). The 8 cm of the
  book does not fit; the practice uses 2 to 6.
- **The ruler may hang past the edge** of the board, like a ruler on the
  edge of a page; the board cuts it. Its 0 always stays on a crossing inside
  the board.
- **It never ends where it can hardly be grabbed.** Turned, its 0 stays off
  the first column (its body hangs to the left); flat, off the last row. The
  board moves it one square in.
- **Points come before the ruler.** A touch inside a point's circle (48 px)
  picks the point, even over the ruler. The half square next to the ruler's
  edge is left for putting points on the crossings it marks; the ruler is
  grabbed further in, on a 48 px band. Only a touch there stops the page from
  scrolling (`touchstart`, because CSS `touch-action` does not work on shapes
  inside an SVG).
- **The ruler is not part of Undo**, as with dragging P (ADR 0149).
- **The length line under the board stays hidden** while there is a ruler.
  The pupil reads the ruler; the board says the length only after
  «Comprobar».
- **No new color:** the ruler uses the existing surface and text tokens. If
  it needs a new one, it comes from Figma (`npm run tokens`).
- **Pure logic first** (`public/progress/js/geometry.js`, with tests): where
  the 0 lands after a drag, the ruler turned, and the number of the ruler
  under a point (or none if the point is not on its edge).

### Practice for exercise 2.1 (template `segment-length`)

1. **Notebook:** the book's fixed example, FG = 4 cm with a real ruler, from
   the 0.
2. **Place the ruler:** only A is on the board. The pupil slides the ruler
   until its 0 is on A; nothing is drawn yet.
3. **Guided:** A is on the board and the ruler's 0 is already on A. The pupil
   draws AB with n squares (n from 2 to 6).
4. **Line up the ruler:** the ruler starts with its 0 away from A, and the
   direction changes (horizontal or vertical). The pupil slides the ruler,
   then draws AB.
5. **Broken ruler, multiple choice:** a segment with the ruler under it, its
   0 not on A (A on 2, B on 6). «¿Cuánto mide AB?» The options include the real
   errors: the number under B (6, the end read) and one unit too many (5,
   counting the marks).
6. **Review** (`Repaso:`): a question from class 70.

Positions, letters and n change on every try (ADR 0022). Any B at n squares
from A is right, measured with squares of lengths: a slanted 3 × 4 segment
is 5 squares and is **not** marked wrong. If the pupil draws two segments,
the last one counts. A segment of length n − 1 or n + 1 gets feedback about
counting the spaces between the numbers, not the marks.

## Alternatives considered

- **The grid only, no ruler:** less code, but the pupil never puts the 0 on
  the point, which is the skill the book teaches and the most common error.
- **A ruler that turns freely with two fingers:** like GeoGebra, but hard
  on a basic phone, and a slanted reading is not a whole number.
- **A fixed ruler along the edge of the board:** nothing to move, but then
  the 0 is never lined up with a point, so the error stays hidden.
- **Numbering the spaces on the segment:** it shows what to count, but with
  a ruler it says the same thing twice (redundancy, Sweller). It is left out.

## Consequences

- The board gets one more element to drag, so the touch code has to decide
  between a point, the ruler and the tool. The rule «points first» keeps it
  simple.
- The ruler is only for the questions that measure in class 71; later
  classes leave it out unless they measure again (help is withdrawn step by
  step).
- The board grows by a few KB; the ruler is SVG, no images.
- Revisit if a later class needs slanted measurements or lengths longer than
  6 squares (a bigger board, or a ruler in half squares).
