# 0072. The subtraction rule for any signs, without arrows

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.8 subtracts with any signs. The child already saw why in 2.7
(ADR 0071); the goal now is to abstract the rule.

## Decision

Six questions, no arrows: rewrite three subtractions with different signs,
compare them to say what changed, then calculate two. Only the comparison must
be right to go on; the others come back at the end with other numbers.

## Alternatives considered

- **Arrows again, as in 2.7:** more help than the child needs now.

## Consequences

A new `subtract` template. A wrong option is always a common mistake: changing
every sign, or not changing any.

Exercise 2.9 uses the same template with a zero: the same number before and
after it, to see that the order matters.
