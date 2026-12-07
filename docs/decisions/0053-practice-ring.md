# 0053. One short practice per exercise, with a ring

- **Date:** 2026-12-07
- **Status:** accepted; points 1 and 4 changed by 0054

## Context

With warm-ups (ADR 0052), practicing a whole class at once took up to 9 questions, and simplifying fractions will add more.

## Decision

1. **"Aprendan juntos" practices one exercise at a time.** At the end, the family goes on with the next one or goes to the task. Next time it starts where they stopped: "Aprendan juntos · 2 de 3".
2. **A ring around the current class on the path** fills up with each exercise practiced. Only the current class has it: the other stones already show their state.
3. **It is saved only on the phone** (`families/js/practiced.js`), so it costs no reads. Logging out erases it, and another phone starts from zero.
4. **It does not count for the grade, and it is not required** to tap "Ana terminó esta tarea". Fixing does not fill it.

5. **The path is winding, with round buttons that sink when tapped** (`path-node`), a pattern many families know from Duolingo. The lesson is always open, and its header is a banner that stays on top while scrolling (changes ADR 0021, where done lessons were closed). Under each button: the class number, its name and its state. The progress tab keeps `path-row`.

This changes point 2 of ADR 0051 (the whole class at once).

## Alternatives considered

- **Count exercises instead of classes everywhere:** classes follow one another (1, 2… 115), and the grade, the calendar and the saved data depend on them.
- **Two rounds per class:** the same idea, but the cut would be arbitrary.
- **A button in each exercise:** several buttons, and the family has to choose.

## Consequences

- Each practice has 2 to 5 questions.
- An exercise the app cannot ask about yet (1.13) does not count in the ring.
