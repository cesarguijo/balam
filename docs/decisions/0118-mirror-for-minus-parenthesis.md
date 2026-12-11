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
3. **− ( ):** the same mirror as in ADR 0083 (unit 1, times −1): the child
   puts it with a button, and it is a glass with a shine and the reflection
   inside. It goes under the tray, along the street: what is above the street
   shows below it, so blocks become potholes and potholes become blocks. All
   the terms are reflected at once.
4. **The child empties the mirror.** The tray stays above the mirror as it
   was written. A second tap ("Vaciar el espejo en la calle") takes the
   reflection down to the street, next to the terms outside, and tray and
   mirror go away. It is the same step as emptying the tray in 2.4, so the
   only difference is the mirror. The step in symbols (4x − (x − 2) =
   4x − x + 2) shows at that moment, so each line comes from a tap.
5. **The blocks slide.** Each tap moves the blocks from where they were to
   where they go, and a pile drops into its hole. Reflecting is not moving:
   the mirror fades in with its reflection already in it, and nothing slides. Each
   move lasts 1.2 s, slow enough to follow. Nothing jumps, and with
   reduced motion they just change place.

The UI calls it "espejo" (mirror). It never shows when the sign in front is +.

## Alternatives considered

- **Flip without a mirror (ADR 0116 as written):** the pieces just change
  side; the pupil does not see why, nor that all of them change.
- **A grey, dashed ghost of the original and no glass (first version):** it did
  not look like a mirror, and the child already knows the one of unit 1.
- **Animated turn over the ground:** heavier on simple phones and too fast to
  compare.

## Consequences

- The drawing component needs new states: tray, mirror and reflection.
- The mirror button needs a step before moving in the move input
  (ADR 0117).
- The same mirror can explain later classes: a negative number times an
  expression is a mirror plus a stretch.
- The teacher should show the mirror in class, so the app and the notebook
  tell the same story.
- Revisit if the pupils read the tray as part of the answer, or if the tray
  and its reflection do not fit 320 px.
