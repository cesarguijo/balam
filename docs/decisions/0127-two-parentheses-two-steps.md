# 0127. Two parentheses: open both, then join like terms

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.16 of unit 2, lesson 2, adds or subtracts two products. The pupil
already knows both steps: opening a parenthesis and joining like terms. What is
new is chaining them. The typical mistakes are the signs after a minus, the
hidden one in `−(x + 1)`, and the numbers that cancel.

## Decision

Seven questions with the template `substitute`; the first five must be right:

1. The parentheses are given open; the pupil only joins like terms.
2. Only the first step: open both, all plus.
3. Both steps, all plus.
4. A minus before the second number (item d).
5. The hidden one (item c).
6. The numbers cancel (item b).
7. Review of exercise 2.15.

No drawing: with abstract expressions the blocks no longer help (see ADR 0126).

## Alternatives considered

- **Both steps from the first question:** two new things at once for the memory.

## Consequences

The expression may break only between the two parentheses on a narrow screen.
