# 0077. A negative minus a positive: you move away from zero

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.14 asks for `-3 - 4`. Common mistakes are subtracting the sizes (-1)
and applying "minus and minus is plus" (+7).

## Decision

Reuse the `crossing` template of ADR 0076, which now also writes subtractions:
a drawn example, one arrow, choose why the result is negative, calculate, then
the same numbers with `+` so the child has to look at the sign, and one alone in
the notebook. The key idea is "if you start on a negative number and go back,
you move away from 0".

## Alternatives considered

- **"Two negatives are added and stay negative":** it sounds like "minus and
  minus is plus".
- **A new template:** it would be the same steps with another sign.

## Consequences

The numbers must fit on the line from -6 to 6 when it is drawn.
