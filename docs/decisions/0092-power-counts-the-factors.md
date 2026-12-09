# 0092. Writing a power: count the factors

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.10 asks to write 7 × 7, 2 × 2 × 2 and 5 × 5 × 5 as powers. The
child can mix up the base and the exponent, or count the × signs instead of
the factors. The class goal is only powers of 2 and 3.

## Decision

A new `power` template, one practice, six questions with less help little by
little. The key step is to count how many times the number appears: that
count is the exponent.

1. 4 × 4, worked: the 4 appears 2 times, so 4².
2. Another with two factors, alone.
3. Three factors, worked: the exponent is 3, "al cubo".
4. Another with three factors, alone.
5. The other way round: 5³ is 5 × 5 × 5. It checks that the child knows what
   the power means.
6. Two or three factors, no help.

The wrong options are the real mistakes: base and exponent swapped (4² → 2⁴)
and the calculated result (16). In the question that goes backwards: the base
times the exponent (5 × 3) and one factor too many.

The app picks a base from 4 to 9 (never 2 or 3, so swapping the base and the
exponent always gives another power) and 2 or 3 factors. A case can fix the
factors (`factors`) or leave them to the app.

## Alternatives considered

- **The square and the cube drawn (Example 3.20):** they explain the names
  "al cuadrado" and "al cubo", but cost a drawing and do not help to count.
  The names are said in the texts instead.
- **Negatives such as (-3)² and -3²:** they are exercise 3.11.

## Consequences

Exercise 3.10 has its practice. Powers with a negative base come with 3.11.
