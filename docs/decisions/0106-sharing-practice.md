# 0106. Practice for sharing in equal parts

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.15 of unit 2 shares n lempiras among 20 children (answer n ÷ 20,
Teacher's Guide). It follows 1.14, where the order of a product did not matter;
in a division it does.

## Decision

A small template type, `share`, with the same path as 1.14: a number, then n,
then the fraction, then other letters with less help. The main mistake offered
is the swapped order, 20 ÷ n. The step where n appears stays until it is right,
and a mistake asks to try 100 lempiras. Amounts are exact multiples, so the
student thinks about the operation and not the calculation.

## Alternatives considered

- **Adding it to `expression`:** other mistakes and a fraction as answer.
- **Adding it to `division-form`:** that one translates a written fraction, it
  does not start from a problem.

## Consequences

One more template type to maintain, short and used by one exercise.
