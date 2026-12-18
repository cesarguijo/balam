# Exercise 1.8 (8th grade, class 120): screen plan

**Status:** built, being reviewed screen by screen. Teacher's Guide
8th grade, unit 1, lesson 1, class 5/8, page 6.

**Task:** 7(5x + 4y), −4(2a − 3b), (12x − 16y) × (−¼), (14a − 7b) × (−⅐).

**What is new:** two different letters, and a negative fraction as the factor
(12x × (−¼) = −3x: the coefficient is divided by 4). The rest was class 47 of
7th grade (g7-c047): the number multiplies both terms, and the minus goes with
its number. Research: `docs/investigacion.md`, «Polinomio por un número».

## Screens

The app gives new numbers each time; the table uses one of them. Numbers avoid
the task's (7, 5, 4; −4, 2, 3; 12, 16, ¼; 14, 7, ⅐).

| #   | Kind                  | Expression     | Steps the pupil types                        | Right answer |
| --- | --------------------- | -------------- | -------------------------------------------- | ------------ |
| 1   | Worked example (read) | 3(4m + 5n)     | — (Siguiente: 3 × 4m, then 3 × 5n, then all) | 12m + 15n    |
| 2   | Guided, positive      | 6(2x + 3y)     | 6 × 2x · 6 × 3y · full answer                | 12x + 18y    |
| 3   | Guided, negative      | −5(3a − 2b)    | (−5) × 3a · (−5) × (−2b) · full answer       | −15a + 10b   |
| 4   | Guided, fraction      | (15x − 9y) × (−⅓) | 15x × (−⅓) · (−9y) × (−⅓) · full answer   | −5x + 3y     |
| 5   | Alone                 | (8m + 6n) × (−2) | full answer only                           | −16m − 12n   |
| 6   | Repaso                | (4a + 3b) − (a − 2b) | full answer only (exercise 1.6)        | 3a + 5b      |

- Screen 1 says why in one line, with the image of 7th grade: «3(4m + 5n) son
  tres copias de (4m + 5n)».
- Screens 2–4 ask each multiplication on its own line and keep it visible
  (Ayres: the second one is where the sign is lost). The help fades: screen 5
  has no steps, and no hint before answering (ADR 0174).
- Screen 6 mixes in the earlier topic, with the label «Repaso:» only.

## Mistakes and their feedback (one line, says why)

| Mistake                       | Example            | Feedback                                                  |
| ----------------------------- | ------------------ | --------------------------------------------------------- |
| Only the first term           | 35x + 4y           | El número multiplica a los dos términos, también a 4y.    |
| Added instead of multiplied   | 7 × 5x → 12x       | Es multiplicación: 7 × 5 = 35.                            |
| Lost the sign                 | (−4) × (−3b) → −12b | El menos va con su número: (−4) × (−3) = +12.            |
| Multiplied by the denominator | 12x × (−¼) → −48x  | Por ¼ es dividir entre 4: 12 ÷ 4 = 3.                     |
| Wrong letter                  | 35y                | La letra no cambia: copia la del término.                 |

## Edge cases

- A coefficient of 1 is written b, not 1b: (14a − 7b) × (−⅐) = −2a + b. Accept
  «b», and if the pupil types «1b», say that 1b is written b.
- The answer starts with a negative term: −3x + 4y (no leading +).
- A fraction factor only with coefficients that divide exactly (the guide's
  choice).
- The factor can be on the left, 5(…), or on the right, (…) × (−3), as in the
  book.

## Notebook example

4(3m − 2n) = 4 × 3m + 4 × (−2n) = 12m − 8n (not one of the task).

## Screen 1: chosen design (Stitch)

**Order (asked by the teacher, to lower the load):** each solved example comes
right before its own practice, seven screens: whole-number example, positive,
negative, fraction example, fraction, alone, review. The table above is the
first plan.

The teacher chose Stitch's version with arrows: a «Paso n de 3» chip, an arrow
from the number to the term it multiplies, both boxed, and one row for each step
and for the result. Each row appears only with its step (Stitch showed the
next ones with «?»; the teacher preferred them hidden). Drawing: `distribution`
in `illustration.js`.

Fraction example: the note says «se multiplica por el número de arriba y se
divide entre el de abajo», and the current row shows both operations and the
sign rule (asked by the teacher).
