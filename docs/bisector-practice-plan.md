# Plan: bisectors of a segment (class 72, exercise 2.5)

Proposed and approved on 2026-12-16. **Status:** built.

- Lesson: `public/js/lessons/grade-7/unit-4-lesson-2.js`, class `g7-c072`,
  exercise 5. It moved here from class 73: the guide closes class 72 with it.
- Decision: [ADR 0155](decisions/0155-bisector-is-any-line-through-the-midpoint.md).
- Research: [investigacion.md](investigacion.md), «Bisectores de un
  segmento».
- Try it: user `familia18`, pupil **Olga** (`scripts/seed-emulator.js`).

## Why

The book: «G is the midpoint of segment FH. Draw at most 3 bisectors of FH.»
A bisector is **any line through the midpoint**. The teacher's solution:
«more than one answer is right, any line through G».

```
            ℓ   n
             \ |  m
              \| /
   F ───────── G ───────── H
              /|\
```

- The one new idea: what makes a line a bisector is **only** that it goes
  through the midpoint. Its direction does not matter.
- Likely mistakes: only the upright line (the «perpendicular» prototype); a
  line near G but not through it; a line through F or H; the line FH itself;
  the same line twice; believing there are only 3.

## Screens (one thing per screen)

The letters, the segment (flat or upright, 4 or 6 squares) and ℓ change on
every try. Never F, G and H, the letters of the task.

| #     | Screen                                                      | Tool    | Right                        | Mistake → hint                                                                        |
| ----- | ----------------------------------------------------------- | ------- | ---------------------------- | ------------------------------------------------------------------------------------- |
| Guide | Book example 2.9: B midpoint of AC, lines ℓ, m, n through B | —       | —                            | —                                                                                     |
| 1     | «B is the midpoint of AC. Draw a line through B.»           | Line    | any line through B except AC | off B → «it does not go through B»; line AC → «it covers AC, it does not cut it at B» |
| 2     | «Is line ℓ a bisector of AC?» (ℓ always slanted)            | options | Sí / No: no pasa por B       | ℓ through an end or the crossing next to B; after a mistake, another ℓ                |
| 3     | «Draw 3 different bisectors of AC.»                         | Line    | 3 different lines through B  | the same line twice → «two lines are the same»; plus the hints of screen 1            |

- Screens 1 and 3 have «No sé»: it shows the lines of the answer, as a solved
  step (ADR 0153). «Comprobar» waits for 1 or 3 lines.
- The help fades: screen 1 tells where to start; screen 3 says nothing more.
- Screen 3 ends by bridging to example 2.10: «and you could draw many more».

## Edge cases (all in `tests/progress/bisectors.test.js`)

- A line through B drawn by tapping two crossings on both sides of B, without
  touching B: right.
- The line of the segment (through A and C, or B and any point of AC):
  wrong, «segment-line».
- The same line through other crossings: counts once.
- More lines than asked, all bisectors: right.
- The upright line: right, one more bisector.
- In «is ℓ a bisector?», ℓ is never upright, so the right «Sí» is slanted.

## What changed in class 72, exercise 3

The step «drag P off AB until PA = PB» is gone (ADR 0155): those points are
the perpendicular bisector, which comes later in grade 7.
