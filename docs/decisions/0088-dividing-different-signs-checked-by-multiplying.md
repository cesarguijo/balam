# 0088. Dividing with different signs, checked by multiplying

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.7 divides two numbers with different signs: (+15) ÷ (-3),
(-15) ÷ (+3), (+18) ÷ (-6), (-18) ÷ (+6). The answers are always negative.
ADR 0087 built a `quotient` template for the same signs. The idea is the same:
dividing undoes multiplying, so the child can check the answer.

## Decision

No new code: the `quotient` template of ADR 0087, with other signs in each case.

Five questions, with less help little by little:

1. (+) ÷ (-), worked. It must be right.
2. (-) ÷ (+), with a hint about the sign of the missing number. It must be
   right.
3. (+) ÷ (-), with a hint to check by multiplying.
4. Mixed in (interleaving, Rohrer): a multiplication of different signs.
5. (-) ÷ (+), with no help but a hint after a mistake.

The wrong options are the same real mistakes: the opposite sign (a positive
answer) and copying the divisor.

## Alternatives considered

- **A new rule ("different signs give minus"):** true, but it would be
  memorized. Checking by multiplying lets the child find it.
- **A new template:** not needed; the signs are data of each case.

## Consequences

Exercise 3.7 has its practice. Exercises 3.8 and 3.9 are next.
