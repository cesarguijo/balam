# 0075. Remove the parentheses, then calculate

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.12 mixes sums and subtractions of two and three numbers. The book
writes them without parentheses before calculating.

## Decision

A `unparen` template with multiple choice. It starts from what the child knows
(changing a subtraction, ADR 0073), then writes it short, then calculates. Help
fades: two steps become one, three numbers are added, and the last question is
only the sum, to solve in the notebook. A question whose result is used next
must be right to go on. Wrong options are real mistakes.

## Alternatives considered

- **Only multiple choice of the result:** it does not show whether the mistake
  was removing the parentheses or calculating.
- **A new input to type the expression:** more code, and typing on a small
  phone adds load.

## Consequences

No new screen code. The step `result` repeats nothing from the two boxes: with
two or three numbers, left to right is enough.
