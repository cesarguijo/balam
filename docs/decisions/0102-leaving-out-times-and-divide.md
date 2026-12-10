# 0102. Practice for leaving out × and ÷ together

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.11 of unit 2 mixes the rules of 1.6 and 1.9 in one expression. The
new idea is that + and − split it in parts that change on their own. The real
mistake is dividing everything.

## Decision

A new template type, `mixed-form`, with three cases: a sum (with a numeric
check after a mistake), a difference where the number goes before the letter,
and one with no help. The book has two items and there is no third idea.

## Alternatives considered

- **Combining `product` and `fraction-form`:** the options need both parts at
  once, and the code would jump between two templates.

## Consequences

The divisor is 2 or more and the number that multiplies is not 1, so no other
rule gets mixed in.
