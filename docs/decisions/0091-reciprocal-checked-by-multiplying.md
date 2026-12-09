# 0091. The reciprocal, checked by multiplying to get 1

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.9 asks for the reciprocal of 3/10, 1/9, 7, -4/3, -1/4 and -6. The
child could memorize "turn it over" without knowing why. And two mistakes are
common: confusing the reciprocal with the opposite (-4/3 → +3/4) and not
seeing that a whole number is a fraction over 1.

## Decision

A new `reciprocal` template, one practice, six questions with less help little
by little. Every answer is checked by multiplying: the reciprocal is the number
that, times the given one, makes 1 (as ADR 0088 checks a division).

1. 3/10, worked: the definition and the check.
2. 2/5, alone.
3. A whole number (7): it hides a 1 below, 7 = 7/1.
4. 1/9: turned it is 9/1, written as 9.
5. -4/3: the sign stays, because (−) × (−) = +1.
6. -6, with no help: a whole number and a sign together.

The wrong options are the real mistakes: the fraction not turned, and the
opposite (the sign changed instead of turning).

The app picks one pair of numbers, 2 to 9 with nothing to simplify. Each case
says (`kind`) if it uses only the top (whole) or only the bottom (unit), so the
generator stays the same for every case.

## Alternatives considered

- **A rule to memorize ("flip it"):** true, but the check by multiplying lets
  the child find out why.
- **One generator per kind of case:** more code; `kind` in the data is simpler.

## Consequences

Exercise 3.9 has its practice. 1/1 is its own reciprocal, so the generator
never uses a 1.
