# Exercise 1.9 (8th grade, class 120): screen plan

**Status:** built, to be reviewed screen by screen. Teacher's Guide 8th grade,
unit 1, lesson 1, class 5/8, page 6.

**Task:** (−8x + 6y) ÷ 2, (5a − 15b) ÷ (−5), (12x − 9y) ÷ 3/2.

**What is new:** one step, changing ÷ n into × 1/n (and with a fraction,
flipping it: ÷ 3/2 → × 2/3). The rest is exercise 1.8. One method only, the
reciprocal, as the guide; the «otra forma» (a fraction bar) is not taught here
because it invites illegal cancelling. Research: `docs/investigacion.md`,
«Polinomio entre un número». Logic: `public/progress/js/polynomial-divisions.js`.

## Screens

Same order as 1.8: each solved example right before its own practice. Divisors
avoid the task's (2, −5, 3/2); every division is exact.

| #   | Kind                  | Expression          | Steps the pupil types              | Right answer |
| --- | --------------------- | ------------------- | ---------------------------------- | ------------ |
| 1   | Worked example (read) | (9m + 6n) ÷ 3       | — (drawn as (9m + 6n) × ⅓)         | 3m + 2n      |
| 2   | Guided, positive      | (−12x + 8y) ÷ 4     | −12x × ¼ · 8y × ¼ · full answer    | −3x + 2y     |
| 3   | Guided, negative      | (3a − 9b) ÷ (−3)    | 3a × (−⅓) · (−9b) × (−⅓) · full    | −a + 3b      |
| 4   | Worked example, frac. | (8x − 6y) ÷ 2/3     | — (drawn as (8x − 6y) × 3/2)       | 12x − 9y     |
| 5   | Guided, fraction      | (9m − 6n) ÷ 3/4     | 9m × 4/3 · (−6n) × 4/3 · full      | 12m − 8n     |
| 6   | Alone                 | (−12a − 8b) ÷ (−4)  | full answer only                   | 3a + 2b      |
| 7   | Repaso                | −3(2x − 4y)         | full answer only (exercise 1.8)    | −6x + 12y    |

- The keypad has no fractions, so the reciprocal is **given** in the prompt of
  screens 2, 3 and 5 («Dividir entre 4 es multiplicar por ¼») and the pupil
  types each product. Screen 6 has no help (ADR 0174). Asking the pupil to type
  the reciprocal would need fraction keys: a decision for later.
- The worked examples reuse the `distribution` drawing of 1.8, now with a
  positive fraction (`sign: ''`) and any top number (`top`).

## Mistakes and their feedback

| Mistake                     | Example                | Feedback                                        |
| --------------------------- | ---------------------- | ----------------------------------------------- |
| Only the first term divided | −4x + 6y               | Se dividen los dos términos.                    |
| Fraction not flipped        | 12x × 3/2              | Multiplica por 2 y divide entre 3: se voltea.   |
| Sign lost with a negative   | (5a − 15b) ÷ (−5) → a − 3b | Signos diferentes: da menos. El signo se queda. |
| −1a                         | −1a                    | El 1 no se escribe: −1a es −a.                  |

## Notebook example

(9m − 6n) ÷ 3 = (9m − 6n) × ⅓ = 9m × ⅓ + (−6n) × ⅓ = 3m − 2n, and
(8a − 4b) ÷ 4/3 = (8a − 4b) × ¾ = 6a − 3b.

## Pending

- Ask Stitch for the worked example if the reused drawing does not convince
  (the reciprocal line could stand out more, ADR 0130).
