# 0135. The steps of one problem keep their numbers

- **Date:** 2026-12-14
- **Status:** accepted

## Context

A practice made one new set of numbers for each screen. In a problem solved in
several steps, the second screen showed a different equation, so the child
could not follow the problem to its end. New numbers are still wanted when a
screen starts another problem ("Ahora tú").

## Decision

New numbers come only when a problem starts. A template that is one problem
from start to end has `sameNumbers: true`; a single step that continues the
screen before has `sameAsBefore: true`.

## Alternatives considered

- **Always the same numbers in a template:** the similar problem ("Ahora tú")
  would repeat the example, and the child could copy its answer.
- **Splitting each problem into its own template:** more nesting for the same
  result.

## Consequences

Whoever writes a case with several steps must mark it. A question that comes
back after a mistake still brings new numbers: it is asked at the end, alone.
The substitution templates share one set of numbers, because each problem in
them already uses its own blank names.
