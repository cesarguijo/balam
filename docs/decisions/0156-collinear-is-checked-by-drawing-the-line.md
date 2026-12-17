# 0156. Collinear points are checked by drawing the line (class 73)

- **Date:** 2026-12-16
- **Status:** accepted; the Line tool and its readout superseded by 0157

## Context

Class 73 (exercises 2.6 and 2.7) defines collinear points. The book checks it
by drawing a line and seeing which point is left out (example 2.12). Judging
by eye is the likely mistake. The geometry board gets one new help per class
(ADR 0149). Plan: [collinear-practice-plan.md](../collinear-practice-plan.md).

## Decision

- No new tool. With the Line tool, a line of text under the board says which
  of the question's points the last line goes through, and with three points,
  which one is left out.
- Template `collinear`, three screens: how many lines go through two points;
  are three points collinear (draw, then Sí or No); find the three collinear
  points among six or seven and draw their line.
- `pointsOnLine` and `collinearNumbers` are pure (`progress/js/collinear.js`),
  with whole numbers only. The last screen has exactly one collinear set of
  three. No other three points come closer than 0.4 squares to one line:
  nearer than that, they look collinear on a phone.

On the homework screen, exercise 2.6 shows its definition (`keyIdea`, in a
`callout`) instead of a notebook example: the answer is a choice, with nothing
to write out step by step. An exercise with no `notebookExample` falls back to
its `keyIdea`.

## Alternatives considered

- **Mark the points of the line on the figure:** the text is enough, and the
  halo keeps meaning «chosen» (ADR 0130).
- **Skip the «how many lines» screen** (no book exercise): kept, because «two
  points are always collinear» rests on it.

## Consequences

The pupil gets the same check as on paper. The readout says who is on the
line, so on the last screen trying lines at random can find the answer; if
that shows up in class, hide the text there.
