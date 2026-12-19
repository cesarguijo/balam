# 0176. Exercise 1.11 in two practices, the last answer from the notebook

- **Date:** 2026-12-18
- **Status:** accepted

## Context

Exercise 1.11 of 8th grade (polynomials over numbers, class `g8-c006`) has the
most elements at once so far: l.c.m., equivalent fractions, the distributive
law, the minus outside and like terms. Its practice had grown to eight
questions in one go: a worked example, two pieces alone, four problems with
less and less help and a review.

Two things the teacher saw:

- Eight questions are too many for one sitting: the pupils' working memory is
  short, and the last questions get the least attention.
- In the whole practice the pupil never wrote a complete answer: the steps
  asked for the denominator and the tops apart. Those steps are help, and the
  help must fade until the pupil does it alone (Renkl; ADR 0174).

## Decision

The practice is split in two, each with its own worked example:

1. **Las piezas:** the example up to both fractions over the l.c.m. (pages
   1–3), one fraction made bigger, two fractions with the same bottom, and the
   review of 1.10.
2. **Todo junto:** the whole example (six pages), an addition and a
   subtraction step by step, one with less help, and the last one solved in
   the notebook: «Resuélvelo en tu cuaderno y escribe la respuesta».

**Every step writes in its place of a fraction.** The m.c.m. is typed below
the bar, each top above it with the bottom already there, and the second top
after the first one. The pupil sees the fraction being built, so the last
question is no jump: it asks for the whole fraction in one step (`whole`):
the top, the key «Abajo ↓» and the bottom. Its feedback says which part is
wrong. Stitch may still improve how it looks.

## Alternatives considered

- **One practice of eight:** too long; the pieces and the whole compete for
  the same sitting.
- **Typing every step of the last problem on the phone:** the notebook is
  where the homework and the exam are done, and a pencil costs less than the
  keys of a phone. The phone only checks the result.

## Consequences

- Each practice has at most five questions and one new idea: the pieces, then
  putting them together (Pollock, Chandler and Sweller, 2002).
- The last question looks like the task, so what is practised is what is
  asked.
- `guided-steps` draws a step with `fraction` as a fraction with the place
  being typed marked (`writeFraction`); an empty place is dashed.
