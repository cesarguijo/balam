# 0121. Dividing by a fraction: change by tapping

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.10 of unit 2 divides a term by a fraction (9x ÷ (−3/2), 9y ÷ 3/4).
The typical mistakes are making only one of the two changes (÷ into ×, the
fraction upside down), changing the sign in the reciprocal, not simplifying,
and doubting a result that gets bigger. The blocks of exercise 2.9 do not work
with fractions.

## Decision

Seven questions, template `divide-fraction`, the first five must be right:

1. Dividing by 4 is multiplying by 1/4: the bridge from exercise 2.9.
2. Loaves cut in halves (illustration `bread-halves`): whole first, then they
   part. With reduced motion they are already cut.
3. Change the division by tapping the operation, the sign and the fraction
   (input `invert`). The sign must not change.
4. Calculate that product.
5. The same with a negative divisor.
6. A negative one, with no help.
7. Review of exercise 2.9.

The coefficient is the top of the fraction times a number, so every result is a
whole number. No divisor is 3/2 or 3/4, which are in the task.

## Alternatives considered

- **Making `flip` also turn fractions:** it only changes + and −, and one input
  doing both would be harder to read.
- **Blocks split into fractions of a layer:** more confusing than the rule.
- **Multiple choice only:** the child would not make the two changes.

## Consequences

A new pure module, `progress/js/invert.js`, and a new input, `invert-input.js`.
It reuses the styles of the flip answer.
