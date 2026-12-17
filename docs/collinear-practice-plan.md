# Plan: collinear points (class 73, exercises 2.6 and 2.7)

Proposed on 2026-12-16. **Status:** approved on 2026-12-16 (ADR 0156).

- Lesson: `public/js/lessons/grade-7/unit-4-lesson-2.js`, class `g7-c073`,
  exercises 6 (2.6) and 7 (2.7).
- Board tool of the class (ADR 0149): «shows when a point lies on a line».
- Research: [investigacion.md](investigacion.md), «Puntos colineales» (to
  add when this plan is approved).

## Why

The guide (pp. 118–120; Student's Book pp. 94–96) starts class 73 with
examples 2.10 and 2.11: «through one point pass infinitely many lines, but
**two points define one and only one line**». Then: «two or more points are
collinear if they lie on the same line». The book's method to check (example
2.12): **draw a line through them** and see which point is left out («Queda
fuera el punto E»). Example 2.13 and exercise 2.7: among 7 scattered points,
find the three collinear ones and draw their line. The guide adds: «two
points are always collinear; here only three are asked».

```
   a) collinear              b) not collinear
   A ──── B ──────── C           F
                               D ─────── E     ← F is left out
```

- The one new idea: points are collinear when **one** line goes through all
  of them. You check it by drawing that line, not by looking.
- Likely mistakes (little research for this age; teaching resources and
  nearby studies):
  1. **Judging by eye** (Duval, perceptual apprehension): three points that
     «look» aligned but one is a square off.
  2. **Prototypes** (Hershkowitz): only flat rows count; a slanted or upright
     row «is not a line».
  3. **Only evenly spaced or in alphabetical order:** C between A and B, or
     unequal gaps, «is not collinear».
  4. **Two points are not collinear**, or «you need three».
  5. **Many lines through two points** (it mixes up 2.10 and 2.11).
  6. **Circular definition** (a line is collinear points; collinear is on a
     line): the check by drawing breaks the circle.

## The board tool: «la recta pasa por…»

No new button. With the Line tool, the reserved line under the board (where
lengths go in class 71 and PA, PB in class 72) says which named points the
last line goes through, and which are left out, as the book does:

- «ℓ pasa por P, R y T.»
- «ℓ pasa por P y R. Queda fuera S.» (only on screen 2, with three points)
- «ℓ no pasa por ningún punto.»

Text only, with the letters that are already on the figure: no new color, so
the halo keeps meaning «chosen» (ADR 0130). The logic is `pointsOnLine`, built
on `isOnLine` (whole numbers, no decimals).

## Screens (one thing per screen)

Letters and positions change on every try. Never A–G, the letters of the
book's examples and tasks.

| #     | Screen                                                             | Tool          | Right                          | Mistake → hint                                                                                                       |
| ----- | ------------------------------------------------------------------ | ------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Guide | Book example 2.12: a) A, B, C on a line; b) D, E, F, one left out  | —             | —                              | —                                                                                                                    |
| 1     | «¿Cuántas rectas pasan por P y Q?» (line PQ drawn, slanted)        | options       | 1 · 2 · Muchas → «1»           | «Muchas» → «por **un** punto pasan muchas; por dos, una sola». Right says: «por eso dos puntos siempre son colineales» |
| 2     | «¿Son colineales P, Q y R?» (draw a line to check)                 | Line + options | Sí / No                        | wrong → «traza una recta por dos de ellos y mira si pasa por el tercero»; after a mistake, another set                |
| 3     | «Encuentra los 3 puntos colineales y traza la recta que los contiene.» (6 or 7 points) | Line | a line through the three | a line through two → the board already says which one is left out; hint: «busca un punto que esté en esa misma recta» |

- Screen 2 kinds: **yes** (flat, upright or slanted, gaps not equal, letters
  not in order along the line) and **almost** (one point a crossing off the
  line of the other two). Book exercise 2.6 has the slanted «yes».
- Screen 3 has «No sé»: it draws the line, as a solved step (ADR 0153).
  «Comprobar» waits for at least one line.
- The help fades: screen 2's hint tells the method; screen 3 says nothing
  more than what the board shows.

## Edge cases (all in `tests/progress/collinear.test.js`)

- Screen 3 has **exactly one** set of three collinear points: no other three
  of the 6–7 points share a line, and never four on one line (checked over
  every trio).
- No two points on the same crossing; all between 1 and 7 (320 px).
- A line drawn through two crossings that are not the points, but that goes
  through all three: right.
- A line through two of the three and another point: not right; the board
  names who is left out.
- More than one line drawn: right if one of them holds the three.
- The «almost» point is exactly one crossing off, never on the line.
- The collinear trio is not always flat and not always evenly spaced.
- Screen 1: the line PQ is never flat, so «one line» is not tied to flat.

## Decisions on approval

1. The text under the board is enough: the points are not marked on the figure.
2. Screen 1 (examples 2.10 and 2.11) stays.
