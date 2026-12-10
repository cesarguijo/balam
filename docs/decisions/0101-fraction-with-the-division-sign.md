# 0101. Practice for writing a fraction with the ÷ sign

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.10 of unit 2 is the way back from exercise 1.9: y/5, 2/x,
(x + y)/2 and (a − b)/5 are written with ÷. The real danger is losing the
parentheses: x + y ÷ 2 is not (x + y) ÷ 2.

## Decision

A new template type, `division-form`, with one new idea per case: what is on
top is written first, then a number on top, then a sum (parentheses appear),
and last a difference with less help.

## Alternatives considered

- **A "reverse" flag in `fraction-form`:** the code would have to be read twice,
  once for each direction.

## Consequences

Hints with numbers use a denominator of 2 or more and a first term that is not
zero, so the two options never give the same result.
