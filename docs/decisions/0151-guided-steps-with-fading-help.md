# 0151. Guided steps: solve line by line, with help that fades

- **Date:** 2026-12-16
- **Status:** accepted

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
  describes its steps as data in a practice template of type `steps`; the
  numbers come from `randomNumbers` (ADR 0022), never fixed.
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
      any correct order is right (`FH = FG + GH` too);
    - `number`: one number with the numeric keyboard;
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
  (bottom-out) moves down one level. A new pupil starts at level 1.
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

- A new practice type, `steps`, next to the others; the old ones stay.
- Each new problem type writes its steps and its known mistakes as data and
  pure checks; the component does not change.
- Practices take longer than one answer; the goal rule keeps them short for
  the pupil who already knows.
