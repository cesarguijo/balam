# Plan: midpoint practice (class 72, exercise 3)

Approved on 2026-12-16. All 8 screens built. Screen 4 has two
pieces with the same number: a piece that moves leaves its place. Screen 7 replaced
the old `length` case.

- Lesson: `public/js/lessons/grade-7/unit-4-lesson-2.js`, class `g7-c072`,
  template type `midpoint` (filled in `public/progress/js/practice.js`,
  geometry logic in `public/progress/js/geometry.js`).
- To try it: family18, Nora.
- Model to follow: exercise 2.2 of class 71 (`segment-steps`, ADR 0151, 0152,
  0153).

## Why

- On the board, «PA no mide un número exacto de cuadritos» (and PB) is noise
  (`board.length-not-whole`).
- The label P is crossed out by the lines.
- The figure and the feedback do not follow the new style of class 71.
- The key mistake is **equidistant = midpoint**. A midpoint needs both: it is
  **on** the segment and at the **same distance** from both ends.
- Other likely mistakes (classroom judgement, no grade 7 study found): any
  point on the segment will do; answering AC = 3 without doubling.

## Screens (one thing per screen)

| # | Screen | What changes |
| - | ------ | ------------ |
| 1 | Drag P to the midpoint of AB | No «cuadritos» sentences; P is not crossed out. When right, both halves show the same mark and their number |
| 2 | Drag P off EF with PE ≅ PF | Green card: «Miden igual, pero P **no** es punto medio: no está sobre EF» |
| 3 | **New:** is M the midpoint? | The figure changes on each try. Options: «Sí», «No: no está sobre el segmento», «No: las partes no miden igual». Equal parts have tick marks from the start |
| 4 | Step alone: data | The number goes on **both** halves |
| 5 | Step alone: relation | Build AC = AM + MC with tiles |
| 6 | Step alone: substitute | AC = □ + □ |
| 7 | Step alone: answer | How long is AC? |
| 8 | Whole problem | Draw the figure (the point must be halfway; one square is 1 cm, so AM is 2 or 3 to fit at 320 px; 3 repeats the homework number, accepted so a retry changes), then steps 4–7, with fading help |

The current multiple-choice `length` case is replaced by screens 4–8.

In every screen:

- A mistake shows in the purple panel at the bottom; «Ver el paso resuelto»
  after two mistakes or «No sé».
- The right result is a green card by the figure. No gradients.
- Color plus another signal (tick marks, text), never color alone.

## Notebook example

Other numbers than the homework (which uses AB = 3 and PT = 10):

- Statement: «M es el punto medio de DF. Si DM = 4 cm, ¿cuánto mide DF?»
- Figure: D, M, F, with the same tick mark on each half.
- Solution: MF = DM = 4 → DF = DM + MF → DF = 4 + 4 → DF = 8 cm.

## Build rules

- Templates with generated numbers that avoid the homework ones.
- Pure logic and its tests first.
- Reuse `<guided-steps>`; add only what midpoint needs.
- Update the ADR list and `docs/architecture.md` if a flow changes.

## Left for later

- Exercise 4 (which of Q, R, S is the midpoint of PT, and why): another skill,
  comparing several points. Screen 3 prepares it.
