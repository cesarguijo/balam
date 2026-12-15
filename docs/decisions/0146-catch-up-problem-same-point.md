# 0146. Catch-up problems: the one who leaves later reaches the same point

- **Date:** 2026-12-15
- **Status:** proposed

## Context

Exercise 2.3 of unit 3 (Teacher's Guide page 101, Example 2.3) is a catch-up
problem: car A leaves a city at 50 km/h; 2 hours later car B leaves on the
same road at 70 km/h. How many hours after B leaves does it reach A?
`50(2 + x) = 70x` → `x = 5`. The example: Gloria walks at 50 m/min; 6 minutes
later her brother Luis leaves at 80 m/min → `80x = 50(6 + x)` → `x = 10`.
The guide asks to stress that **distance = speed × time** and that, when they
meet, **both have travelled the same distance**.

Solving is not new: parentheses (1.13, ADR 0134) and x on both sides (1.11).
As in 2.1 (ADR 0144) and 2.2 (ADR 0145), the help goes to **writing the
equation**. Three things are new, and the research (docs/investigacion.md,
"Problemas de alcance") names the errors they cause:

1. Distance = speed × time: x is a time for the first time, multiplied by a
   speed. Most people understand this relation poorly and plug unlabeled
   numbers into `d = v·t`.
2. The two travel for different times: the first one travels `2 + x`. This
   is the hardest part. Errors: `50x = 70(x + 2)`, `50(x − 2)`, `50x + 2`
   (hours plus km), `50x = 70x` (no head start), and answering 7 (the hours
   of A) instead of 5.
3. Catching up means being at the same point: the same structure as "the
   same bag" in 2.2. Some students add the speeds (`50 + 70`), which only
   works when they move towards each other.

Also, the first idea of "faster" is "the one who passes the other" (Piaget),
and people judge that the one already closer arrives first. At the start of
this problem the faster one is **behind**; the drawing must show both facts.

## Decision

**Both rows end at the same point.** Each hour is a box as wide as what is
travelled in it. The first one gets a head start of `h` boxes before the
second one leaves; then both get one box per hour, and the gap shrinks until
the rows end together. The equation says that both rows are the same
distance.

**Key idea, in one line each:**

- x is the time of the one who leaves **later**.
- Each distance is speed × time: B goes `70x`.
- A left 2 hours before: it travels `2 + x` hours, so `50(2 + x)`.
- It is the same point: `50(2 + x) = 70x`.

**Notebook example:** Example 2.3 of the guide (not the task). Each line
carries its purpose label (ADR 0130, rule 6):

```
Si Luis camina 2 minutos:                 1 Probar con un número
  Gloria: 50 × (6 + 2) = 400 m
  Luis:   80 × 2 = 160 m
  400 ≠ 160: todavía no la alcanza.
x: minutos que camina Luis                2 Nombrar con x lo que buscamos
  Gloria: [50]…[50] [50]…[50]             3 Dibujar: llegan al mismo punto
          └6 min─┘ └─x min─┘
  Luis:   [80] … [80]
          └─x min──┘
Luis:   80x                               4 Escribir cada distancia:
Gloria: 50(6 + x)                           rapidez × tiempo
80x = 50(6 + x)                           5 Igualar: el mismo punto
80x = 300 + 50x                           6 Quitar el paréntesis
80x − 50x = 300                           7 Juntar las x y los números
30x = 300
x = 10                                    8 Repartir
Luis alcanza a Gloria 10 minutos          9 Responder con la unidad
después de salir.
50 × 16 = 800   80 × 10 = 800 ✓           10 Comprobar: la misma distancia
```

The trial number (2) is never the answer, and its two distances differ:
this shows what x must do, make them equal. The drawing of step 3 is the
`chase-bar` of stage 3 (below), without the card and button, so it fits in a
notebook line.

**The drawing (`chase-bar`):** HTML and CSS only (no image, no emoji, no car
icon: realistic pictures distract, McNeil et al. 2009). Two rows, one per
traveller, both starting at the left edge (the city or the house), labelled
with the traveller's name. Each box is one unit of time and shows the speed
inside it (km in that hour). In stages 1 and 2 box widths are **to scale**
(one scale per drawing, so the longest row fills the card), so B's boxes are
wider and both rows end at the same right edge. A brace "{h} {tiempo} antes"
groups A's first `h` boxes; a brace "x {tiempo}" groups the rest of each row
(from stage 3). From stage 3 on there is "…" in each group and the drawing is
**not to scale**, as in ADRs 0144 and 0145, because drawing the boxes would
give the answer. The part the question talks about has the focus outline
(ADR 0130, rule 2).

**The four stages** (concreteness fading, Fyfe et al. 2014), the same as in
ADR 0145, so the child already knows the format:

| Stage | What the child sees | What it is for |
| ----- | ------------------- | -------------- |
| 1. See | The two rows hour by hour, to scale, with small numbers | Understand the story: A has a head start; B is faster and closes it |
| 2. Discover | The same drawing and a table of the gap | The key idea: B takes `d` km of the gap each hour |
| 3. Bridge | The same problem, boxes with "…", and x | Write each distance and the equation |
| 4. Equation | Large numbers, no drawing | The equation is the way |

**Animation** (same pattern as ADR 0145): the screen opens with the final
drawing; a "Ver animación" button (48 px) replays how it was made. First A
gets its `h` boxes alone (B's row stays empty: "todavía no sale"); then each
hour one box slides into each row at the same time. It does not play by
itself, the options can be touched at any time, no timer, and with
`prefers-reduced-motion` the button shows the final drawing at once. The text
stays on screen (ADR 0130, rule 8).

**The gap table (stage 2):** two columns, "Horas de B" and "Ventaja de A
(km)", rows from 0 to `x`: `g`, `g − d`, …, 0. Between rows the text "−{d}"
(text, not a new colour). At most 5 rows (`x ≤ 4`), so it fits under the
drawing at 320 px. It is the same idea as "excess and shortage" in 2.2: it
gives meaning to the lines of `solve`; it is not taught as a second method.

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). Statement from a template: "{nombre1} sale de
{lugar} {medio} a {v1} {unidad}. {h} {tiempo} después sale {nombre2} por el
mismo camino a {v2} {unidad}. ¿Cuántos {tiempo} después de salir {nombre2}
alcanza a {nombre1}?". The time unit needs singular and plural ("1 hora",
"2 horas") in the catalog.

1. First practice: stages 1, 2 and 3, on one small problem.
   1. `count` (reused from 2.2, new options), stage 1: "Cuando sale
      {nombre2}, ¿cuántos km lleva {nombre1}?". A's first `h` boxes have the
      outline. Options: `g = v1·h` (right), `v1`, `v2`. Wrong (`v1`):
      "{nombre1} viaja {h} horas solo: {v1} km en cada una."
   2. `count`: "Cada hora, ¿cuántos km le quita {nombre2} a {nombre1}?". The
      first box of each row after the head start has the outline. Options:
      `d = v2 − v1` (right), `v1 + v2` (adding speeds), `v2`. Wrong
      (`v1 + v2`): "Van en la misma dirección: {nombre2} avanza {v2} y
      {nombre1} avanza {v1}. Se acerca la diferencia."
   3. `discover` (reused, new options), stage 2, drawing and gap table:
      "La ventaja es {g} km y {nombre2} le quita {d} km cada hora. ¿Después
      de cuántas horas lo alcanza?". Options: `x` (right), `h + x` (the hours
      of A), `h`. Right: "{g} ÷ {d} = {x}: después de {x} horas la ventaja es
      0."
   4. From here on, stage 3. `unknown` (reused, new options): "¿Qué
      representa la x?". The "x horas" brace of B has the outline. Options:
      "Las horas que viaja {nombre2}" (right), "Las horas que viaja
      {nombre1}", "Los km que recorren", "La rapidez de {nombre2}".
   5. `case` (reused, new options), B first (no head start, one new thing):
      "¿Cuántos km recorre {nombre2} en x horas?". B's row has the outline.
      Options: `v2·x` (right), `v2 + x`, `v2(h + x)`. Hint: "Cada caja es
      una hora de {v2} km, y hay x cajas: …". Wrong (`v2 + x`): "Distancia =
      rapidez × tiempo: {v2} km en cada una de las x horas."
   6. `case`, A: "¿Cuántos km recorre {nombre1}?". A's row has the outline.
      Options: `v1(h + x)` (right), `v1·x` (no head start), `v1(x − h)`
      (subtracts because "after"), `v1·x + h` (hours plus km). Wrong
      (`v1·x`): "{nombre1} salió {h} horas antes: viaja {h} + x horas."
      Wrong (`v1·x + h`): "{h} son horas, no km: van dentro del tiempo."
   7. `equation` (reused, new options): "Cuando lo alcanza, están en el
      mismo punto. ¿Cuál es la ecuación?". Each side sits under its row
      (contiguity). Options: `v1(h + x) = v2·x` (right), `v1·x = v2(h + x)`
      (head start on the wrong one), `v1·x = v2·x` (no head start),
      `v1(h + x) = v2` (one side equal to a number of the story).
   8. `solve`: reused (parentheses and x on both sides). Feedback ties the
      lines to the story and to stage 2: "{v2}x − {v1}x: lo que {nombre2} le
      quita cada hora. {g}: la ventaja. Sale x = {x}, lo mismo que en la
      tabla."
   `answer` and `check` are left for the second practice, as in ADR 0145:
   here the answer was already found in stage 2.
2. Second practice (stage 4), less help: a new problem with **large
   numbers**, **no drawing in the questions**. Steps:
   1. `equation`. A wrong one shows the stage-3 drawing in the feedback, with
      the wrong side marked.
   2. `solve`, as above.
   3. `answer` (reused, new options): "¿Cuántos {tiempo} después de salir
      {nombre2}?". Options: "5 horas" (right), "7 horas" (the time of A),
      "350 km" (the distance).
   4. `check` (two lines, as in ADR 0145): `50 × 7 = 350` and
      `70 × 5 = 350`. "Los dos recorrieron 350 km: están en el mismo punto."

**Numbers and edge cases:**

- **Always** `v2 > v1`: the one who leaves later is faster. If not, it never
  catches up; equal speeds give no solution. These are never generated.
- **Small problem (first practice):** km/h, `h = 2`, `v1` from 20 to 40
  (multiples of 10), `x` from 3 to 4, `d = v1·h / x` a multiple of 10, and
  `h + x ≤ 6` boxes. `h = 1` is excluded: then `g = v1` and the options of
  the first `count` repeat. `v2 = g` is excluded for the same reason.
- **Only three small problems exist** under these rules: (`v1`, `v2`, `x`)
  = (30, 50, 3), (20, 30, 4) and (40, 60, 4). In all three `g`, `v1`, `v2`
  differ; `d`, `v1 + v2`, `v2` differ; and `x`, `h + x`, `h` differ. A test
  lists them. Variety comes from names, places and means of travel.
- At 320 px the widest row is (40, 60, 4): 6 boxes of 40 = 240 km to scale;
  the smallest box (20 km) must still show "20" in a readable size. Check it
  on a phone; if it does not fit, drop (40, 60, 4) and keep the other two.
- **Large problem (second practice):** three means of travel in the catalog,
  each with its units and ranges: walking (m/min, minutes, `v1` 40 to 80 in
  tens, `h` 2 to 10), bicycle (km/h, hours, `v1` 10 to 20, `h` 1 to 3), car
  (km/h, hours, `v1` 30 to 80 in tens, `h` 1 to 3). `x` from 2 to 12;
  `d = v1·h / x` a whole number; `v2 = v1 + d` at most 100 m/min, 30 km/h or
  120 km/h.
- `h + x ≠ x` always (`h ≥ 1`), and the distance is never equal to `x` or
  `h + x`, so the `answer` options never repeat. A coefficient of 1 is never
  generated (`v1 ≥ 10`).
- The right equation may come with either side first; `solve` must accept
  both. `v1(h + x) = v2·x` ends with `−dx = −g` if x is moved left (the guide
  does `−20x = −100`); 1.12 already practised it. If `solve` does not handle
  parentheses plus x on both sides, add the case with its test.
- The task (50, 70, 2 h) and the example (50, 80, 6 min) are never
  generated.
- No unit conversions (minutes to hours): the book does not ask for them.
  Meeting problems (opposite directions) and the extra exercise (Juan: x is
  the distance, `x/70 − 3 = x/100`) are left out (YAGNI).
- Every expression keeps together (hard spaces, `keepTogether` test), in
  particular `50(2 + x)`.
- Colours as in ADR 0130: outline for the part the question talks about,
  amber for the operation on both sides in `solve`. The head-start brace is
  a shape, not a colour. No timer. The statement stays on screen while the
  voice reads it.

## Alternatives considered

- **Pictures of cars or children walking:** decorative and realistic
  pictures draw attention away from the quantities (Rey 2012; McNeil et al.
  2009) and cost data on simple phones.
- **A distance-time graph:** the standard picture in physics, but Cartesian
  graphs are not yet taught at this point; it would add a new representation
  to learn (extraneous load).
- **The formula triangle (d / v · t):** a memory trick that hides why;
  students already plug numbers into `d = v·t` without understanding it.
- **Teach "head start ÷ difference" as a second method:** a second procedure
  to remember. It appears only as the meaning of the `solve` lines and in
  stage 2.
- **A gap table only, without the drawing:** the table shows the pattern but
  not that B is behind and faster; the drawing shows the story, the table
  the number.
- **Both rows not to scale from the start:** the rows would not end at the
  same edge, so "same point" would not be seen. To scale is only possible
  with small numbers, so it is only in stages 1 and 2.
- **Juan's problem (extra exercise):** another kind of problem, with
  fractions; it would be a second new idea in the same practice.

## Consequences

- No new step names: `count`, `discover`, `unknown`, `case`, `equation`,
  `solve`, `answer` and `check` are reused with new options; their pure
  functions get the new cases and tests first.
- One new template (`catchUp`) that returns the statement, both distances,
  the right and wrong options, the gap table and the marked versions each
  screen needs; with two kinds of numbers (small and large), each with its
  tests.
- One new component, `chase-bar`, made only with tokens: two rows that start
  at the same edge, boxes to scale or with "…", braces for the head start and
  for x. It is not a flag of `sharing-bar`: that one has equal boxes and
  dots, this one has boxes whose width is the speed.
- The catalog gets the means of travel (with units and ranges), places and
  time units with singular and plural; all text uses `t('clave')`.
- The seed (`scripts/seed-emulator.js`) and docs/work-plan.md get the new
  class.
- Revisit after seeing the first screen on a phone, as happened with 2.2:
  above all, whether the head-start brace and the boxes to scale are read as
  one story.
