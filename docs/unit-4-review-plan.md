# Plan: review of unit 4 (class 74, exercises of the unit)

Proposed on 2026-12-16. **Status:** approved on 2026-12-16; built on 2026-12-17 (ADR 0164). Checked against the teacher's guide on 2026-12-16.

- New file: `public/js/lessons/grade-7/unit-4-exercises.js`, class `g7-c074`
  (the only free id between unit 4, c070–c073, and unit 5, c075). The book
  gives the unit exercises one class: «(1/1)», Student's Book pp. 97–98.
- Same kind of exam as units 1–3 (ADR 0128, 0129, 0148): single choice, one
  question per topic, generated numbers and points, the typical trap as a
  wrong option, no hint before answering, one line with the why after, no
  timer, a practice score out of 50 at the end (it is the only exam of the
  unit, so it is also the last one).

## Coverage: what Balam already teaches

| Book exercise | Topic | Class | In Balam |
| --- | --- | --- | --- |
| 1 | Name a line, a segment, a **ray** | 70, 71 | Line and segment yes. **Ray: no practice**, and the board says «Semirrecta» |
| 2 | Draw line CD, segment ST, ray EF | 70, 71 | Drawing: not in a single-choice exam (as unit 1, ex. 2) |
| 3 | Which one goes on without end | 70 | Yes: «no tiene principio ni fin» |
| 4 | Which one has a midpoint | 72 | Yes, but never asked against the line and the ray |
| 5 | Shortest way from the house to the lake | 71 | **Not taught**: the guide does it in example 2.3 (p. 113): «el recorrido más corto entre dos puntos es el segmento que los une» |
| 6 | B on AC, between A and C | 71 | Yes (`segment-steps`) |
| 7 | AB + BC = AC, find the missing one | 71 | Yes |
| 8 | Segments congruent with AB | 72 | **Partly**: the guide defines it in example 2.6 (p. 115, copy AB with a compass); Balam only says «congruentes» with the midpoint |
| 9 | O midpoint of PQ: PO and PQ | 72 | Yes |
| 10 | How many lines through 4 collinear points (1) | 73 | Yes in idea: «por dos puntos pasa una sola recta» |
| 11 | How many lines through 4 points, no 3 collinear (6) | 73 | **Not taught, not in the book either**: the guide only says «por dos puntos solo pasa una recta» (2.11); the exam is the first time |
| 12 | Every group of 3 collinear points among 9 | 73 | **Partly**: the practice finds one group, here there are several |

## Gaps to close before the exam

The exam gives no hint before answering (ADR 0129), so it must only ask what
the classes taught.

1. ✅ **Ray.** Use the book's word: the board's «Semirrecta» becomes «Rayo»
   (button and screen-reader label). Add ray screens to the class 71 practice
   (draw ray EF; «¿empieza dónde?»). Closes piece B2 of the work plan.
2. ✅ **Distance.** Add to class 71: «the shortest way between two points is the
   segment; its length is the distance». One screen with three paths.
3. ✅ **Congruent segments.** Add to class 72: compare a segment with others that
   are moved or turned; count squares on the grid, not by eye. Done as the
   warm-up of exercise 3 (ADR 0161); no slanted ones: they cannot be counted.
4. ✅ **Lines through 4 points.** Add to class 73: one line per pair of points;
   with no three in a line, 4 points give 6 lines (AB, AC, AD, BC, BD, CD).
   Done as a step `pairs` of exercise 6 (ADR 0162).
5. ✅ **Several groups.** In class 73, one screen with two groups of three.
   Done as a step `groups` of exercise 6 (ADR 0163).

Checked in the teacher's guide (`docs/teacher-guides/grade-7/unit-4-*.pdf`):

- Ray (example 2.1) and distance (example 2.3) are class 71 (1/3), pp. 112–113.
  The guide defines the ray as «la parte de una recta que comienza en un punto
  y se extiende en un solo sentido», named from its starting point (rayo AB).
- Congruent segments (example 2.6) are class 72 (2/3), p. 115: «dos o más
  segmentos son congruentes si tienen la misma longitud», sign ≅.
- Counting lines through 4 points is not taught anywhere: it applies 2.11
  («por dos puntos solo pasa una recta») to every pair. It goes in class 73 as
  a worked example, then one question.
- «Tres puntos no colineales definen un plano» (p. 118) is in the guide but
  in no exercise: not in the exam.

## The exam (class 74): one question per topic

| # | Topic (book ex.) | Question | Trap (wrong option) |
| --- | --- | --- | --- |
| 1 | Name a figure (1) | A drawn ray: «¿Qué figura es?» | Segment (it has an end) |
| 2 | Without end (3) | «¿Cuál sigue sin fin?» | Ray (only one way) |
| 3 | Midpoint (4) | «¿Cuál tiene punto medio?» | Line (no length to halve) |
| 4 | Distance (5) | Three paths from A to B | The broken path «looks» short |
| 5 | Sum of lengths (6, 7) | AB = n, AC = m, B between: BC = ? | m + n (added instead of subtracted) |
| 6 | Congruent (8) | Segments on the grid: which measures as AB | Same slant, another length |
| 7 | Midpoint lengths (9) | PO = n: PQ = ? | n, or n ÷ 2 |
| 8 | 4 collinear points (10) | «¿Cuántas rectas?» | 4 (one per point) |
| 9 | 4 points, no 3 in a line (11) | «¿Cuántas rectas?» | 4 |
| 10 | Collinear group (12) | Points on the grid: «¿Cuáles 3 son colineales?» | A group that is almost in line |

- Points and lengths are generated each time (practices always use templates).
- Figures: no new drawing was needed. `loose-points` (8, 9), the board with
  three paths (4, class 71), `grid-segments` (6, class 72), the board with a
  ray (1) and the board with a ruler (10, class 73). The exam only had to
  learn to bring a board (ADR 0164).
- Question 10 has two options (the two groups); the others have three.
- Exercise 2 (drawing) has no question, as exercise 2 of unit 1.

## Decisions on approval

1. «Rayo» instead of «Semirrecta» everywhere (the book's word).
2. Close the 5 gaps first, each in its class (71, 72, 73), then the exam.
3. One exam of 10 questions (the book gives the review one class).

Order: class 71 (ray, distance) → class 72 (congruent) → class 73 (count
lines, several groups) → exam g7-c074.

## Status (2026-12-17)

Done: the five gaps and the exam of ten questions (ADR 0164), with tests.
Missing: trying it on a real phone (pupil Tania in the seed).
