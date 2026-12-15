# 0145. Sharing problems: two ways to share, one bag

- **Date:** 2026-12-15
- **Status:** accepted
- **Revised:** 2026-12-15, after seeing the first screen: the two-row drawing
  with numbers alone was not understood. The practice now starts with real
  dots and small numbers, and fades to boxes and symbols in four stages (see
  "The four stages").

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

**The four stages** (concreteness fading, Fyfe et al. 2014): the same idea
goes from real dots to symbols. Stages 1 to 3 use one small problem; stage 4
uses large numbers, where counting no longer works and the equation is
needed (Koedinger, Alibali and Nathan, 2008).

| Stage | What the child sees | What it is for |
| ----- | ------------------- | -------------- |
| 1. See | The bag as dots, and each row with the dots of every child | Understand the story: what is left over, what is short |
| 2. Discover | The same dots | The key idea: 1 more each needs the leftovers plus the missing ones, one per child |
| 3. Bridge | The same problem, boxes (each with its dots), and x | What is inside each box is now known; write each case and the equation |
| 4. Equation | Large numbers, no drawing | Counting no longer works: the equation is the way |

Example of stages 1 and 2 (3 children, a bag of 10):

```
Stage 1, screen of the left-over case: only this case

  Bolsa de lápices:  ●             ← what stays in the bag is left over
  [●●● ]   [●●● ]   [●●● ]
    1        2        3

Stage 1, screen of the short case: only this case

  Bolsa de lápices:  (empty)
  [●●●●]   [●●●●]   [●●◌◌]         ← the empty dots are short
    1        2        3

Stage 2: both cases, one under the other, columns aligned
```

"Para pasar de 3 a 4, cada uno necesita 1 más. El que sobraba y los 2 que
faltan son 3 lápices: uno para cada uno. Son 3 estudiantes."

**How the dots are drawn (stages 1 and 2)**, revised after seeing the first
version on a phone: the bag as a separate row and the leftovers as an extra
box were not read as one story.

- **One case per screen** in stage 1 (segmenting, Mayer). Both cases appear
  together only in stage 2, where the comparison is the point.
- **The bag says what it holds:** "Bolsa de {cosas}", without the number:
  counting the bag is not what is asked, and the number would distract.
- **What is left over stays in the bag.** There is no extra box: the dots
  that remain in the bag after sharing are the leftovers, as in real life.
- **Containers of the same size, in fixed columns.** Every container is as
  wide as `a` dots in both cases, and each has its number under it (1, 2,
  3). Child 3 of one case sits under child 3 of the other, so stage 2 shows
  "one more each" column by column. A number, not a name, so it fits at
  320 px and needs no singular of {personas}. Inside a container the dots go
  two per row, like a domino (2 + 2): seen at a glance, and four containers
  of 4 fit in 320 px with the screen margins. A dot the child does not get
  leaves its place blank, so every container keeps the same size.
- **Stage 3 on has the same card and button.** With boxes there are no dots
  to move, so the pieces of each row (the equal boxes, then what is left over
  or what is short) slide in from the left edge, where the bag was, one after
  another. The drawing is complete at rest; the button only replays how it was
  made. The boxes get less side padding in the card and the columns are 7 : 3,
  so "sobran 2" and "faltan 1" fit in 320 px.
- **Boxes with dots, the step before the numbers** (`unknown`, "¿Qué
  representa la x?"). Concreteness fading goes dots → boxes with dots →
  boxes with numbers, so the child sees the same drawing in stages 1 to 3.
  Seen on a phone, the first version (small dots, a vertical line of the bag,
  a dashed piece for what is short) was still confusing. Now: every box is as
  wide as the others, in the same columns in both rows, so one sits under the
  other; the last box of the short row has `a − f` filled dots and `f` empty
  ones inside it (it is the one child who does not get enough); what is left
  over is outside the boxes, only in its row, with the word "sobran"; there is
  no vertical line; and "x amigos" is a brace over all the boxes, since the
  boxes are the children. **It is the same drawing on every screen after the
  dots** (unknown, case, equation, solve, check): the row the question talks
  about has the outline. The numbers are in the statement and in the options,
  so the equation `4x − 1` is read from the dots of a box (4) and what is
  short (1). Boxes with numbers (`sharingBoxes`) are no longer used.
- **The notebook example uses the same drawing.** The text with brackets
  (`[●●●●●●] [6] … │┄faltan 2┄`) is gone: step 1 (trying 2 friends) and step 3
  (the same bag with x) draw the boxes with dots of the practice, 3 dots per
  row because the example has many (6 and 9). The drawing is `sharingDrawing`
  (spans, no card, no button) so it fits inside a notebook line.
- **The bag keeps its size** while it empties, in the animation and in the
  final drawing: an empty bag is still a bag.
- **Animation: the bag empties one dot at a time, filling one container
  after another** (container 1, then 2, then 3). Not one to each in turns:
  then the missing dots would be spread among several children and the
  drawing would no longer match `ax − f`. Each dot **slides** from its place
  in the bag to its place in the container, so it is seen moving and not
  disappearing here and appearing there (object permanence: the child can
  follow the same dot). CSS alone cannot know where each container is, so a
  small function (`playSharing`, Web Animations API) measures both places and
  slides the dot; it takes off a little after the one before (`dotDelay`,
  tested). About 3 seconds (token `--sharing-duration`); the options can be touched at any time (no
  timer, no waiting). **It does not play by itself:** the screen opens with
  the bag full and the containers empty, and a "Ver animación" button (48 px)
  plays it, as many times as the child wants. So the child reads the story
  first, and the motion does not pull the eyes away from the text (Mayer,
  learner-paced segmenting). Once answered, the final drawing is shown. With
  `prefers-reduced-motion` the button shows the final drawing at once.

Here it does not matter that the dots show the answer: stages 1 and 2 are for
understanding the story, not for solving it. The answer found by counting is
what the equation must give in stage 3.

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). Statement from a template: "{nombre} va a repartir
{cosas} entre {personas}. Si da {a} a cada uno, faltan {f}. Si da {b} a cada
uno, sobran {s}. ¿Cuántos {personas} hay?". The two cases come in random
order.

1. First practice: stages 1, 2 and 3, on one small problem.
   1. `count` (new, stage 1), only the left-over case, with dots: "Si da {b}
      a cada uno, ¿cuántos sobran?". The dots left in the bag have the
      outline. Options:
      `s` (right), `f`, `b`.
   2. `count`, only the short case: "Si da {a} a cada uno, ¿cuántos faltan?".
      The bag ends empty; the empty dots have the outline. Options: `f` (right), `s`, `a`.
      Screens 1 and 2 follow the order of the statement.
   3. `discover` (new, stage 2), both cases with dots, columns aligned: "Para pasar de {b} a {a}, cada uno
      necesita 1 más. Sobran {s} y faltan {f}. ¿Cuántos {personas} hay?".
      Options: `x` = `s + f` (right), `s`, `f`. Right: "{s} + {f} = {x}
      confites, uno más para cada uno: son {x} {personas}."
   4. From here on, stage 3: the drawing has boxes with the number, not dots.
      `unknown` (reused, new options): "¿Qué representa la x?". The "x niños"
      label has the outline. Options: "La cantidad de {personas}" (right),
      "La cantidad de {cosas}", "Los {cosas} que recibe cada uno", "Los
      {cosas} que sobran".
   5. `case` (new), the left-over case, with the small example (2 each,
      1 left over): "Si da 2 a cada uno y sobra 1, ¿cuántos confites hay en
      la bolsa?". That row has the outline. Options: `2x + 1` (right),
      `2x − 1` (sign reversed), `1x + 2` (numbers swapped). Hint: "Cada caja
      tiene 2 confites, y hay x cajas: …". Wrong (`2x − 1`): "El que sobra
      también está en la bolsa: se suma a los que repartió."
   6. `case`, the short case: same screen with the other row. Options:
      `3x − 2` (right), `3x + 2`, `2x − 3`. Wrong (`3x + 2`): "Faltan 2: la
      bolsa tiene 2 menos de los que hacen falta."
      Screens 5 and 6 follow the order of the statement.
   7. `equation` (reused, new options): "Las dos filas son la misma bolsa.
      ¿Cuál es la ecuación?". Each side of the right option sits under its row
      (contiguity). Options: `3x − 2 = 2x + 1` (right), `3x + 2 = 2x − 1`
      (signs reversed), `3x − 2 = 2x − 1` (both subtract), `3x − 2 = 1` (one
      case equal to a number of the story).
   8. `solve`: reused (x on both sides). Feedback ties the lines to the
      story and to stage 2: "3x − 2x: dar 1 confite más a cada uno. 1 + 2: el
      que sobraba más los que faltaban. Sale x = 3, lo mismo que contaste con
      los puntos."
   `answer` and `check` are left for the second practice: in this one the
   answer was already found by counting in stage 2.
2. Second practice (stage 4), less help: a new problem with **large
   numbers** (the ranges below), **no drawing in the questions**. Steps:
   1. `equation`. A wrong one shows the boxes drawing in the feedback, with
      the wrong side marked.
   2. `solve`, as above.
   3. `answer` (reused, new options): "¿Cuántos niños hay?". Options: "7
      niños" (right), "53 confites" (the bag), "7 confites" (x is children).
   4. `check` (adapted: two lines): `8 × 7 − 3 = 53` and `7 × 7 + 4 = 53`.
      "Las dos dan la misma bolsa: 53 confites."

**Numbers and edge cases:**

- **Small problem (first practice):** `x` 3 or 4, `b` 2 or 3, `a = b + 1`
  (always 1 more each, so `s + f = x`: what stage 2 shows). `s` and
  `f = x − s` at least 1, `f < a`. The bag is at most 15 dots and a box at
  most 4, so a row of dots fits at 320 px.
- **Only two small problems exist** under these rules: `x = 3`, `b = 3`,
  `a = 4`, with `s = 1, f = 2` or `s = 2, f = 1`. Every other `x` and `b` makes
  `s` or `f` equal to `a` or `b` (e.g. `x = 3, b = 2` gives `f = b`). The
  variety of the first practice comes from the names, the things, the people
  and the order of the cases. A larger range would need repeated options to be
  allowed, or more dots on screen.
- In the small problem `s`, `f`, `a` and `b` are all different, so the
  options of `count` (`s`, `f`, `b` and `f`, `s`, `a`) and of `discover`
  (`x`, `s`, `f`) never repeat. A coefficient of 1 is written `x`, not `1x`
  (the swapped option with `s = 1` is `x + 2`).
- **Large problem (second practice):** `x` (children) from 3 to 12. `b` (fewer each) from 3 to 9. `a = b + d`,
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
- **Dots in the whole practice:** with large numbers they do not fit at 320
  px, and the child would count instead of writing the equation. They are
  used only in stages 1 and 2, with small numbers, where seeing the answer
  is the point. (The first version of this ADR left dots out of the
  practice; the boxes alone, with only numbers, were not understood.)
- **Both cases on one screen from stage 1, the bag as a row on top and the
  leftovers in an extra box:** the first version. On a phone it was not
  clear what the bag held, the containers had different sizes so the
  children did not line up, and the leftovers looked like one more child.
- **Sharing one to each in turns in the animation:** how people really
  share, but the missing ones end up spread among several children, which
  does not match `ax − f`.
- **Only boxes with numbers, from the start:** tried first; a "6" in a box
  does not say "6 candies for one child", and the line of the bag meant
  nothing without having seen the bag.
- **Teach the Chinese method (`(4 + 3) ÷ (8 − 7)`) as a second way:** it is a
  second procedure to remember. It appears only as the meaning of the
  `solve` lines.
- **Keywords ("sobran" means add):** they hide why, and fail with other
  words ("quedan", "no alcanzan").
- **"Both left over" and "both short" cases:** not in the book.

## Consequences

- Three new steps, `count`, `discover` and `case`, with their pure functions
  and tests first. `unknown`, `equation`, `solve` and `answer` are reused
  with new options; `check` learns to show two lines.
- Two kinds of numbers: a small problem for the first practice and a large
  one for the second, each with its tests.
- One new template (`sharing`) that returns the statement, both cases, the
  right and wrong options, and the marked versions each screen needs.
- One new component for the two-row drawing, with the dashed short piece and
  the bag line, made only with tokens: `sharing-bar`. It is not a flag of
  `money-bar`: that one is a total above one row of groups, this one is two
  rows and a line; they only share the look of a box.
- `sharing-bar` gets a `dots` option for stages 1 and 2: one case or both;
  for each case, the bag ("Bolsa de {cosas}") with the dots that stay in it,
  and `x` containers of the same width (`a` dots) numbered 1, 2, 3, each
  with its dots (a CSS circle each, a dashed empty circle for a missing
  one). It starts still (bag full, containers empty); a "Ver animación"
  button slides the dots from the bag into one container after another;
  `prefers-reduced-motion` turns it off. Only the content
  changes, so it is an option, not a new component.
- The dots are used in stages 1 and 2 and in the notebook example.
- Before building the rest, try stage 1 with two or three pupils: ask them
  where the bag is and why the last child has empty dots.
- The seed (`scripts/seed-emulator.js`) gets exercise 2.2.
