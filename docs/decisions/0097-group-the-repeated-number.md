# 0097. The distributive property: group the number that repeats

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.14 asks to calculate with the distributive property:
5 × 2 + 5 × 3, 8 × 4 - 3 × 4, 1.8 × 10 + 1.2 × 10 and 2.5 × 6 + 0.5 × 6. The
book asks only one direction: grouping (a × b + a × c = a × (b + c)), not
spreading. Grouping helps because the decimals add up to a whole number.

## Decision

A new `group` template, one practice, six questions:

1. Worked, with dots: 3 rows of 5 and 3 rows of 2 are 3 rows of 7, so
   3 × 5 + 3 × 2 = 3 × (5 + 2). The two groups are drawn apart in two colors;
   answered, they are drawn together.
2. Which number repeats.
3. How to group it, alone.
4. The repeated number at the end, with a subtraction: (5 - 2) × 3.
5. Decimals: 4.8 × 3 + 0.2 × 3, whose parentheses give 5.
6. No help: the value.

The repeated number is marked in blue every time. It is at the front and at
the end, so the child does not learn "the first number goes out" (see ADR
0096). Once grouped, the value is shown with the V of 3.13: first the
parentheses, then the multiplication.

The wrong options are the real mistakes: the parentheses forgotten
(3 × 5 + 2), the sign changed ((5 + 2) × 3) and, in the first question, the
number that does not repeat.

The app gives the repeated number (2 to 6) and two others, all different, the
second smaller and the two adding up to 8 at most, so the dots fit. With
decimals, they become 4.8 and 0.2 when the others are 5 and 2.

## Alternatives considered

- **Only words ("3 bags of 5 and 3 bags of 2"):** shorter, but the dots show
  the why at a glance, and the drawing already existed.
- **Spreading too (a × (b + c) = a × b + a × c):** the exercise does not ask
  it.

## Consequences

Exercise 3.14 has its practice. The dot drawing can draw two groups. Next:
3.15.
