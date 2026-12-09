# 0098. Compare with a reference: what is over covers what is missing

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.15 asks whether a student with 64%, 80%, 70% and 66% passes, when
the minimum average is 70%. The book (Ejemplo 3.26 and the teacher guide)
does not compute the average: it takes 70 as the reference, writes each grade
as a difference (-6, +10, 0, -4) and adds them. The sign of the sum answers
the question: 0 or more passes, less than 0 does not.

## Decision

A new `reference` template, one practice, six questions:

1. Worked, with bars: a line at 70 and one bar per grade, above (over) or
   below (missing) the line, with its signed difference. The +10 covers the
   -6 and the -4; the sum is 0, so the student passes.
2. One grade as a difference: 64 compared with 70 is -6.
3. The sum of the differences.
4. What the sign means, said explicitly: the sum is 0, so the average is
   exactly the minimum, and the minimum passes.
5. A case whose sum is negative: the student does not pass.
6. No help: four new grades, did the student pass?

The bars are shown in every question. The edge case (sum 0) is always said
explicitly.

The wrong options are the real mistakes: the sign forgotten (6 instead of
-6), and "0 means nothing, so the student does not pass".

## Alternatives considered

- **The usual average ((64 + 80 + 70 + 66) ÷ 4):** belongs to another unit,
  and two methods at once double the load.
- **Only signed numbers, no bars:** simpler, but the bars show at a glance
  how what is over covers what is missing.

## Consequences

Exercise 3.15 has its practice design. The bar drawing around a reference
line is new and can serve other "compare with a reference" problems
(Ejemplo 3.26, the elevator).
