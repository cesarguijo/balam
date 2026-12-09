# 0086. Dividing undoes multiplying

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Class 5 of lesson 3 (7th grade) teaches to write a multiplication as a
division. The book has only worked examples, no exercises, so ADR 0079 would
only ask to copy the example.

## Decision

The class has only a practice on the phone (`introPractice`, template
`inverse`), as class 1 does (ADR 0080). Dividing is the way back of
multiplying: from `(-3) × (+4) = -12` we get `(-12) ÷ (+4) = -3`.

Two steps, one new idea each:

1. **Complete:** the multiplication is given and the child answers the result
   of the division. The child must get it right before moving on
   (`mustBeRight`). The wrong options are the opposite sign and the divisor.
2. **Choose:** the child picks the division among three written ones. The
   wrong options are the sign slip and a division that only swaps × for ÷.

The cases go from signs `+ +` to `- -`, and from dividing by the second factor
to dividing by the first. The app gives the sizes (two different, from 2 to 9).

The sign rules of dividing are not taught here: they are class 6. The child
only sees that the quotient is the other factor, with its sign.

## Alternatives considered

- **Copy the example (ADR 0079):** no practice, and class 6 would start cold.
- **Typing the whole division:** it asks for signs, brackets and numbers at
  once. Too much for one step.
- **A number line:** the products reach 72 and do not fit.

## Consequences

- Class 5 no longer asks to copy the example. ADR 0079 still holds for
  classes without a practice.
- Exercise 3.12 (class 10) uses the same idea in the other direction.
