# 0131. Practice for x on both sides: the same five steps as 1.9

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 1.10 of unit 3 (`6x = −2x + 8`) is the first with x on both sides. In
1.9 the pupil moves the loose number; here the term to move has x, and the 1.9
hint ("el número suelto") would be false. The research is in
[investigacion.md](../investigacion.md) ("Ecuaciones con x en los dos lados").

## Decision

- A new template type, `transposition-x`, for `ax = bx + c`. It keeps the five
  steps of 1.9 (term, arrives, join, x, check), so the only new thing is moving
  a term with x.
- The first hint says the class rule: x to the left, numbers to the right. The
  term to move is outlined in the equation (ADR 0130, rule 2).
- The wrong options are the typical mistakes: sign not changed, loose number
  moved instead, joining with the wrong operation, `x²`, lost minus.
- Numbers: `a − b` is never 0, 1 or −1 (never written `1x`), the solution is a
  whole number, and no number of the task or the example appears.
- The notebook example puts both cases side by side with the same term marked.

## Alternatives considered

- **Dose positive coefficients first, negative later:** helps with the minus
  sign, but needs the question number in the generator. Left out until the
  practice shows pupils fail on the negative case (YAGNI).
- **A wrong-example screen at the end** (Booth et al., 2013): promising, but a
  new kind of screen; the wrong options already show the errors.

## Consequences

- `fillTranspositionXTemplate` is pure and tested in
  `tests/progress/transposition-x-practice.test.js`.
- The seed has a child ready for 1.10: `practice-u3-1-10`.
