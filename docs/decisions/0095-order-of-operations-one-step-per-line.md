# 0095. Order of operations: what goes first is marked, one step per line

- **Date:** 2026-12-09
- **Status:** accepted (the marks and lines are replaced by the V, ADR 0096)

## Context

Exercise 3.13 asks to calculate (12 ÷ 3) × 4 - 2 × 6, 15 ÷ (5 - 2) + 4 × 3 and
[60 ÷ (-12)] + 5 × 3 - 16 ÷ 2. The only new idea is the order: first the
parentheses and brackets, then × and ÷, then + and -. The child already knows
every single operation. The usual mistake is going left to right:
2 + 3 × 4 = 20 instead of 14.

## Decision

A new `order` template, one practice, seven questions in three templates. The
operation that goes first is marked in amber, and the notebook grows one line
per step, as in 3.5 and 3.12.

1. 3 + 4 × 5, worked: × before +. Left to right (35) is one of the options.
2. 23 - 4 × 5: which operation goes first (two options).
3. (3 + 4) × 5, worked: the parentheses change the order.
4. (12 ÷ 3) × 5 - 4 × 2, step by step: the parentheses (4) → the two
   multiplications on the same line (20 - 8) → the subtraction (12). The three
   questions share their numbers.
5. [12 ÷ (-3)] + 5 × 6 - 8 ÷ 2, the whole result with a hint: brackets and a
   negative number.

In each step the child chooses only the result of what is marked, not the
whole next line: three long lines are hard to read at 320 px. In step 2 of
question 4 the "result" is the short line 20 - 8, because two operations of the
same level go on the same line, as in the book.

The app gives five sizes from 2 to 6. In 23 - 4 × 5 the first number is made
big enough to stay above zero, and in question 4 the second product is never
bigger than the first.

## Alternatives considered

- **Choosing the whole next line:** it is the form of the notebook, but three
  long options cost too much reading.
- **"× and ÷ left to right":** no exercise of the book has × and ÷ next to each
  other without parentheses. It is taught when one needs it.

## Consequences

Exercise 3.13 has its practice. Next: 3.14.
