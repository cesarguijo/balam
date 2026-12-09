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

A new `reference` template with **two practices** (the exercise has `part: 1`
and `part: 2`). The first teaches only the sign of one grade; the second
sums.

**Practice 1: the sign of one grade** (one bar each)

1. Worked: "You pass with 70%. A student has 64%. 6 points are missing." The
   answer is -6. The 70 is like sea level: below is negative, above is
   positive.
2. A grade over 70: is it positive? The hint asks "does it lack or exceed?".
3. The edge, said out loud: a student with 70% lacks nothing and exceeds
   nothing, so it is 0.
4. A grade under 70, without the worked help.
5. The other way around: "-4 compared with 70", which grade? The grades are
   left off the bars until the child answers, so the drawing does not give it
   away.
6. No help, a grade over 70.

The wrong options are the real mistakes in every question: the sign changed,
the number without its sign (6) and the grade itself (64).

**Practice 2: did the student pass?**

1. Worked, two grades (68% and 72%): "If a student has 68% and 72% and passes
   with an average of 70%, did they pass?" Nothing else is written; the
   explanation (-2 + 2 = 0) comes after the answer.
2. One grade as a difference, still with two grades.
3. The sum of the differences, now with four grades (the book's number).
4. The edge, said out loud: a sum of 0 is exactly the minimum, and the
   minimum passes.
5. A negative sum: the student does not pass.
6. No help, a sum of 0.

**Words.** Never "se pasa": it means both "passes" and "exceeds". We say
"aprueba con" for the minimum and "le sobran" for what is over. The
differences are written in **points**, as a number alone (-6, +6), like the
bars; "-6%" could be read as "6% of something".

The bars are shown in every question.

## Alternatives considered

- **The usual average ((64 + 80 + 70 + 66) ÷ 4):** belongs to another unit,
  and two methods at once double the load.
- **Only signed numbers, no bars:** simpler, but the bars show at a glance
  how what is over covers what is missing.
- **Start with the sum, in a single practice:** it asks for two ideas at once
  (the sign and the sum). Two practices give the sign its own place first.

## Consequences

Exercise 3.15 has its two practices. The bar drawing around a reference
line is new and can serve other "compare with a reference" problems
(Ejemplo 3.26, the elevator).
