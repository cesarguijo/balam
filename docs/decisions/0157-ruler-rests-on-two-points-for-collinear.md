# 0157. A ruler that rests on two points checks collinear points (class 73)

- **Date:** 2026-12-16
- **Status:** accepted

## Context

On paper, a pupil checks three points with a ruler (book, example 2.12):

1. rests its edge on **two** of the points,
2. **looks** whether the third one touches the edge,
3. draws the line with the pencil only then, or tries two other points.

Step 2 is the one that teaches. In ADR 0156 the Line tool joins steps 1 and
3, and the readout «ℓ pasa por R y U» does step 2 for the pupil: trying lines
at random finds the answer without looking.

The sliding ruler (ADR 0150) only lies flat or upright. Collinear points are
mostly slanted, and turning a ruler with two fingers is hard on a basic phone.

## Decision

- **On the class 73 boards, a ruler replaces the Line tool.** One tool per
  class (ADR 0149), so the pupil has one way to do it.
- **It rests on two points with two taps.** Tap a point, tap another: the
  ruler lies along both, at any slant, and nothing is drawn yet. One finger,
  no aiming, the same move as the hand on paper.
- **It looks like a real ruler, without numbers.** It has the marks of the
  class 71 ruler (cm and mm) but no numbers: the closer it is to the ruler on
  the desk, the less the pupil has to translate; the numbers would only invite
  measuring, which this class does not ask.
- **It glides into place.** On the second tap it slides and turns onto the
  two points (`--ruler-slide-duration`), as a hand would put it; the first
  time it just appears. With `prefers-reduced-motion` it jumps.
- **The prompt names the method:** «Toca 2 puntos para apoyar la regla. Si toca
  un tercero, toca «Trazar recta».» It says what to do (two taps), not what to find.
- **The pupil looks.** Nothing on the screen says whether the third point
  touches the edge: there is no readout of the points on it.
- **Two new taps move it.** The next tap on a point starts over: that point
  and the one after it. The ruler stays where it was until the second tap
  moves it; it does not vanish in between, and «Trazar recta» still draws
  along it.
- **Screen «¿son colineales?»:** the ruler is only for looking; the pupil
  answers «Sí» or «No». Once answered, the line that checks it is drawn, as
  before.
- **Screen «encuentra los tres»:** a «Trazar recta» button draws the line ℓ
  along the edge. It is what gets checked, with the same answer and hint as
  in ADR 0156 (`collinearMistake`).
- **Edge cases:**
  - The same point twice: nothing happens, the ruler waits for a second one.
  - A tap on a crossing with no point: ignored, the ruler only rests on
    points.
  - The edge reaches past the board: it is cut at the border, like ℓ.
  - Undo first lifts the ruler (or the first point tapped); with none on the
    board it takes back the last line drawn. So it is on as soon as there is
    something to take back, as in the design.
  - «Trazar recta» before the ruler rests on two points: the button is off.

## Alternatives considered

- **Keep the Line tool and add the ruler:** two ways to do the same thing,
  one more choice to make (ADR 0149).
- **Turn the ruler by dragging its far end:** closer to a real ruler, but it
  needs aiming and a steady finger on a small screen.
- **Keep the readout and only hide it on the last screen** (as ADR 0156
  suggested): the pupil still would not look; the text would.

## Consequences

The pupil does the step the book teaches: test with the ruler, then draw. The
ruler always rests on two points, so a drawn line always goes through at
least two: the hint «pasa por 1 punto» (`few`) can no longer come up on the
last screen, only «pasa por 2 puntos».

This ruler does not measure: it has no numbers. It is a different thing from
the ruler of ADR 0150, and the board must not show both at once.

If pupils just try every pair and press «Trazar recta» each time, add a limit
of tries or ask for the three names before drawing.
