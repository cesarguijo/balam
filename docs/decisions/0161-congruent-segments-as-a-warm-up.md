# 0161. Congruent segments as a warm-up of the midpoint

- **Date:** 2026-12-17
- **Status:** accepted

## Context

The unit 4 review exam (docs/unit-4-review-plan.md, gap 3) asks which
segment is congruent with AB. Class 72 only said «congruentes» in passing,
with the midpoint. The guide teaches it in example 2.6 (p. 115), which is
not an exercise of the book: there is no homework to hang a practice on.
Exercise 3 (the midpoint) takes the word for granted: «the midpoint makes two
congruent segments».

## Decision

- The practice is the warm-up (ADR 0052) of exercise 3 of class 72:
  `CONGRUENT_SEGMENTS` in `lessons/warm-ups.js`, asked before the midpoint.
  It is not homework and the teacher does not review it.
- One screen, `congruent` template: AB on a grid and three segments, CD, EF
  and GH. «¿Qué segmento es congruente con AB?» It must be right to go on.
- Numbers (`congruentNumbers`, `progress/js/congruent-choice.js`): AB is
  across, 3 to 5 squares. The right one is moved, and sometimes turned
  upright. The trap goes the same way as the right one, one square more or
  less; the third goes the other way. The three lengths always differ.
- Every segment is across or upright, so its squares can be counted.
- The letters are fixed (AB, CD, EF, GH); the lengths and the place of the
  right one change on every try.
- The drawing `grid-segments`: a 16 × 14 grid, one cell of 9 × 8 squares
  per segment (`placeSegments`), so two never touch.

## Alternatives considered

- **A new exercise with a `practiceOnly` flag:** the task, the teacher's
  review, the path ring and the answer keys all walk through `exercises`;
  each would need to skip it. Five to eight files and a new rule, for what a
  warm-up already does.
- **A normal exercise 2:** the teacher would review in the notebook
  something that was never homework.
- **Slanted segments (3 across, 4 up = 5):** a grade 7 student cannot count
  them; it needs Pythagoras or the compass of the book. They would guess, or
  learn «a slanted one is never congruent».

## Consequences

- No change to the task flow: the warm-up is asked only in the first
  practice of exercise 3.
- The compass copy of example 2.6 is not practiced: the board has no
  compass. The exam question uses the grid, as here.
- If another class needs a practice with no exercise that is not «what this
  exercise takes for granted», a warm-up no longer fits: then revisit the
  `practiceOnly` flag.
