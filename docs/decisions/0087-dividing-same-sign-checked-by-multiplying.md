# 0087. Dividing with the same sign, checked by multiplying

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.6 divides two numbers with the same sign: (+15) ÷ (+3),
(-15) ÷ (-3), (+18) ÷ (+6), (-18) ÷ (-6). The answers are always positive.
Class 5 (ADR 0086) just taught that dividing undoes multiplying, so no new
rule is needed: the child can check each answer by multiplying.

## Decision

A new template, `quotient`, with random numbers. Each case gives the
**signs**; the app gives two different sizes from 2 to 9 (the quotient and the
divisor), so the division is always exact and the dividend is at most 72.

Five questions, with less help little by little:

1. (+) ÷ (+), worked: "the number that times the divisor gives the dividend".
   It must be right.
2. (-) ÷ (-), with a hint about the sign of the missing number. It must be
   right.
3. (-) ÷ (-), with a hint to check by multiplying.
4. Mixed in (interleaving, Rohrer): a multiplication of two negatives.
5. (-) ÷ (-), with no help but a hint after a mistake.

The wrong options are the real mistakes: the opposite sign ("negative ÷
negative = negative") and copying the divisor. In the multiplication they are
the opposite sign and adding instead of multiplying.

## Alternatives considered

- **A new rule ("same signs give plus"):** it is true, but the child would
  memorize it. Checking by multiplying lets them find it, and reuses ADR 0086.
- **Reusing `inverse`:** it gives the multiplication and asks the division. Here
  the child only sees the division and must think of the multiplication.

## Consequences

Exercise 3.6 has its practice. Exercise 3.7 (different signs) can reuse this
template with other signs.
