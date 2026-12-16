# 0151. Guided steps: solve line by line, with help that fades

- **Date:** 2026-12-16
- **Status:** accepted; the order of the practice is changed by ADR 0152
  (each step alone first, the whole problem last)

## Context

Until now practices check one answer: the pupil picks or types the result.
Exercise 2.2 of class 71 (G on FH, FH = 9, GH = 2, find FG) is solved in the
book in steps: data on the figure, the relation `FG + GH = FH`, substitute,
transpose, answer. We want the pupil to write that solution, one step at a
time, with feedback on each step, and to know when the pupil can do it with
no help.

Research (`docs/investigacion.md`, «Resolver paso a paso…»): checking each
step teaches almost as much as a human tutor and twice as much as checking
the answer (VanLehn, 2011); help must fade with each pupil's own progress
(Koedinger and Aleven, 2007; Salden et al., 2010); asking for help before
trying, or clicking hints until the answer shows, lowers learning (Aleven;
Baker); questions that carry the answer inside do the thinking for the pupil
(Brousseau's Topaze effect).

The component must serve other problems later (segments, angles, equation
problems of unit 3), not only this one.

## Decision

- **One reusable custom element**, `<guided-steps>` (ADR 0005), with pure
  logic in `public/progress/js/guided-steps.js` and its tests. The exercise
  describes its steps as data in a practice template, one type per kind of
  problem (`segment-steps` for 2.2), whose questions have `input: 'steps'`; the
  numbers come from `randomNumbers` (ADR 0022), never fixed, and never the
  same as the problem before.
- **The solution grows like the notebook:** each finished step stays on the
  screen, one line under the other, with its number (ADR 0135). Only the
  current step can be changed. Feedback goes right under the step it talks
  about (contiguity).
- **A step is one goal, one action.** Each step has:
  - a guiding **question** that says the goal, not what to write
    («¿Qué segmento contiene a los otros dos?», never «¿9 menos 2?»);
  - a short **label** for when the question fades («Relación»);
  - an **input kind**, only the ones 2.2 needs (more come with the exercise
    that needs them, YAGNI):
    - `label`: tap a number, then the brace on the figure where it goes;
    - `tiles`: build the relation by tapping tiles (`FG` `GH` `FH` `+` `=`);
      any correct order is right (`FH = FG + GH` too). The equation shows as
      text in a row, like a calculator screen, with ⌫ to erase the last tile:
      five 48 px buttons would not fit in 320 px without breaking the
      expression. Each tile goes once, so a used key is greyed out. There
      are no empty boxes: their count would give away the shape of the
      answer. After checking, only the wrong tile is marked (ADR 0130), and
      the solved equation stays under its step;
    - `number`: the numeric keyboard, typing in a box inside the equation.
      Step 3 shows the relation and, under it, the same one with a box for
      each length (`FG + □ = □`); only a wrong box is marked;
  - **error feedback** for the known mistakes (a pure function recognizes
    them): the sum `9 + 2` says that FG is a part of FH and cannot be longer
    than 9; the whole as a part (`FG + FH = GH`) says which segment contains
    the others; transposing without changing the sign points at the sign;
  - a **ladder of hints**, from general to the solved step: 1) the idea
    («Las dos partes juntas forman el segmento completo»), 2) a mark on the
    figure (signaling), 3) the solved step (bottom-out).
- **Help is earned by trying:** the hint button shows after the first try on
  a step, and each next hint needs one more try. «No sé» counts as a try, so
  a pupil who is stuck is never left alone. This stops clicking straight to
  the answer.
- **Three levels of guidance, per pupil and per exercise** (adaptive fading):

  | Level | What the pupil sees                                        |
  | ----- | ---------------------------------------------------------- |
  | 1     | The figure, every step with its question                   |
  | 2     | The figure and the empty steps with their labels only      |
  | 3     | Only the problem and the answer; «Ver los pasos» opens 2   |

  A problem solved with no help moves up one level; a solved step shown
  (bottom-out) moves down one level. A new pupil starts at level 1. Opening
  «Ver los pasos» starts over at level 2, and the try counts as level 2.
- **What counts as help** (pure function `stepResult`): each step ends as
  `alone` (right on the first try), `fixed` (right after the error feedback,
  no hint), `hinted` (used hints 1–2) or `shown` (saw the solved step). A
  problem is **solved alone** when every step is `alone` or `fixed`: fixing
  one's own slip after feedback is part of the skill.
- **Goal reached:** two problems in a row solved alone at level 3, with
  different numbers. Two, not three as in ASSISTments, because each problem
  here has five steps, not one answer.
- **Saved only on the phone** (`saved-steps.js`, like the rest of the
  practice): the level and the result of each try. No Firestore reads or
  writes. Showing the teacher «con ayuda / sin ayuda» is a later decision.
- **No timer and no time measured** (math anxiety).

## Steps of exercise 2.2

| # | Question (level 1)                                      | Input  | Known mistake → feedback                          |
| - | ------------------------------------------------------- | ------ | ------------------------------------------------- |
| 1 | Pon en la figura los datos que conoces.                 | label  | 9 on FG → «9 es todo FH, de F a H».               |
| 2 | ¿Qué relación hay entre las tres longitudes?            | tiles  | `FG + FH = GH` → «FH contiene a los otros dos».   |
| 3 | Cambia las longitudes que ya conoces.                   | number | values swapped → mark the segment on the figure. |
| 4 | Deja FG sola en un lado.                                | tiles  | `9 + 2` → «el 2 sumaba: pasa restando».           |
| 5 | ¿Cuánto mide FG? Comprueba con la figura.               | number | 11 → «FG es parte de FH: no puede pasar de 9».    |

### The pupil draws the figure (added 2026-12-16)

The pupil must learn to draw the figure, not only to read it. Drawing on the
board and naming points is a new skill on its own, so it is practiced alone
first (part-task practice, van Merriënboer's 4C/ID), then as the first step of
the whole problem:

1. **Drawing practice:** only the figure. On a small, wide board (ADR 0149)
   with the Point and Segment tools, the pupil draws the segment with a point
   on it and names each point by dragging its letter onto it (the same
   gesture as the numbers). The check (pure) asks for a horizontal segment,
   so the figure fits a phone and the lengths fit beside it, with the middle
   point on it, between its ends. Known mistakes: slanted → «Dibuja el
   segmento en horizontal»; point off the segment or at an end → «El punto
   va sobre el segmento, entre sus extremos»; letters swapped → mark them.
   Built as the first case of the `segment-steps` template (`step: 'draw'`):
   `<balam-board wide>` with a `letters` property; the answer is the drawing
   as JSON, checked by `checkDrawing`, and each mistake has its hint in the
   template (`ifMistake`). The chip shape is shared with the numbers
   (`drag-chip`, a style-only block mixed with each component's class).
   **Three small steps, one tool each** (added 2026-12-16): the two tool
   buttons made the pupil remember a mode, and one sentence asked for two
   things. Now the board asks first for the segment, then for the point, then
   for the letters, and moves on by itself (`figureStage`). A mistake is said
   right under the board (`stageMistake`); the next try replaces the one
   before (`pointsToKeep`), and Undo only takes away what was drawn in the
   current step. A segment of one square does not pass: no point fits in it.
2. **Guided steps:** step 0 is «Dibuja la figura» with the same input, so
   the table below gains one step at the start.

The numbers go on the pupil's own drawing as **dimension lines**
(acotaciones), not braces: the two parts above the segment, the whole below,
as in a technical drawing. Their place comes from the drawing (pure function).
The figure keeps the order of the letters and the place of the point; only a
point next to an end moves in, to 30 % of the figure, so each length can still
be tapped at 320 px (`figureFromDrawing`).

## Alternatives considered

- **Free typing of equations:** most like the notebook, but the keyboard
  covers half of a small screen and the app would have to parse what was
  typed. Tiles and numbers are checked without doubt.
- **Fixed fading** (remove the questions after N problems for everyone):
  simpler, but research shows adaptive fading transfers better, and a fixed
  rule holds back the pupil who already knows.
- **Hints always available:** simpler, but invites asking before trying.
- **Only the final answer, as now:** does not show where the pupil fails and
  cannot tell help from no help.

## Consequences

- A new input, `steps`, next to the others; the old ones stay.
- Each new problem type writes its steps and its known mistakes as data and
  pure checks; the component does not change.
- Practices take longer than one answer; the goal rule keeps them short for
  the pupil who already knows.
