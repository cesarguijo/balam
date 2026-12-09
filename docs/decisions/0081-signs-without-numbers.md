# 0081. The sign of a product, first without numbers

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Class 2 of lesson 3 multiplies with signs. The size of the product (4 × 2) is
old knowledge; the sign is the only new idea, above all (−) × (−) = +. Mixing
both makes the child think about two things at once.

## Decision

Exercise 1 of class 2 starts with a practice of template `signs`, with no
numbers. Somebody walks East (+) or West (−) every minute. The child taps the
side of the line where she is, after (+) or before (−). The line has no numbers:
one long arrow goes from one side to the other (it comes from the West and goes
East, or the other way round), a dot in its middle with the word "now" below
it, and the ends say West and East.

It asks only what exercise 1 needs: same signs. Nine questions, from concrete
to abstract (concreteness fading):

1. The line, twice: East and after, then West and before (must be right).
2. The bridge: "José goes West (−). Before (−) he was East (+). Which law
   explains this?" once for each story. The wrong options are the other laws.
3. Only the law: (−) × (−) = ?
4. The numbers: the first with the law as a hint, then three alone. The wrong
   options are real mistakes: the other sign, and adding instead of multiplying.

## Alternatives considered

- **Small numbers from the start (class 1 style):** the size competes with the
  sign for attention.
- **Two plain buttons, "+" and "−":** half the answers by chance, and no picture
  of where she is. The options keep the place of the line: West left, East right.
- **Telling the rule first:** it would be memorized, not understood.
- **The four cases of the table:** longer and repetitive; different signs are
  exercise 2.

## Consequences

It builds on the arrows and "before" of class 1 (ADR 0080). A new illustration, `number-line-sides`.
