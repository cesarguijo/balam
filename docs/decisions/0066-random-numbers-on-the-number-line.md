# 0066. Random numbers on the number line

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Placing a point (ADR 0064) always asked for the same numbers, so on a second
practice the child could remember the answer.

## Decision

A `point` template asks for one positive and one negative number, at random:
**every 0.5 from -3 to +3**, whole numbers included. Not 0, where the point starts.

## Alternatives considered

- **Any tenth:** a mark every tenth is too crowded at 320 px, and without marks
  the child can only guess.

## Consequences

- Every answer is on a mark, so it is checked exactly.
- There are six numbers on each side, so one may come out again.
- Fractions are no longer asked here; the worked example and the notebook
  still have them.
