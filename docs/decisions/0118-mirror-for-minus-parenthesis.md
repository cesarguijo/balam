# 0118. The mirror: removing a parenthesis with a sign in front

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercises 2.4 and 2.5 of unit 2 remove a parenthesis before combining like
terms (Teacher's Guide, lesson 2):

- 2.4: 2x + (3 − x) and 6y − 2 + (−4y − 2). The parenthesis goes away and
  nothing changes.
- 2.5: 4x − (x − 1) and 6y − (−5y + 2). The parenthesis goes away and every
  term inside changes sign. The book explains it as (−1) × each term
  (Example 2.6: −(5a − 2) = (−1) × 5a + (−1) × (−2) = −5a + 2).

The typical mistake in 2.5 is to change only the first sign:
4x − (x − 1) = 4x − x − 1. The pupils need to see that the whole group changes
at once.

ADR 0116 already says that multiplying by −1 flips the drawing over the ground.
This ADR says how the app shows that flip, and how the pupil knows which
picture to work with afterwards.

## Decision

The two exercises are designed together, because the lesson is the contrast:
the same picture, and only the sign in front of the parenthesis decides what
happens.

1. **Tray.** The terms inside the parenthesis are drawn apart, on their own
   piece of street, so the terms outside it (4x) are clearly not touched.
2. **+ ( ):** the tray is emptied onto the street as it is. No mirror.
3. **− ( ):** a mirror appears on the street line of the tray, and the
   reflection of the whole tray shows on the other side: blocks become
   potholes and potholes become blocks. All the terms are reflected at once.
   This is a reflection over an axis, which the pupils know from geometry.
4. **The reflection is what counts.** After the reflection appears:
   - the real picture turns into a ghost (dashed, grey) and then disappears;
   - the reflection is solid and in colour, with its expression under it
     (−x + 1);
   - only solid pieces can be moved, so the ghost cannot be used by mistake.
5. **Two pictures, not an animation:** before (tray with the real picture) and
   after (ghost and reflection). The pupil can compare at their own pace, and
   it works on simple phones.

The UI calls it "espejo" (mirror). It never shows when the sign in front is +.

## Alternatives considered

- **Flip without a mirror (ADR 0116 as written):** the pieces just change
  side; the pupil does not see why, nor that all of them change.
- **Original and reflection with the same look:** the pupil does not know
  which one to work with.
- **Remove the original at once:** nothing to compare with, so the change of
  sign is not visible.
- **Animated turn over the ground:** heavier on simple phones and too fast to
  compare.

## Consequences

- The drawing component needs new states: tray, mirror, ghost and reflection.
- The "only solid pieces move" rule needs a change in the move input
  (ADR 0117).
- The same mirror can explain later classes: a negative number times an
  expression is a mirror plus a stretch.
- The teacher should show the mirror in class, so the app and the notebook
  tell the same story.
- Revisit if the pupils read the ghost as part of the answer, or if the tray
  and its reflection do not fit 320 px.
