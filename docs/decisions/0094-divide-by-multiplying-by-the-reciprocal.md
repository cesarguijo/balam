# 0094. Dividing by a fraction: multiply by the reciprocal, all on top

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.12 asks to turn a chain into a multiplication and calculate:
(-3) ÷ (-2/5) × 4 = 30 and 6 × (-10) ÷ 2/3 = -90. Two ideas are new: a whole
number times a fraction ((-3) × (-5/2) is not obvious: it is × 5 and ÷ 2), and
turning ÷ into × the reciprocal inside a chain. The child knows the reciprocal
(3.9) and a product of three numbers, two at a time (3.5, ADR 0085). The
rule of signs for three numbers was never taught as such.

## Decision

A new `divide-chain` template, one practice, six questions in three
templates:

1. A whole number times a fraction, worked: 4 × 5/2 → 4 × 5 = 20 → 20 ÷ 2 = 10.
2. Dividing becomes multiplying by the reciprocal, worked, without signs.
3. The same with signs: the reciprocal of a negative stays negative.
4. The **sign** of that operation, with the rule "two negatives give a
   positive, one negative gives a negative" (it is shorter than going two at a
   time, and the book's exercises have one or two negatives).
5. The **value** without sign: everything on top is multiplied and the
   result is divided at the end.
6. No help: the whole result, with sign.

Questions 3–5 share their numbers (`sameNumbers`): one operation, three steps.
The notebook grows one line per step, as in 3.5.

What changes is marked, as in the subtraction: the ÷ that becomes × in amber
(the operation) and the fraction that turns into its reciprocal in blue (the
number). They show in the explanation of question 2, in the "Correcto" messages
of questions 2 and 3, and in the notebook lines. Nothing else is marked.

The rule is "multiply everything on top, divide at the end". It always works;
dividing first only works when the division is exact, and the number to divide
may be far away in the chain (the 4 in (-3) × (-5/2) × 4). The sign and the value
go apart so each step brings one thing.

The app gives a number (2 to 6), a multiplier (1 to 3) and a fraction with top 2
or 3 and bottom 3, 5 or 7. The last number is top × multiplier, so the division
is exact, as in the book. The wrong options are the real mistakes: not turning
the fraction, changing its sign, and forgetting to divide.

## Alternatives considered

- **Divide first (6 ÷ 3 = 2, then 2 × 2):** smaller numbers, but it needs
  finding the right number in the chain. It can be taught later as a shortcut.
- **Two at a time with fractions in the middle:** (-3) × (-5/2) = 15/2 is a
  new idea (a fraction times a whole number) and the half result is hard.

## Consequences

Exercise 3.12 has its practice. When no number divides exactly (4 × 3/5) the
result is a fraction; no exercise needs it yet. Next: 3.13.
