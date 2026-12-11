# 0115. Practice for terms and coefficients

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 2.1 of unit 2 asks for the terms and the coefficient of each variable
(Teacher's Guide, lesson 2, class 1). The traps are the minus sign, the hidden
1 and −1, and a variable divided by a number.

## Decision

Reuse the `substitute` template (ADR 0108), one trap per screen, with less help
at the end (see [the screen plan](../design/exercise-2-1.md)). The pupils
choose among written options. A number alone is a term, and the practice never
asks for its coefficient.

## Alternatives considered

- **Tap each term inside the expression:** needs a new component.

## Consequences

No new template or drawing.
