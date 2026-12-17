# 0159. One board card for every drawing board

- **Date:** 2026-12-16
- **Status:** accepted
- **Plan:** [board-card-plan.md](../board-card-plan.md)

## Context

The board (`<balam-board>`) is used in 11 places: line, ray, segment with
ruler, figure with letters, midpoint, place the ruler, bisectors, collinear
points, worked examples, guided steps and the collinear board to look at.

Only the collinear board (ADR 0157) is a card with its status pill and its
buttons inside. The others show a bare grid, a text-only «Deshacer» and
«Comprobar» outside. The ray (class 71) got a third, hand-made version. The
same thing looks three ways: the pupil has to learn each one, and the code
keeps three copies.

Stitch proposed the 10 presentations of one card (plan, «Brief for Stitch»).
Its anatomy works. Some of its texts and colours break the rules of the
practices (ADR 0130).

## Decision

**Every board where the pupil draws or moves something is one card, drawn by
the board itself, with four parts always in the same order:**

```
┌─ card ─────────────────────────────┐
│ (icon) status pill                 │  1. what to do now / what was done
│ ┌─ grid ─────────────────────────┐ │
│ │                                │ │  2. square, or wide 2:1
│ └────────────────────────────────┘ │
│ [optional extra row]               │  3. letters, lengths or «Girar regla»
│ [↶ Deshacer] [   Comprobar      ]  │  4. actions
└────────────────────────────────────┘
```

1. **Status pill.** An icon and one short sentence. Sand/maya while working
   (what to do now), blue once the figure is drawn (what was drawn).
   - It **never judges and never gives the answer**: no «falta 1 cuadrito», no
     «P está en el punto medio». The verdict comes only after «Comprobar».
   - **No check mark (✓) before checking.** «Drawn» uses the figure's own
     icon. A ✓ and green mean «right», and only the feedback says that.
   - The screen gives the sentence and the state; the board draws the pill.
     The collinear board keeps computing its own.
2. **Grid.** Square, or wide 2:1 for a flat figure (ADR 0151).
3. **Extra row**, optional, one at a time: letter chips (`drag-chip`),
   lengths, or «Girar regla». It stays neutral: its colour does not change
   with the state. The lengths of P show only once the answer is right, as
   today.
4. **Actions.** «Deshacer» outlined, with its icon, as wide as its text, grey
   while there is nothing to undo. The primary button takes the rest of the
   row. A board with nothing to undo (letters, move P, place the ruler) has
   the primary button alone, full width.
   - **One primary button at a time.** On the collinear board it changes:
     ruler on two points → «Trazar recta»; otherwise, with a line drawn →
     «Comprobar».
   - The screen keeps the click of «Comprobar» and when it is disabled.

**Answered:** the drawing is locked, with no pill and no buttons, in its own
colours (never green: the answer may be wrong). The feedback below the card
gives the verdict.

**Look only** (worked examples, notebook): the card with only the grid.

The code is ours: CSS with BEM and `tokens.css`, the app's Tabler icons. The
Stitch HTML (Tailwind, Material Symbols) is only a picture.

## Alternatives considered

- **Keep each board as it is:** three looks for the same job, and every new
  class adds one more.
- **The screen builds the card around the board** (as the ray does now): each
  screen repeats the same markup, and a forgotten part makes it differ again.
- **Stitch's three buttons in a row for collinear:** too tight at 320 px, and
  two blue buttons compete for the same tap.
- **Green and a lock once answered:** green would say «right» on a wrong
  answer.

## Consequences

- The pupil learns one card: the instruction is always on top, the buttons
  always below.
- `practice__ray-step`, `practice__card` and the text-only «Deshacer» go away;
  `practice__step` (ADR 0151) moves into the pill.
- Each board migrates in its own commit, the ray first. Until then two looks
  live side by side.
- The pill sentences for each state are pure logic, with tests, before any
  screen changes.
- Partly supersedes ADR 0157 (the card was only for the collinear board) and
  the step text of ADR 0151.
- Revisit if a board needs two extra rows at once, or a second primary action.
