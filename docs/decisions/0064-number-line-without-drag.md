# 0064. Number line: tap and buttons, checked with "Comprobar"

- **Date:** 2026-12-07
- **Status:** accepted

## Context

ADR 0023 chose to answer by moving a point on the number line. Building it, we
had to decide how it moves, when it is checked and what a mistake shows.

## Decision

- The point starts at 0 and moves by **touching the line** or with **◀ ▶**
  (48 px), one `step` at a time. There is no dragging.
- It is checked only on **"Comprobar"**: a touch can be corrected first.
- After a mistake the line shows **both points**: the child's (a ring) and the
  right one (filled), with a legend.
- Only 0 and +1 are labeled, as on the arrows line, so the child has to count.
- The positions are pure functions in `progress/js/number-line.js`.

## Alternatives considered

- **Dragging (ADR 0023):** needs pointer events and competes with scrolling the
  page. Tapping already gets close fast.
- **Checking on each touch:** a finger on the wrong mark would count as a
  mistake.
- **Showing only the right point:** the child cannot compare it with theirs.

## Consequences

- Less JavaScript, and no clash with scrolling.
- One more tap per question.
- Screen readers hear where the point is; it is not written on screen.
- If children try to drag in class, it is worth adding.
