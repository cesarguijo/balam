# 0110. Practice for −a with a number

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 1.19 of unit 2 asks for −a − 3 with a = 3 and a = −4 (Teacher's
Guide, class 9). The one new idea is that −a hides a number: it is (−1) × a
(Example 1.21). Families may not remember what the previous screen said.

## Decision

Reuse the `substitute` template (ADR 0108). Six steps: the meaning of −a, the
number goes in, the result; then the same with a negative number, with the law
of signs as a short review.

Every screen is read from top to bottom in the same order:

1. **The data:** the same sentence, "Queremos el valor de … cuando a = …".
2. **The drawing:** the way up to here (the marked expression or the V). It
   does not repeat the data.
3. **The question:** what is needed to understand it goes with it ("−a es
   (−1) × a. ¿Cómo queda al poner el 6?").

No clue is shown before answering: on screen it came before the question and
almost gave the answer. It is shown after a mistake (`ifWrong`) on the
questions that must be right; the others show the solution.

The mistakes offered are two equal numbers that "cancel" and a negative number
without parentheses. The "opposite number" reading of −a is not used: it would
be a second rule for what the law of signs already does.

## Consequences

`slot-expression` can write text after the marked spot (`after`).
