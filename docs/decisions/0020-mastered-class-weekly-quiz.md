# 0020. Mastered class and the weekly quiz

- **Date:** 2026-12-01
- **Status:** proposed

## Context

ADR 0019 gives each task three states: pending, not reviewed and reviewed.
"Reviewed" only tells us the student understood the class **on that day**.
It does not tell us the student still remembers it weeks later.

Spaced retrieval practice (Rohrer) shows that recalling a topic days after
studying it is what makes learning last. The teacher already plans a short
quiz once a week (on Mondays), different for each student, about the classes
that student has already studied.

The path screen ("Camino de Ana") needs a way to show this difference to
families.

## Decision

Extend the task states of ADR 0019 with two new ones:

- **Needs fixing:** the teacher reviewed the task and it is wrong. The student
  must fix it. When the family marks it as done again, it goes back to Not
  reviewed.
- **Mastered:** the student remembered the class in a weekly quiz.

```
Pending → Not reviewed → Reviewed → Mastered
               ↑   ↓
           Needs fixing
```

The rule for Mastered:

1. A class becomes **Mastered** when the student answers it correctly in a
   weekly quiz taken **at least 7 days after** the class was reviewed.
2. If the student fails it, the class stays **Reviewed** and appears again in
   the next weekly quiz.
3. A mastered class **is never lost**. Families never see the path go
   backwards.
4. Each student's quiz is built from the classes that are **reviewed but not
   mastered**, mixing topics (interleaving). The oldest reviewed classes come
   first.
5. A lesson's goal (the pyramid at the end of the path) is reached when **all
   its classes are mastered**, not only reviewed.

## Alternatives considered

- **Reviewed means learned:** simpler, but it measures understanding on the
  same day, not lasting learning.
- **Two correct answers in different weeks:** stronger evidence, but it slows
  progress and doubles quiz time. We can raise it later if one is not enough.
- **A mastered class can go back to reviewed after a failed quiz:** more
  precise, but families would see the path go backwards, which causes stress
  and does not help them act.

## Consequences

- The logic is a few pure functions, easy to test: whether a class is
  mastered (given the review date, the quiz date and the result), and which
  classes go into a student's next quiz.
- The app must save, per student and class, the review date and the weekly
  quiz results. Where to save them (Firestore document shape) is decided when
  the teacher's quiz screen is built.
- The teacher needs a screen to record quiz results once a week.
- The path screen needs a new visual state for Mastered, clearly different
  from Reviewed.
- When reviewing, the teacher now chooses between two results: Reviewed or
  Needs fixing.
- Revisit the rule if teachers see students forgetting mastered classes; then
  consider requiring two correct quizzes.
