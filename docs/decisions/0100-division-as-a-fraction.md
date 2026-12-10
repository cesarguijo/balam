# 0100. Practice for writing a division as a fraction

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.9 of unit 2 asks to write b ÷ 3, 3 ÷ b, x ÷ y and (x + y) ÷ 4 as
fractions. Unlike the products of the exercise before, the order matters here,
and the bar of the fraction takes the place of the parentheses.

## Decision

A new template type, `fraction-form`, with one new idea at a time: what is
divided goes on top, then the opposite order, two letters, a sum over a number,
and last the second form, (1/7)m. Both correct forms never show as options of
the same question.

## Alternatives considered

- **Reuse `product`:** the options are fractions, not products.
- **Teach (1/7)m first:** it would bring two new ideas at once.

## Consequences

Division by zero is not mentioned: the book leaves it out in 7th grade, and no
hint with numbers uses zero.
