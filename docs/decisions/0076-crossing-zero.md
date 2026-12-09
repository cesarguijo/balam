# 0076. A negative plus a positive: do you cross zero?

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.13 asks for sums like `-6 + 3`, without parentheses. Common mistakes
are adding the sizes (-9) and losing the sign (+3).

## Decision

A `crossing` template on the number line. It opens with a sum already drawn, to
read where it ends: the children have not used the line yet. Then draw the arrow
without and with crossing zero (both start at -4), then decide the sign without the line ("are the steps
enough to cross zero?"), calculate, and one alone in the notebook. The numbers
are written in each case, because each one is chosen to cross zero or not.

## Alternatives considered

- **Random numbers:** more code to keep each case crossing or not, fitting on
  the line and different from the homework.
- **The absolute value rule first:** a procedure without meaning yet.

## Consequences

A retry asks the same numbers. The arrow input of ADR 0067 is reused.
