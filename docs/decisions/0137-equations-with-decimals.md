# 0137. Equations with decimals: multiply by 10 first (exercise 1.15)

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.15 of unit 3 (page 76, Teacher's Guide page 96, Example 1.17)
follows 1.14 (ADR 0136):

```
a) 0.4x − 0.2 = 0.6          x = 2
b) 0.3x + 1.8 = 0.2x + 2.2   x = 4
c) 0.9x + 2 = x + 1.7        x = 3
```

Only tenths (hundredths come in 1.16). The new step is one, at the start:
**multiply both sides by 10** so no decimals are left. Then move, join and
divide, as in 1.12. Item c is the hard one: `2` and `x` have no decimals but
are multiplied too (`20`, `10x`), and it ends in `−x = −3`.

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
decimales"):

- Decimal coefficients make pupils lose an equation they can already solve:
  the same pupils who solved `42 = 3x` by dividing were unsure with
  `0.12 = 0.4x`, or answered `x = 3` reading the decimals as whole numbers
  (Holmlund, 2023, 110 pupils with a calculator). Going back to whole numbers
  gives back the known equation.
- Typical mistakes: multiplying only the terms with decimals
  (`9x + 2 = x + 17`), multiplying only one side, "adding a zero"
  (`0.4 × 10 = 0.40`), and forgetting that the bare x is `1x`
  (`x × 10 = x`). The mistakes of 1.10 to 1.13 come back.
- With high element interactivity, the elements are learnt first alone and
  then together (Ayres, 2006; Pollock, Chandler and Sweller, 2002).

## Decision

**One rule:** multiply both sides by 10 first. The guide's "other way"
(solving with the decimals, `0.8x = 2.4`) is not shown: dividing by a decimal
is exactly what fails.

**The 10 goes in front, as a parenthesis:** `10(x + 0.6) = 10(0.2x + 3)`.
It is the shape of 1.13, so the rule "the number outside multiplies every
term" and its curved arrow (ADR 0134) are reused, and they stop the most
common mistake (forgetting the whole numbers and the bare x). The guide
writes `(x + 0.6) × 10`; the meaning is the same.

**Key idea, in one line each:**

- Multiplying by 10 moves the digits one place: `0.6 × 10 = 6` (six tenths,
  ten times, are six). Not "add a zero".
- A whole number gets a zero: `3 × 10 = 30`.
- The bare x is `1x`: `x × 10 = 10x` (the hidden 1 of ADR 0114).
- It is allowed because both sides get the same thing (property of equality).

**Notebook example:** Example 1.17 of the guide (not a task item), with five
step labels:

```
       x + 0.6 = 0.2x + 3
10(x + 0.6) = 10(0.2x + 3)    1 Multiply by 10: on both sides
    10x + 6 = 2x + 30         2 Remove parentheses: the 10 multiplies every term
  10x − 2x = 30 − 6           3 Move
        8x = 24               4 Join
         x = 24 ÷ 8           5 Divide
         x = 3
```

**Practice** (new template, numbers always generated, one problem per
practice: `sameNumbers`, ADR 0135). The equation has a decimal term with x,
a whole number, a bare x and a decimal number, as in item c and the example.

1. First practice, each kind of term alone, then the known steps at once.
   The term being multiplied is marked in the equation, with the curved arrow
   from the 10.
   1. `decimal`: `10 × 0.3x`. Options: `3x`, `0.30x` (a zero added), `30x`
      (two places).
   2. `whole`: `10 × 2`. Options: `20`, `2` (forgotten), `0.2` (the point
      moved the wrong way).
   3. `bare`: `10 × x`. Options: `10x`, `x` (forgotten), `x + 10` (added).
   4. `solve`: move, join and divide in the notebook, and choose x, as in
      ADR 0136. The wrong answer shows the three steps.
   In this practice the bare x is on the left (as in the example), so the
   number glued to x is positive after joining.
2. Second practice, less help: `multiply` (the whole equation at once;
   wrong options: only the decimal terms multiplied, and only one side
   multiplied), `solve` and `check` (on the equation without decimals, as in
   1.13). Here the bare x may be on the right (item c), so the number glued
   to x can be negative and the pupil divides by a negative, as in 1.12.

**Numbers and edge cases:**

- Only tenths: every decimal has exactly one digit after the point, and it is
  never 0 (no `2.0`). Decimals below 1 are written with the 0 in front
  (`0.4`, as the guide does).
- After multiplying, every number is a whole number and none is 0.
- Solutions are whole numbers, never 0, and never 2, 3 or 4 (the task and the
  example). The task items are never generated.
- The number glued to x after joining is never 1 or −1 in the first practice
  (the answer would be read directly, another case).
- **`−x = −3` was never practised.** 1.10 and 1.11 exclude 1 and −1, 1.12
  keeps the joined number from 2 to 9 (either sign), 1.13 allows only `x`
  (+1) and 1.14 is always positive. The pupils know the hidden −1 from
  expressions (`−y` is `−1 · y`, ADR 0114), and the guide needs it in item c
  and again in Example 1.20 (`−x = 8`). So the second practice allows −1,
  and the divide step shows the hidden −1 before dividing:
  `−x = −3` → `−1x = −3` → `x = −3 ÷ (−1) = 3`. The code already writes
  `−x` (`withX`), but the note "El −1 está pegado a la x" must point to a −1
  the pupil can see; that line is new.
- No wrong option equals the right one (for example `10 × 1.0` cannot
  happen, because no decimal ends in 0).
- Every decimal expression keeps together (`0.3x`, `= 1.7`): hard spaces and
  the `keepTogether` test.

## Alternatives considered

- **The guide's form, `(x + 0.6) × 10`:** same as the classroom board, but
  the 10 on the right is a new shape; with the 10 in front, the 1.13 rule
  and arrow apply as they are.
- **Solve with the decimals ("other way" of the guide):** fewer steps, but it
  needs division by a decimal, which is where pupils fail (Holmlund).
- **Multiply the whole equation from the first question:** shorter, but it
  puts the three kinds of term in mind at once, and the bare x and the whole
  number are the ones forgotten.

## Consequences

- The first step of the notebook writes the parentheses that the pupil then
  removes: one more line, but no new rule.
- The 1.12 `solve` step is reused; only the multiply-by-10 questions are new.
- Hundredths (×100, exercise 1.16) will reuse this template with another
  power of 10; that is when to revisit the number rules.
- If the teacher prefers the board's form (`× 10` on the right), only the
  notebook example and the arrow change.
