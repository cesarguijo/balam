# 0132. Exercise 1.11: tap a term to move it, then choose its sign

- **Date:** 2026-12-11
- **Status:** proposed

## Context

Exercise 1.11 of unit 3 (`5x − 4 = 3x + 6`) is the first where two terms change
sides at once: the term with x and the loose number. In 1.10 only one term
moved. More things must be held in mind together (element interactivity), and
the typical mistakes grow: moving only one of the two terms, changing the sign
of one and not the other, or changing the sign of a term that did not move.
The research is in [investigacion.md](../investigacion.md) ("Ecuaciones con x
y números en los dos lados").

Moving terms by hand helps pupils see the structure of an equation (Graspable
Math, From Here to There). But in those apps the sign changes by itself when
the term lands, and the sign is exactly what 1.11 must practise.

## Decision

An action step before the usual questions, as in ADR 0117:

1. The pupil **taps the term** to move. Only the terms of the equation are
   buttons (≥ 48 px).
2. Two buttons ask **with which sign it arrives**: `+4` or `−4`. The app never
   changes the sign by itself.
3. First the term with x (to the left), then the number (to the right): the
   class rule of the Teacher's Guide, page 93, as a short label on each step.
4. After the two moves come the steps of 1.10: join, x, check.

Rules:

- Tap, not drag (ADR 0064).
- Checked only on "Comprobar", like the flip (ADR 0073): a tap can be
  corrected first (tapping a moved term sends it back). The panel says which
  mistake it was: only one term moved, or a sign not changed (`transposeMistake`).
- Only the first practice of the exercise has the action (`part` 1); the second
  one asks for the equation with options, so the help fades (Kalyuga; ADR 0117).
- What happens after each tap is a pure function with its tests
  (`progress/js/transpose.js`), before any screen code.

## Alternatives considered

- **Drag the term across `=`:** clashes with scrolling, the terms are smaller
  than 48 px at 320 px, and it needs more JavaScript (ADR 0064).
- **Tap and the term moves with its new sign:** the app would do the step the
  pupil must learn.
- **Only options, as in 1.10:** simpler, but the pupil only recognises the
  right equation; here they build it.

## Consequences

- The typical mistakes appear from the action itself (wrong term, wrong sign);
  no invented wrong options are needed for those two steps.
- A new kind of step: terms that are buttons inside an expression. The
  expression must still never break across lines (`keepTogether`).
- More code than 1.10.
- To check after building it on a real phone: do pupils understand they must
  tap the term? Do the term buttons fit at 320 px? If not, go back to options
  only and mark this ADR as superseded.
