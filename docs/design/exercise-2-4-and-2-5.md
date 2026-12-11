# Exercises 2.4 and 2.5 (unit 2): screen plan

**Status:** planned. Same model as 2.2 and 2.3 (ADR 0116), blocks move as in
ADR 0117, the mirror as in ADR 0118.

**Tasks:**

- 2.4: remove a parenthesis with + in front, then combine:
  2x + (3 − x) and 6y − 2 + (−4y − 2).
- 2.5: remove a parenthesis with − in front, then combine:
  4x − (x − 1) and 6y − (−5y + 2).

**The one new idea:** the terms inside the parenthesis go in a tray. With + the
tray is emptied as it is. With − the street becomes a mirror, the whole tray is
reflected, and only the reflection is used.

The two exercises are designed together: 2.5 repeats the steps of 2.4, so the
only difference the pupil sees is the mirror.

## Screens

The app gives new numbers each time; the tables use one of them. The UI text is
in Spanish. "Move" means the child moves the blocks before the options show.

### 2.4: + ( )

| #   | Question                                | Before answering                                     | Right answer  | Distractors              |
| --- | --------------------------------------- | ---------------------------------------------------- | ------------- | ------------------------ |
| 1   | 3x + (2 − x): how does it look without the parenthesis? | the tray, emptied onto the street as it is | 3x + 2 − x | 3x − 2 + x, 3x + 2 + x |
| 2   | 3x + (2 − x)                            | move: cover the potholes, one height at a time       | 2x + 2        | 4x + 2, 2x − 2           |
| 3   | 5y − 1 + (−2y − 3)                      | move: the tray has only potholes                     | 3y − 4        | 7y − 4, 3y + 2           |
| 4   | 4a + (1 − 3a)                           | the expression alone                                 | a + 1         | 7a + 1, −a + 1           |
| 5   | 5y − 2 + (−3y − 1)                      | the expression alone                                 | 2y − 3        | 8y − 3, 2y − 1           |

### 2.5: − ( )

| #   | Question                                | Before answering                                     | Right answer  | Distractors              |
| --- | --------------------------------------- | ---------------------------------------------------- | ------------- | ------------------------ |
| 1   | −(x − 1): what does the reflection say? | the tray, the mirror, the ghost and the reflection   | −x + 1        | −x − 1, x − 1            |
| 2   | 4x − (x − 1)                            | move: only the reflection moves                      | 3x + 1        | 3x − 1, 5x + 1           |
| 3   | 3y − (−2y + 1)                          | move: the pothole in the tray becomes a block        | 5y − 1        | 5y + 1, y + 1            |
| 4   | 5a − (2a − 3): how does it look without the parenthesis? | the expression alone        | 5a − 2a + 3   | 5a − 2a − 3, 5a + 2a − 3 |
| 5   | 2x − (x + 4)                            | the expression alone                                 | x − 4         | x + 4, 3x − 4            |
| 6   | Repaso: 3a + (a − 2)                    | the expression alone                                 | 4a − 2        | 4a + 2, 2a + 2           |
| 7   | 2y − (2y − 3)                           | the expression alone                                 | 3             | −3, 4y − 3               |

## Why this order

- 2.4 screen 1 and 2.5 screen 1 only ask to remove the parenthesis, so the
  pupil sees one step at a time: first remove, then combine.
- 2.5 screen 4 asks the same step without a drawing; the feedback shows the
  mirror to explain why.
- 2.5 screen 6 is a + parenthesis in the middle of the − ones, so the pupil
  has to look at the sign and not use the mirror every time (Rohrer).

## Distractors

Each distractor is a typical mistake, built from the generated numbers:

- **Only the first sign changes** (2.5): 4x − x − 1, so 3x − 1.
- **No mirror** (2.5): 3y − 2y + 1, so y + 1.
- **Mirror where there is none** (2.4 and the review): 3a − a + 2.
- **Sign of the letter term lost** when combining: 4a + 3a, so 7a + 1.

## Rules for the pictures

- At most 6 blocks of one height in the whole drawing, and at most 3 in the
  tray, so the street and the tray fit in 320 px. Screens without a drawing
  use small numbers too, because the feedback shows it.
- The tray sits after the terms outside it, in the order of the expression.
- The mirror shows only with − in front. The ghost is dashed and grey, the
  reflection is solid and in colour, with its expression under it.
- Ghost pieces cannot be moved.
- The sign moves with its term, as in 2.3.

## Edge cases

- The letter terms cancel: the answer is the number alone (3, not 0y + 3).
- The numbers cancel: the answer is the letter term alone (2x, not 2x + 0).
- A coefficient of 1 or −1 is written x or −x, also in the reflection.
- The first term in the tray is negative (−5y + 2): its reflection is a block,
  written 5y, without a + sign at the start of the tray.
- The tray has only potholes or only blocks: all of them are reflected.

## Notebook example

- 2.4: 3a + (5a − 2) = 3a + 5a − 2 = 8a − 2 (Example 2.5)
- 2.5: 3a − (5a − 2) = 3a − 5a + 2 = −2a + 2 (Example 2.6)
