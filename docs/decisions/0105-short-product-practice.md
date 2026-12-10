# 0105. Practice for a price written without the × sign

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.14 of unit 2 asks for the total cost of n eggs at 3 lempiras each
(answer 3n, Teacher's Guide). The student already planned price × amount in 1.3,
and learned to drop the × sign in the class after it. A common mistake is
reading the letter as the object ("n eggs") instead of the number of eggs.

## Decision

Reuse the `expression` template instead of making a new one, with two options:
a `short` case (the answer is "3n"; the mistakes are "3 + n" and "n3") and
`plain` letters, without the box, which retires at exercise 1.6. The steps go
from a number of eggs, to n, to 3n, to other prices and letters, with less help
each time.

## Alternatives considered

- **A new template type:** the same logic written twice.
- **The `total` template of 1.3:** it needs two things to add.

## Consequences

A wrong option is checked by trying a number (with 2 eggs, 3 + 2 is not what is
paid). The practice shows one hint for any mistake, not one per mistake.
