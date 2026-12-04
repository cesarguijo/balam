# 0034. Weekly quiz grading screen

- **Date:** 2026-12-04
- **Status:** accepted

## Context

ADR 0020 and ADR 0033 say which classes go into each student's weekly quiz,
and the rules let only the teacher save the result (`teacherGradesQuiz`).
The teacher needs a screen to grade it in class, often with a weak signal.
It is used once a week, so it should not take space on the main list.

## Decision

- The quiz opens from the ⋮ menu of the progress list ("Quiz semanal"), for
  the group in view: `#/progress/quiz?group=7-1&child=<id>`. It is a
  secondary screen over the list, like the review.
- One student at a time, in name order, with arrows to go to the previous or
  next one. Each quiz class has two grades: "Correcta" and "Por repasar".
  "Guardar" works once every class is graded, and opens the next student.
  A student with no classes this week shows "Siguiente alumno", which saves
  an empty quiz too: without it the marker would never move, and that
  student would never get classes.
- The result goes through its own outbox (`teacher-quiz-outbox`), like the
  reviews and the attendance taps. `sendOutbox` sends reviews, then quizzes,
  then taps. A newer result of the same student keeps the mastered classes
  of an older one still waiting.
- Saving moves `lastQuizReviewedUpTo` to today, so the same student would
  get next week's classes at once. To avoid grading them twice the same day,
  the phone keeps the students quizzed today (`teacher-quiz-done`, the same
  shape as "Visto hoy") and shows "ya está guardado" for them.

## Alternatives considered

- **A fixed button on the list:** easier to find, but it adds one more
  thing to a screen used every day, for a task done once a week.
- **A quiz date on the server:** exact on every phone, but one more field
  and rule. Today the teacher uses one phone; the local list is enough.
- **"Correcta" by default, tap only the wrong ones:** fewer taps, but a
  skipped class would count as mastered, and mastered is never lost.

## Consequences

- Grading costs no read: it uses the group copy on the phone.
- The "quizzed today" list lives on one phone. Grading the same student on
  another phone the same day would show next week's classes. Revisit if the
  teacher starts using two phones.
