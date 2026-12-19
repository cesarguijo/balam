# Exercise 1.10 (8th grade, class 121): screen plan

**Status:** built, to be reviewed screen by screen. Teacher's Guide 8th grade,
unit 1, lesson 1, page 6, Example 1.10 (class `g8-c006`).

**Task:** 4(a + b) + 2(2a + b), 2(3x − y) + 3(x + 2y),
6(4x + y) − 7(x − 2y), 3(5a − b) − 2(2a − 2b).

**What is new:** nothing but having it all together: exercise 1.8 on each
parenthesis, then reducing like terms (1.5). The pieces go apart first and
together after (Pollock, Chandler and Sweller, 2002). The help is mostly on
the second parenthesis, where the sign errors are (Ayres, 2001). Research:
`docs/investigacion.md`, «Dos paréntesis y reducir». Logic:
`public/progress/js/polynomial-combinations.js`.

## Screens

The numbers are generated; no pair of numbers outside is one of the task's, and
no letter cancels out. The table shows one possible try.

| #   | Kind                  | Expression              | Steps the pupil types       | Right answer |
| --- | --------------------- | ----------------------- | --------------------------- | ------------ |
| 1   | Worked example (read) | 2(−5a + b) − 4(2a − 3b) | — (four cards)              | −18a + 14b   |
| 2   | Guided, addition      | 3(2a + b) + 4(3a + 2b)  | 1st · 2nd · reduced         | 18a + 11b    |
| 3   | Guided, subtraction   | 5(3x + 2y) − 3(x − 2y)  | 1st · 2nd (by −3) · reduced | 12x + 16y    |
| 4   | Less help             | 4(−3m + 2n) − 2(3m − n) | all four terms · reduced    | −18m + 10n   |
| 5   | Alone                 | 5(3a − b) − 2(a − 3b)   | answer only                 | 13a + b      |
| 6   | Repaso                | (9x − 12y) ÷ (−3)       | answer only (exercise 1.9)  | −3x + 4y     |

## Worked example: one card per line

1. The first parenthesis is removed; only its terms are marked.
2. The second one, with «el − va con el 4: se multiplica por −4».
3. Like terms together: one kind in a solid box, the other in a dashed one
   (`.worked-steps__like--second`), so no new colour gets a meaning.
4. The reduced result.

**From the Stitch proposal:** cards 1 and 2 show each multiplication, cards 3
and 4 say «Con a» and «Con b», and the card being read is framed in Maya blue
(`isFocus`).

## Mistakes and their feedback

| Mistake                      | Example (screen 3)  | Feedback                                           |
| ---------------------------- | ------------------- | -------------------------------------------------- |
| Negative times only one term | −3x − 6y            | El menos va con su número: menos por menos da más. |
| Unlike terms added           | 28xy                | Solo se juntan los de la misma letra.              |
| Stopped before reducing      | 15x + 10y − 3x + 6y | Todavía hay semejantes: júntalos.                  |
| Sign lost when moving a term | 18x + 16y           | Suma o resta los números de la misma letra.        |
| Writing 1b                   | 13a + 1b            | El 1 no se escribe: 1b es b.                       |

## Notebook example

5(2m + n) + 2(m + 3n) = 12m + 11n, and
3(4a − b) − 4(a − 2b) = 8a + 5b, both in four lines.

## Pending

- Check on a phone that the four cards of the example fit at 320 px.
- Ask Stitch for card 3 if the two kinds of box are not told apart at a glance.
