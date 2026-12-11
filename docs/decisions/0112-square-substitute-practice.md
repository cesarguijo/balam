# 0112. Practice for the square of a letter with a minus in front

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 1.21 of unit 2 asks for a² and −a² with a = 2 and a = −1 (Teacher's
Guide, class 10, Example 1.23). The one new idea is that the exponent applies
only to the letter: the minus stays outside and goes last.

## Decision

Reuse the `substitute` template (ADR 0108) and the `slot-expression` drawing.
Six steps, all of which stay until they are right (see
[the screen plan](../design/exercise-1-21.md)).

The app gives the numbers (`squares` in `randomNumbers`), so a retry does not
repeat them. They are never 2 (a² and 2a would be equal), nor the ones of the
task or of the notebook example.

`keepTogether` now also keeps "a² = 25" and "a × a" on one line.

## Alternatives considered

- **Fixed numbers (a = 4 and a = −3):** used at first; practices must always
  use templates.

## Consequences

No new template or drawing.
