# 0065. Draw the number line on the phone, with help

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Exercise 13 asks for a number line in the notebook, but children have to learn
to draw one first. ADR 0064 avoids dragging to move a point; here drawing is
what is being learned.

## Decision

- A warm-up (ADR 0052) before exercise 13 asks to **draw by dragging** on
  paper like the notebook's. The **ruler stays until the numbers** and the line
  comes out along its edge, so the child sees that a ruler is needed.
- The first question is to **move the ruler** up or down to a blue line; the
  second, to draw along it. The ruler does not turn: that needs two fingers.
- The third question is to **put the marks**, every 2 squares (or 1 cm). The finger
  slides to the place and lifts: a square is too small to tap. The first mark is
  given. "Borrar" removes the last one and "Comprobar" checks.
- The fourth question is to **put the numbers**, one at a time: 0, the positives
  and the negatives. Each is dragged to its mark; the hint says if the side or
  the count is wrong. The ruler is gone, since its numbers would confuse.
- A ruler off the line, a short line, uneven marks or a misplaced number is **not a mistake**: a hint appears and the child tries again.
- **Before the practice we ask if the notebook has squares.** The paper on screen
  and what to do in the notebook follow the answer. It is asked each time, not
  saved: the child may change notebooks.
- After **5 seconds without touching**, a hand makes the movement on the paper, until
  the child touches. With the numbers it does not stop on the answer.
- `touch-action: none` only on the paper, so the rest of the page still scrolls.
- ADR 0064 still holds for moving a point.

## Alternatives considered

- **Free drawing:** comes out crooked and cannot be checked well.
- **Steps to copy in the notebook:** the child does nothing on the phone.

## Consequences

- The phone cannot teach how to hold a ruler: the notebook is still needed.
- Dragging is not possible with a keyboard or a screen reader; they can skip
  the questions. Worth revisiting if a student needs it.
- Without squares, the marks will need a ruler in centimeters.
