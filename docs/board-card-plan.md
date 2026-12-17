# Board card: one reusable component — plan

Status: decided in ADR 0159. Next: pill sentences (pure logic + tests), then migrate the ray.

## Why

The Stitch proposal for class 71 (ray GH) shows the board as **one card**:
a status pill, the grid and a row of buttons. The app already has that card,
but only for the straightedge board (ADR 0157). Every other board has a bare
grid, a text-only «Deshacer» and «Comprobar» outside. The ray screen now has a
third, hand-made version (`practice__ray-step`, `practice__card`). Three
versions of the same thing: one has to stay.

## Anatomy (what Stitch shows)

```
┌─ card ─────────────────────────────┐
│ (icon) status pill                 │  1. what to do now / what was done
│ ┌─ grid ─────────────────────────┐ │
│ │  points, figures, rings        │ │  2. the drawing
│ └────────────────────────────────┘ │
│ [optional extra row]               │  3. letters, length, «Girar regla»
│ [↶ Deshacer] [   Comprobar      ]  │  4. actions: secondary + primary
└────────────────────────────────────┘
```

1. **Status pill** — icon + one short sentence. States:
   - `idle`: what to do first (sand) — «1. Toca dónde empieza el rayo».
   - `progress`: what was done and what comes next (blue) — «Empieza en G ·
     2. Toca hacia dónde sigue».
   - `done`: the figure is ready to check (blue) — «Rayo GH trazado».
2. **Grid** — square, or `wide` (2:1) for a flat figure. Marks on points:
   - guide ring (dashed, pulsing): where to tap next;
   - chosen halo: the point already tapped;
   - start ring: where a ray starts, also once drawn;
   - wrong-letter ring (after checking).
3. **Extra row** (optional, only one at a time): letter chips, length read
   out, «Girar regla».
4. **Actions** — «Deshacer» secondary with icon, as wide as its text;
   the primary button takes the rest of the row.

States of the whole card: **empty → in progress → ready → answered**
(locked: no pill, no buttons; shows the answer and, if any, its length).

## Inventory: every board today

| Use | Tool | Pill today | Extra row | Primary button |
| --- | --- | --- | --- | --- |
| Line (class 70) | line | — (guide ring only) | — | Comprobar, outside |
| Ray (class 71) | ray | hand-made, outside the board | — | Comprobar, hand-moved in |
| Segment with ruler (class 71) | segment + ruler | — | length | Comprobar, outside |
| Figure + letters (ADR 0151) | segment, point | step text outside | letter chips | Comprobar, outside |
| Midpoint, drag P (class 72) | move | — | lengths PA, PB | Comprobar, outside |
| Place the ruler (class 71) | ruler | — | «Girar regla» | Comprobar, outside |
| Bisector(s) (class 72) | line | **yes, inside** (`bisectorPill`) | — | Comprobar, inside the card |
| Collinear (class 73) | straightedge | **yes, inside** | — | ✅ one main button that changes: «Trazar recta» → «Comprobar» (`collinearAction`) |
| Collinear, look only (class 73) | straightedge | yes | — | — |
| Examples / notebook | any, locked | — | lengths, path labels | — |
| Guided steps (steps-input) | segment | — | letter rings | step's own button |

## Decisions to take (each one goes to the ADR)

1. **Who owns the pill?** Recommended: the board draws it; the screen only
   gives the sentence and the state (`board.say(state, icon, text)`). The
   straightedge keeps computing its own.
2. **Who owns «Comprobar»?** Recommended: the board draws the actions row and
   a «Comprobar» slot; the screen keeps the click and the disabled rule.
3. **Two primary actions** (collinear: «Trazar recta» and «Comprobar»).
   Open — Stitch should propose (e.g. «Trazar recta» turns into «Comprobar»
   once a line is drawn, or Comprobar below the card).
4. **Boards with nothing to undo** (move, ruler): primary alone, full width?
5. **Look-only boards** (examples, notebook, answered): card or bare grid?
6. **Pill on every drawing board?** Recommended yes for the drawing ones
   (line, ray, segment, bisector, figure, collinear): one instruction, always
   in the same place. Its text replaces `practice__step`.

## Brief for Stitch

> Design one reusable mobile component for a math practice app for 12-year-olds
> on cheap Android phones (320 px wide, low cognitive load: one thing to do at a
> time, no decoration). Keep the existing style of the attached ray GH screens.
>
> The component is a white card with four parts: (1) a status pill with an
> icon and one short sentence, (2) a square grid board with points and
> figures, (3) an optional extra row, (4) an actions row: «Deshacer»
> (secondary, outlined, undo icon, as wide as its text) and a primary button
> filling the rest. Touch targets ≥ 48 px, text contrast ≥ 4.5:1.
>
> Show every presentation, each in its states (empty, in progress, ready,
> answered):
> 1. Draw a ray GH (two taps; pill: «1. Toca dónde empieza el rayo» →
>    «Empieza en G · 2. Toca hacia dónde sigue» → «Rayo GH trazado»).
> 2. Draw a line through A and B (line ℓ, arrows on both ends).
> 3. Draw a segment with a ruler on the grid; extra row: «CD = 4 cuadritos».
> 4. Draw segment, add a point on it, then drag letters A, M, B onto the
>    points; extra row: letter chips. In this step there is nothing to undo.
> 5. Move point P on segment AB to its midpoint (drag); extra row:
>    «PA = 3 cuadritos · PB = 3 cuadritos». No undo.
> 6. Place a ruler on a segment; extra row: «Girar regla». No undo.
> 7. Draw 1 or 3 lines through the midpoint of a segment.
> 8. Collinear points: rest a ruler on two points, then «Trazar recta», then
>    «Comprobar». Propose how two primary actions share the row.
> 9. Look only (worked example in the notebook): no pill, no buttons.
> 10. Answered: drawing locked, no buttons; the feedback appears below the
>     card (not part of the component).
>
> Also show the 320 px width and a wide 2:1 grid variant (for 4).

## Stitch review (2026-12-16)

Kept:
- Same anatomy in every presentation: pill, grid, optional extra row,
  actions row.
- «Deshacer» outlined with its icon, as wide as its text; grey while there is
  nothing to undo.
- No undo (letters, move P, place the ruler): the primary button alone, full
  width (answers decision 4).
- Pill sand/maya while working, blue once the figure is drawn.
- Look only: the card with only the grid (answers decision 5).

Changed, because they break a rule of the practices:
- **The pill never judges or gives the answer.** Out: «Lleva 3 · falta 1
  cuadrito más», «P está en el punto medio de AB», «Regla alineada con el
  segmento». The pill says what to do or what was drawn; the verdict comes only
  after «Comprobar».
- **No check icon in the pill before checking** (`check_circle` reads as
  «right»; ADR 0130: one meaning per colour/sign). «Drawn» uses the figure's
  own icon.
- **Lengths of P only once right** (as today in `listenDrag`).
- **Answered: no pill, no green.** Green says «right», and the answer may be
  wrong. The drawing keeps its colours; the feedback below says the verdict.
- **Collinear: one primary button that changes**, not three in a row (too
  tight at 320 px, two primaries compete). Ruler on two points → «Trazar
  recta»; otherwise, with a line drawn → «Comprobar».
- Figure step 1 is «put a point on the segment», not «the midpoint»; no
  «Continuar» button: the board moves to the next step by itself (ADR 0151).
- Segment with ruler is drawn with two taps, not by dragging.
- Extra row stays neutral (no colour that changes with the state).
- Letter chips reuse `drag-chip`; icons are the app's Tabler icons
  (`hand-finger`, `arrow-back-up`…), not Material Symbols; colours from
  `tokens.css`, no Tailwind.

## After Stitch

1. Choose the presentations → ADR (supersedes the card part of ADR 0157).
2. Pure logic first: the pill sentence for each state, with tests.
3. One board, card by default; remove `practice__ray-step` and
   `practice__card`.
4. Move each use, one per commit, starting with the ray.
