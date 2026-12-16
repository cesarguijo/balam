# 0153. Corrections in purple, in a bottom panel

- Status: accepted
- Date: 2026-12-16

## Context

In the guided steps a wrong answer was one small line under the buttons, and
pupils missed it. The correction color was pink (`pink-600`), which reads too
close to red on a phone, and red causes anxiety.

## Decision

- `feedback/to-correct` is now `purple-700`, and the new
  `feedback/to-correct-surface` is `purple-50`. This applies to every
  correction in the app.
- In `<guided-steps>` a wrong answer shows in a panel at the bottom, as big as
  the right-answer one, with «Intentar otra vez». It goes
  away as soon as the answer changes.
- The ladder of three hints (ADR 0151) is gone: the first two repeated the
  feedback. Only the solved step is left, as «Ver el paso resuelto», after
  the second mistake or «No sé».
- A right step or drawing shows its result in a card by the figure, not again
  in the bottom panel. Once the data are placed, «?» marks what to find.
- In the list, a finished step is one compact line: its short label and its result.

## Consequences

Purple also means «mastered class» (`purple-700`), so the color has two
meanings, although never on the same screen. The Figma variables must be
updated to match, or the next export brings the pink back.
