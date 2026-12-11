# Exercise 2.3 (unit 2): screen plan

**Status:** built. Same model as 2.2 (ADR 0116), blocks move as in ADR 0117.

**Task:** simplify expressions with letter terms and numbers: 5a + 4 + 3a + 1,
−5x + 7 + 4x − 3, −9x − 5 + 9x − 2 and −6 − a + 5 + 2a.

**The one new idea:** a number on its own is a block of height 1. Only blocks of
the same height join, so the answer keeps a letter term and a number.

## Screens

The app gives new numbers each time; the table uses one of them. The UI text is
in Spanish. In screens 3, 5 and 6 the child moves the blocks before the options
show.

| #   | Question                              | Before answering                            | Right answer     | Distractors                       |
| --- | ------------------------------------- | ------------------------------------------- | ---------------- | --------------------------------- |
| 1   | Total area of 3 blocks of height 1?   | the blocks, with base 3 and height 1        | 3                | 4, 3x                             |
| 2   | 2x + 3: do they join?                 | one block of height x and one of height 1   | No               | 5x, 5                             |
| 3   | 3x + 2 + x + 1: what is left?         | move the blocks so each height is together  | 4x + 3           | 7x, 3x + 4                        |
| 4   | Which order puts like terms together? | the expression −5x + 4 + 3x − 1             | −5x + 3x + 4 − 1 | 5x + 3x + 4 − 1, −5x + 3x − 4 + 1 |
| 5   | −5x + 4 + 3x − 1                      | cover the potholes, one height at a time    | −2x + 3          | 2x + 3, −2x + 5                   |
| 6   | −4x − 3 + 4x − 2                      | the tall blocks cover all the tall potholes | −5               | −8x − 5, 0x + 5                   |
| 7   | 4y − 3 + 2y + 1                       | the expression alone                        | 6y − 2           | 4y, 6y − 4                        |
| 8   | −5 − a + 2 + 3a                       | the expression alone                        | 2a − 3           | 4a − 3, 2a + 7                    |

## Rules for the pictures

- At most 6 blocks of one height in a drawing, so it fits in 320 px.
  Screens 4, 7 and 8 ask without a drawing and show it in the feedback, to
  explain why; so their numbers are small too.
- The letter height is drawn taller than 1 but with no number on it, so the
  child does not read it as a value.
- The sign moves with its term when the terms change place.

## Edge cases

- The letter terms cancel: the answer is the number alone (−5, not 0x − 5).
- The numbers cancel: the answer is the letter term alone (2x, not 2x + 0).
- A coefficient of 1 or −1 is written x or −x.

## Notebook example

- −7m + 8 + 4m − 6 = −7m + 4m + 8 − 6 = −3m + 2
