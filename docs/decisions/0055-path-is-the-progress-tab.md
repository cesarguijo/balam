# 0055. The path is the progress tab

- **Date:** 2026-12-07
- **Status:** accepted

## Context

The "Avance" tab opened a summary: the lesson, the course bar, the grade, what to do now and a button to the path. The path already shows what to do now ("Ana va aquí"), so the family read the same thing twice and tapped once more to start.

## Decision

1. **The tab shows the path directly.** "Qué hacer ahora" and "Ver camino" are gone.
2. **Tapping the lesson's banner opens the progress screen**, with the lesson, the course bar, the grade and what the teacher asked to fix.
3. The bar counts the classes **done**, so it starts at 0.
4. The path has its own top instead of the app bar: the child (opens the account), the grade of the last finished partial, the points of the year out of 400, and the arrows to see a sibling. Tapping a number explains it in a panel that comes down without covering the top; its bar marks the minimum to pass (70, or 280 of 400). The notification banner is hidden.
5. Each class is a circle with its number, a ring with one piece per exercise and a badge with the state. The class name is only for screen readers.
6. The book on the banner opens the lesson's guide (`#/guide`): the worked examples and key ideas the exercises already have.
7. The families' nav bar has only icons, with the path first.
8. Families also see the grade of the open partial, "hasta hoy", and it counts in the points of the year (this changes ADR 0045, point 3). It is divided by all the classes the partial expects, so each review only raises it; it starts low again when the next partial starts.

## Alternatives considered

- **Keep the summary above the path:** it fills a small screen before the first class.

## Consequences

One tap less to start the task. The grade is one tap further, but it only changes at the end of a partial. Coming back from an exercise uses the copy on the phone, so it costs no read.

When a ring advances (after refreshing or after "Ya lo hizo"), the new part fills slowly. Phones set to reduce motion show it already filled.
