# 0166. Class 76 practice as a first proof: every step says why

- **Date:** 2026-12-17
- **Status:** accepted; changes the 1.3–1.5 rows of ADR 0165

## Context

ADR 0165 planned class 76 exercises 1.3–1.5 as one answer per screen:
choose the kind of angle, type m∠x, type one angle of the crossing lines.
The teacher wants more: unit 5 is where pupils **start learning to prove**.
Getting 55° is not enough; the pupil must say **why** each line holds
(«complementarios suman 90°», «opuestos por el vértice miden lo mismo»),
as the two-column proofs (statement | reason) of later geometry.

The pupil also has to **see** the definition: two angles that together make a
square corner are complementary; two that make a straight line are
supplementary.

`<guided-steps>` (ADR 0151, 0154) already has what this needs: its own
`illustration`, rows of boxes with the numeric keyboard (`line`), a `choice`
input, help that fades by level, and feedback for each known mistake.

## Decision

**Each exercise is a short proof in `<guided-steps>`: one line per step, the
statement first and then its reason.** The reason is chosen from a short list
(at most three options), never typed. The statement is typed in boxes with
the numeric keyboard, or chosen when it is a word. A proof has at most three
lines (working memory).

### 1.3 Classify (two steps)

| #   | Statement                                | Input  | Reason (choice)                                      |
| --- | ---------------------------------------- | ------ | ---------------------------------------------------- |
| 1   | `∠A es …` agudo / recto / obtuso / llano | choice | —                                                    |
| 2   | —                                        | choice | `90° < m∠A < 180°` (the definition, with the number) |

- The reasons are the definitions written with the measure, so the pupil
  reads the inequality: «menor que 90°», «exactamente 90°», «entre 90° y
  180°», «exactamente 180°». Three options: the right one and its two
  neighbours.
- The figure is the angle (`angle`, ADR 0165), a square corner when it is 90°.
- **The trap:** 90° and 180° come in every practice. With 90°, «obtuso» says
  «Obtuso es _más_ de 90°. Este mide exactamente 90°».

### 1.4 Complement and supplement (three lines)

The figure shows **both angles side by side**, sharing a side: together they
make a square corner (complement) or a straight line (supplement). `x` is
marked on its part; the given angle carries its number.

| #   | Statement        | Input  | Reason (choice)                                                     |
| --- | ---------------- | ------ | ------------------------------------------------------------------- |
| 1   | `m∠x + 35° = □°` | number | «Son complementarios: suman 90°» / «Son suplementarios: suman 180°» |
| 2   | `m∠x = □° − 35°` | number | «Transponer: el 35 que suma pasa restando»                          |
| 3   | `m∠x = □°`       | number | — (the result)                                                      |

- Step 1 is the definition: looking at the figure, the pupil writes 90 or
  180 and picks the reason. Typing 180 for a complement is the
  `used-180` mistake (`angleMistake`): «Mira el dibujo: x y 35° forman una
  esquina de escuadra, 90°».
- Step 3 checks the answer with `angleMistake` too: 145 in a complement is
  the same mistake.
- Numbers: complement 5°–85°, supplement 5°–175°, in steps of 5°, never 25°
  or 50° (the book's task).

### 1.5 Vertical angles (one angle per screen)

The figure is the crossing lines (`crossing-lines`, ADR 0165) with one angle
given and **one** angle asked, as ADR 0165 says.

- **The opposite angle** (one step): `m∠a = □°`, reason «Opuestos por el
  vértice: miden lo mismo». Typing `180 − given` is `added-to-180`:
  «a y 35° no forman una recta: están uno frente al otro».
- **The angle beside it** (two lines): `m∠b + 35° = □°`, reason «Forman un
  ángulo llano: suman 180°»; then `m∠b = □°`. This is 1.4's supplement
  again, now found inside the figure.
- First with two lines; then three lines as in the book (two given angles),
  where each screen still asks one angle.

### What is the same for all three

- **Help fades by level** (ADR 0151): level 1 shows each question, level 2
  only the labels «Afirmación» and «Razón», level 3 only the problem. A
  pupil who finishes alone moves up.
- **Each step alone first, then the whole proof** (ADR 0152).
- **The reason is checked**, not only the number: a right number with the
  wrong reason is a mistake on that step, with its feedback.
- **Retry brings new numbers** (`changesOnMistake`), so nothing is learned
  by heart.
- **«Repaso:»** of class 75 comes when its exercises exist (A4); until then
  the practice has none.
- No timer. Every text comes from the lesson template, filled with
  `fillBlanks`; expressions keep their non-breaking spaces (`keepTogether`).

### New pieces

- **Pure:** `progress/js/angle-practice.js`: the numbers of each exercise
  and the check of each step (statement and reason), with tests first.
- **Figure:** a new `illustration`, `angle-pair`: two angles side by side,
  forming 90° or 180°.
- **`<guided-steps>`:** a step whose answer is the number _and_ its reason
  (boxes and a choice under them). If it can be done as two steps already
  (number, then choice), no change is made to the component.

## Alternatives considered

- **One answer per screen (ADR 0165):** the pupil gets 55° and never says
  why; it does not start the habit of proving.
- **Typing the reason:** hard on a simple phone and cannot be checked.
- **A long bank of reasons for every step:** more options to read than the
  step itself; three at most.
- **The full two-column table from the start:** too much on a 320 px screen
  and too much new at once; the lines grow one by one like the notebook
  (ADR 0135).

## Consequences

- The pupil practices the form of a proof (statement and reason) with
  angles, where each step is short. Later units can reuse it.
- More screens and more code than ADR 0165 planned: A3 is split in three
  pieces (1.3, 1.4, 1.5), one commit each.
- The list of reasons is a new set of texts in the template; the same
  sentence must say the same in every exercise, so the pupil learns one
  wording per definition.
- Check on a real phone that a line with boxes and its reason fits in
  320 px without breaking the expression.
