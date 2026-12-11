# 0129. The review of a unit is an exam on the phone

- **Date:** 2026-12-11
- **Status:** accepted

## Context

The exercise classes at the end of a unit (ADR 0128) review topics the pupil
already practiced in the lessons. Copying the book exercises in the notebook
adds homework without new learning, and the teacher would see the mistakes
days later.

## Decision

- No notebook: each review class is one exam on the phone, single choice.
- One exam per class (unit 1: class 1 has about 4 topics, class 2 about 11),
  so each node of the path keeps its ring.
- One question per topic, mixed, with generated numbers. Each question is the
  typical trap of its topic (e.g. −4² against (−4)², the sign of a reciprocal).
- No worked example and no hint before answering: the pupil recalls alone.
- After each answer, one line with the why if it was wrong; then the next
  question. An exam does not repeat until right.
- Each exam ends on the celebration screen and marks its class as done by
  itself: no "Tarea finalizada" screen. Without internet it says so and offers
  to try again.
- The last exam of the unit also shows a practice score out of 50 that adds up
  all the exams of that unit, with a clear note that it is not a real grade.
  The results are saved only on the phone.
- The topics to review show in the progress screen, with a link to their
  classes. They stay until the exam is done again.
- No timer: the progress bar ("Pregunta 5 de 14") is enough.
- Unit 1: exercise 2 (open question) has no question; exercises 4 and 5 (the
  number line) give two questions and one entry in the summary.
- The exam is the `introPractice` of a class with no exercises (ADR 0080), with
  the template type `exam`. The mathematics is in `progress/js/review-exam.js`,
  the texts in the lesson file.
- No skip button: the X closes the exam.

## Alternatives considered

- **One practice per exercise, three questions each:** 14 practices, more to
  build and longer for the family.
- **A timer:** time pressure fills working memory with nerves (Sweller; studies
  on maths anxiety) and punishes slow phones. The project forbids it.
- **One exam for both classes:** too long, and one node would have no ring.

## Consequences

- A new kind of practice: wrong answers do not block, and there is a summary.
- The teacher has no homework to review in these classes; they are reviewed as
  a whole, as in ADR 0080.
- The book exercises and answer keys are not in the app.
- The topics to review are saved only on the phone: no reads, and logging out
  erases them.
- Because nobody reviews them, a practice-only class shows "Por hacer" or
  "Hecha" in progress, never "Por revisar" or "Revisada", and no text says the
  teacher will check it.
