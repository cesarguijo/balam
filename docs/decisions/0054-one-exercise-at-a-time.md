# 0054. A class is done one exercise at a time

- **Date:** 2026-12-07
- **Status:** accepted

## Context

The task screen showed everything at once: "Aprendan juntos", every book exercise and "Ana terminó esta tarea". The family had to work out the order.

## Decision

1. **Tapping a class opens its next exercise:** first the practice, then the book exercise with "Resuélvelo en tu cuaderno", then "Ya lo hizo", which returns to the path. The next tap opens the next exercise.
2. **The ring (ADR 0053) fills with "Ya lo hizo"**, not with the practice. If the app closes while the child writes, the exercise opens again without repeating the questions.
3. **The last "Ya lo hizo" marks the whole task as done** and says to take it to class. There is no "Ana terminó esta tarea" any more.
4. **The practice can be skipped:** nobody gets stuck in it.
5. **Earlier and later classes, and the ones to fix, only walk through the exercises** with "Siguiente ejercicio"; they save nothing. To fix, only the wrong items.

It replaces the "Aprendan juntos" button of ADR 0051. How the questions work does not change.

## Alternatives considered

- **Fill the ring with the practice:** what counts is the notebook.
- **Say "take it to class" in each exercise:** it would look like each is handed in alone.

## Consequences

- Learn, then do it right away, one thing per screen.
- The family no longer sees the whole task at once; "Ejercicio 1 de 3" says how much is left.
- The ring lives on the phone: with another phone the exercises start again, but they can be skipped.
- The class objective ("Ana aprende a:") is no longer shown.

## Update: a half reviewed class with mistakes

If the teacher reviews only part of a class and marks something wrong, the class stays the task to do now until the family marks it: first the corrections, then the exercises not reviewed yet. Exercises the teacher reviewed with nothing wrong count as done. A class to fix that is fully reviewed or already marked stays as before (ADR 0028).

## Update: the practice and notebook screens

Both share one top (close, progress bar, "Aprendan juntos") and flat buttons. Answering opens a panel at the bottom with the verdict, why and "Continuar". The notebook screen has a green card with what to do, and the button of the last exercise says "Tarea finalizada". Every exercise asks first if the student did it: it cannot be undone. Each exercise ends with a short celebration before the path.
