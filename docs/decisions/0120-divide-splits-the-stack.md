# 0120. An expression divided by a number: split the stack

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.9 of unit 2 divides a term by a number (14x ÷ 7, 18x ÷ (−3),
(−8a) ÷ (−2), −5t ÷ 5). The typical mistakes are subtracting instead of
dividing, losing the letter or the sign, and writing the 1 in −t.

## Decision

Seven questions with the template `substitute`, the inverse of ADR 0119:

1. 6x ÷ 3: the stack of blocks, named as a whole, split into three layers.
2. Check by multiplying: 2x × 3 gives 6x again.
3. The rule with no drawing: divide the numbers, keep the letter.
4. 6x ÷ (−3): three layers and the mirror.
5. −8a ÷ (−2), with no drawing.
6. −5t ÷ 5 = −t: the 1 is not written.
7. Review: a multiplication of exercise 2.8.

The first five must be right to go on. The numbers are built from the result
and the divisor, so every division is exact.

## Alternatives considered

- **Dividing as multiplying by the inverse:** it is exercise 2.10, with
  fractions. Two ideas at once is too much load.

## Consequences

`piles-and-holes` takes `stackName`, the name of the whole pile.
