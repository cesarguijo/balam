# Exercise 1.11 (8th grade, class 121): screen plan

**Status:** built, to be reviewed screen by screen. Teacher's Guide 8th grade,
unit 1, lesson 1, page 7, Example 1.11 (class `g8-c006`).

**Task:** (x + 5y)/2 + (4x − 3y)/5 and (x + 2y)/3 − (2x − y)/2.

**What is new:** the top of the fraction is a polynomial, so the number that
makes the fraction bigger multiplies **the whole top**: the bar groups like a
parenthesis. Everything else is known: m.c.m. and equivalent fractions (7th
grade), the distributive law (1.8), the minus outside (1.10) and like terms
(1.5). It is the exercise with the most elements at once so far, so the pieces
go apart first and together after (Pollock, Chandler and Sweller, 2002).
Research: `docs/investigacion.md`, «Polinomios en fracción». Logic:
`public/progress/js/polynomial-fractions.js`, which turns each problem into one
of exercise 1.10 over the m.c.m.

## Screens

The numbers are generated. The bottoms are small and have no common factor
(3 and 4, 3 and 5, 5 and 2), never a pair of the task or the guide; the result
always has two terms and cannot be simplified. The table shows one possible
try.

Two practices (ADR 0176): the pieces first, then all together.

**Práctica 1 de 2: las piezas**

| #   | Kind                  | Expression                  | Steps the pupil types               | Right answer   |
| --- | --------------------- | --------------------------- | ----------------------------------- | -------------- |
| 1   | Worked example (read) | (3a + b)/3 − (a − 2b)/4     | — (pages 1–3)                       | both over 12   |
| 2   | One piece: convert    | (2x − y)/3 over 12          | the new top                         | 8x − 4y        |
| 3   | One piece: same bottom| (4a + b)/5 − (a − b)/5      | top without parentheses · reduced   | (3a + 2b)/5    |
| 4   | Repaso                | 5(3a − b) − 2(a − 3b)       | answer only (exercise 1.10)         | 13a + b        |

**Práctica 2 de 2: todo junto**

| #   | Kind                  | Expression                  | Steps the pupil types               | Right answer   |
| --- | --------------------- | --------------------------- | ----------------------------------- | -------------- |
| 1   | Worked example (read) | (3a + b)/3 − (a − 2b)/4     | — (six pages)                       | (9a + 10b)/12  |
| 2   | Guided, addition      | (2x + y)/3 + (x − y)/4      | m.c.m. · 1st top · 2nd top · reduced| (11x + y)/12   |
| 3   | Guided, subtraction   | (2m + n)/3 − (m − n)/4      | m.c.m. · 1st top · 2nd (by −3) · reduced | (5m + 7n)/12 |
| 4   | Less help             | (2a − b)/3 − (a + b)/4      | m.c.m. · whole top · reduced        | (5a − 7b)/12   |
| 5   | In the notebook       | (2x − y)/3 − (x − y)/4      | the whole fraction: top · ↓ · bottom| (5x − y)/12    |

When a try could be simplified, the generator moves one number until it
cannot.

Every step writes in its place of a fraction (ADR 0176): the m.c.m. below
the bar, each top above with the bottom already there. The last question asks
for the whole fraction at once: the top, «Abajo ↓» and the bottom.

## Worked example: one card per step, each with its name

Named steps help to see the structure (Catrambone, *subgoal labels*). A first
card with numbers (1/3 − 1/4) was tried and dropped: pupils did not see the
link. The l.c.m. is found as in 7th grade (ADR 0141).

**From the Stitch proposal:** one step per page (`isPaged` in
`worked-steps`). The step before goes away; each page shows «Paso n de 6», the
expression as it is now with what the step looks at framed in Maya blue, and,
from page 2, a card «Lo que ya hiciste» with a numbered tag for each step
before («1 m.c.m. = 10», «2 1.ª fracción × 2»…): a pupil who arrives at page 4
sees where the expression comes from without the cards piling up. Less to read at once than the
cards piled up of 1.10. The label Stitch put at the right of «Paso n de 6»
repeats the title of the card, so it is left out.

| Page | Expression on top, marked       | Card                                                         |
| ---- | ------------------------------- | ------------------------------------------------------------ |
| 1    | both bottoms framed             | **Busca el m.c.m. de 5 y 3:** six multiples, the common marked; «El primer número que está en las dos listas es 15» |
| 2    | the first fraction framed       | **La primera fracción**, badge «15 ÷ 5 = 3»: (2x + y)/5 = 3(2x + y)/15 |
| 3    | the second fraction framed      | **La segunda fracción**, badge «15 ÷ 3 = 5»                  |
| 4    | both fractions over 15          | **Junta en una sola fracción**: one bar, the 15 does not change |
| 5    | the single fraction             | **Quita los paréntesis**: each product, then the open top    |
| 6    | the open top                    | **Reduce el numerador**: «Con x», «Con y», and the result apart |

The example's result always starts positive, like the guide's (5x + 8y)/6.
Stitch shows five multiples; six are kept, as in 7th grade (ADR 0141).

In screens 4 and 5 the `common` step shows both lists, unmarked; in 6 and 7
they appear only with the feedback of a wrong answer (the help fades).

The guide's «otra forma» (5/6 x + 4/3 y) is left out: the task does not ask for
it, and it is one more idea to hold (redundancy).

## Mistakes and their feedback

| Mistake                              | Example                   | Feedback                                                   |
| ------------------------------------ | ------------------------- | ---------------------------------------------------------- |
| Adding the bottoms (`added`)         | 3 and 4 → 7               | Los denominadores no se suman: busca el m.c.m.             |
| Times only the first term of the top | 3(2x − y) → 6x − y        | El 3 multiplica a los dos términos.                        |
| Minus only on the first term         | −3(x − y) → −3x − 3y      | El menos va con su número: menos por menos da más.         |
| Minus not on the whole top (same)    | (6a + b) − (a − b) → … − b| El − va con todo el numerador: cambia el signo de sus dos términos. |
| Unlike terms added                   | 12xy                      | Solo se juntan los de la misma letra.                      |
| Writing 1b                           | 11x + 1y                  | El 1 no se escribe: 1b es b.                               |

Dropping the bottom (as if it were an equation) cannot be typed here, since the
bottom is its own step; card 5 of the example names it.

## Notebook example

(2a + b)/2 + (a − b)/3 = (8a + b)/6 and (3x + y)/2 − (x − 2y)/5 =
(13x + 9y)/10, each in the four lines of the guide, with the two lists of
multiples and «El más pequeño: m.c.m. = 6». The bottoms 2 and 3 are never generated, so a practice
question is never the notebook example.

## Pending

- Check on a phone that the fractions of card 2 fit at 320 px.
- Check that the six multiples of card 1 fit on one line at 320 px.
- Ask Stitch to improve the fraction where the pupil types (ADR 0176).
