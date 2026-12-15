# 0145. Sharing problems: two ways to share, one bag

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Exercise 2.2 of unit 3 (page 80, Teacher's Guide page 100, Example 2.2) is
the second word problem of lesson 2:

```
Example 2.2: galletas, 6 each → 7 left over; 9 each → 2 short   9x − 2 = 6x + 7   x = 3 (25)
Exercise 2.2: confites, 8 each → 3 short; 7 each → 4 left over   8x − 3 = 7x + 4   x = 7 (53)
Extra (guide): tarjetas, 6 each → 8 left over; 8 each → 6 short  6x + 8 = 8x − 6   x = 7 (50)
```

The guide uses the same steps as 2.1 (drawing, data, name x, write each case
with x, equation, solve) and adds two notes: "when there are leftovers they
are added to what was shared; when some are short they are subtracted", and
"the number of cookies is the same in each case".

Research (details in [investigacion.md](../investigacion.md), "Problemas de
reparto: sobran y faltan"):

- **Solving is not new; writing the equation is.** x on both sides was
  practised in 1.10 and 1.11.
- **Three new ideas**, compared with 2.1: x counts people, not a price;
  left over adds and short subtracts ("sobran" sounds like taking away); the
  equation sets two expressions equal, and neither side is a known number.
  Seeing `=` as "the same amount as" predicts success with equations (Knuth
  et al., 2006).
- **Here the equation wins** (Koedinger, Alibali and Nathan, 2008): with the
  unknown twice, guessing is harder than writing the equation.
- **The bridge to the sum** (excess and deficit, *Nine Chapters*, ch. 7):
  going from 7 to 8 each needs 1 more per child; the 4 left over plus the 3
  short are 7 candies, one per child. That is `8x − 7x = 4 + 3`.
- **Try a number first** (concrete articulation, Heffernan and Koedinger;
  inductive support, Koedinger and Anderson, 1998): "if there were 2 friends:
  6 × 2 + 7" helps to write `6x + 7`.
- **Illustrations:** decorative or realistic pictures hurt (seductive details,
  Rey 2012; McNeil et al. 2009); plain, generic marks help, and concrete →
  drawing → symbols works best (concreteness fading, Fyfe et al. 2014).
- **Frequent mistakes:** signs reversed (`7x − 4`, `8x + 3`); x names another
  quantity (the bag, the candies per child, the leftovers); not knowing what
  to do with two expressions, or adding them, or setting one equal to a
  number of the story (`8x − 3 = 4`); answering the bag (53) instead of the
  children, or without the unit.

## Decision

**Each case is the same bag, written in two ways.** The drawing shows two
rows that end at the same line: the bag. What is left over sits inside the
line; what is short sticks out of it. The equation says that both rows are
the same bag.

**Key idea, in one line each:**

- x is the number of children.
- Left over: the bag has what was given out **plus** what is left: `7x + 4`.
- Short: the bag has what was needed **minus** what is missing: `8x − 3`.
- It is the same bag: `8x − 3 = 7x + 4`.

**Notebook example:** Example 2.2 of the guide (not the task). Each line
carries its purpose label (ADR 0130, rule 6):

```
Si fueran 2 amigos:                          1 Probar con un número
  [●●●●●●][●●●●●●][●●●●●●●]  6 × 2 + 7 = 19
  [●●●●●●●●●][●●●●●●●○○]     9 × 2 − 2 = 16
  19 ≠ 16: no son 2 amigos.
x: cantidad de amigos                        2 Nombrar con x lo que buscamos
  [6][6] … [6][sobran 7] │                   3 Dibujar: la misma bolsa
  [9][9] … [9]           │┄faltan 2┄
A 6 cada uno, sobran 7:  6x + 7              4 Escribir cada caso:
A 9 cada uno, faltan 2:  9x − 2                sobran suma, faltan resta
9x − 2 = 6x + 7                              5 Igualar: es la misma bolsa
9x − 6x = 7 + 2                              6 Juntar las x y los números
3x = 9
x = 3                                        7 Repartir
Andrea reparte entre 3 amigos.               8 Responder con la unidad
6 × 3 + 7 = 25   9 × 3 − 2 = 25 ✓            9 Comprobar: la misma bolsa
```

The dots (`●` a candy, `○` a missing candy with a dashed border) appear only
in the example, with small numbers. The trial number (2) is never the answer,
and its two bags differ, which shows what x must do: make them equal.

**The two-row drawing:** HTML and CSS only (no image, no emoji, no JavaScript
drawing). Each row: two equal boxes, "…", one equal box, then the leftover
box or the short piece. The short piece has a dashed border and lies past a
vertical line that marks the end of the bag, the same for both rows. "x
niños" labels the equal boxes. **Not to scale**, as in ADR 0144. The part the
question talks about has the focus outline (ADR 0130, rule 2).

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). Statement from a template: "{nombre} va a repartir
{cosas} entre {personas}. Si da {a} a cada uno, faltan {f}. Si da {b} a cada
uno, sobran {s}. ¿Cuántos {personas} hay?". The two cases come in random
order.

1. First practice, with the drawing on every screen:
   1. `unknown` (reused, new options): "¿Qué representa la x?". The "x niños"
      label has the outline. Options: "La cantidad de niños" (right), "La
      cantidad de confites", "Los confites de cada niño", "Los confites que
      sobran".
   2. `case` (new), the left-over case: "Si da 7 a cada uno y sobran 4,
      ¿cuántos confites hay en la bolsa?". That row has the outline. Options:
      `7x + 4` (right), `7x − 4` (sign reversed), `4x + 7` (numbers
      swapped). Hint: "Si fueran 2 niños: 7 × 2 + 4. Con x niños: …".
      Wrong (`7x − 4`): "Los 4 que sobran también están en la bolsa: se suman
      a los que repartió."
   3. `case`, the short case: same screen with the other row. Options:
      `8x − 3` (right), `8x + 3`, `3x − 8`. Wrong (`8x + 3`): "Faltan 3: la
      bolsa tiene 3 menos de los que hacen falta."
      Screens 2 and 3 follow the order of the statement.
   4. `equation` (reused, new options): "Las dos filas son la misma bolsa.
      ¿Cuál es la ecuación?". Each side of the right option sits under its row
      (contiguity). Options: `8x − 3 = 7x + 4` (right), `8x + 3 = 7x − 4`
      (signs reversed), `8x − 3 = 7x − 4` (both subtract), `8x − 3 = 4` (one
      case equal to a number of the story).
   5. `solve`: reused (x on both sides). Feedback ties the lines to the
      story: "8x − 7x: dar 1 confite más a cada niño. 4 + 3: los que sobraban
      más los que faltaban."
   6. `answer` (reused, new options): "¿Cuántos niños hay?". Options: "7
      niños" (right), "53 confites" (the bag), "7 confites" (x is children).
   7. `check` (adapted: two lines): `8 × 7 − 3 = 53` and `7 × 7 + 4 = 53`.
      "Las dos dan la misma bolsa: 53 confites."
2. Second practice, less help: a new problem, **no drawing in the
   questions**. Steps: `equation`, `solve`, `answer`, `check`. A wrong
   `equation` shows the drawing in the feedback, with the wrong side marked.

**Numbers and edge cases:**

- `x` (children) from 3 to 12. `b` (fewer each) from 3 to 9. `a = b + d`,
  with `d` 1 or 2. `s` (left over) at least 1; `f = d·x − s` (short) at least
  1 and less than `a`, so every child but one gets the full amount. Bag
  `b·x + s` at most 150.
- `s ≠ b` and `f ≠ a`, so the swapped options (`4x + 7`, `3x − 8`) differ
  from the right one. The bag is never equal to x, so "53 confites" and
  "7 confites" differ.
- The trial number in the hint is 2 when `x ≠ 2` (always, since `x ≥ 3`).
- The right equation follows the order of the statement: short case first
  gives `8x − 3 = 7x + 4`; left-over case first gives `7x + 4 = 8x − 3`.
  `solve` must accept both; with the smaller coefficient on the left the
  x term may end up negative (1.12 already practised that). If `solve`
  does not handle it, add the case with its test.
- The task (8, 3, 7, 4), the example (6, 7, 9, 2) and the extra (6, 8, 8, 6)
  are never generated.
- Things and people come from a short list in the catalog (singular, plural,
  article): confites, galletas, lápices, tarjetas; niños, amigos,
  estudiantes. Names from the list of 2.1. All text uses `t('clave')`.
- "Ambos sobran" and "ambos faltan" problems are left out: the book does not
  ask for them (YAGNI).
- Every expression keeps together (hard spaces, `keepTogether` test). At 320
  px the widest piece is the drawing row with the short piece; the dots of the
  example wrap inside each box (at most 9 dots per box).
- Colours as in ADR 0130: outline for the row or label the question talks
  about, amber for the operation on both sides in `solve`. The dashed border
  of the short piece is a shape, not a new colour. No timer. The statement
  stays on screen while the voice reads it.

## Alternatives considered

- **Pictures of children and candies:** decorative and realistic pictures
  draw attention away from the quantities (Rey 2012; McNeil et al. 2009) and
  cost data on simple phones.
- **Emoji for the candies:** each Android brand draws them differently, and
  old phones may show empty squares.
- **Dots in the practice too:** with x unknown, drawing the dots gives the
  answer, and large bags do not fit at 320 px.
- **Teach the Chinese method (`(4 + 3) ÷ (8 − 7)`) as a second way:** it is a
  second procedure to remember. It appears only as the meaning of the
  `solve` lines.
- **Keywords ("sobran" means add):** they hide why, and fail with other
  words ("quedan", "no alcanzan").
- **"Both left over" and "both short" cases:** not in the book.

## Consequences

- One new step, `case`, with its pure function and tests first. `unknown`,
  `equation`, `solve` and `answer` are reused with new options; `check`
  learns to show two lines.
- One new template (`sharing`) that returns the statement, both cases, the
  right and wrong options, and the marked versions each screen needs.
- One new component for the two-row drawing, with the dashed short piece and
  the bag line, made only with tokens. Check if `money-bar` can be extended
  instead; if a flag doubles its code, make a new one.
- The dot drawing is used only in the notebook example.
- The seed (`scripts/seed-emulator.js`) gets exercise 2.2.
