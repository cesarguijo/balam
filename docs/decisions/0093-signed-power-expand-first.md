# 0093. Powers with a negative base: expand first

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.11 asks to calculate (-8)², -8², 5³ and (-5)³. The only new idea
is the base: with parentheses the sign is part of the base, (-8)² = (-8) × (-8);
without them the exponent is only for the number, -8² = -(8 × 8). The child
already knows how to expand a power (3.10) and the rule of signs.

## Decision

A new `signed-power` template, one practice, six questions. The child first
writes the power as a multiplication (choosing among options), so the number
of negative factors is visible. The result is shown in the feedback.

1. 4³, worked: expand it.
2. Another positive power: calculate it.
3. (-3)³, worked: with parentheses the sign is repeated with the number.
4. (-4)², alone: two negative factors give a positive result.
5. -3², worked: without parentheses the minus stays outside, -(3 × 3).
   It follows question 4 so only the parentheses change.
6. No help: calculate; the app chooses with or without parentheses.

The sizes are 3, 4, 6 and 7: not 2 (2 × 2 = 2², so base times exponent would
equal the result) and not 5 or 8 (the numbers of the task). The wrong options
are the real mistakes: the sign misplaced and base times exponent.
The notebook example is (-2)⁴, a number that is not in the task.

## Alternatives considered

- **Ask only for the result:** the child can guess the sign without seeing
  why. Writing the expansion makes the rule visible.
- **A rule to memorize ("even exponent, positive"):** it does not explain
  -3², which has an even exponent and a negative result.

## Consequences

Exercise 3.11 has its practice. Next: 3.12.
