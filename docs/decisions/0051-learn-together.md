# 0051. "Aprendan juntos": straight to the questions

- **Date:** 2026-12-07
- **Status:** accepted; the button was replaced by 0054

## Context

"Ayuda con la tarea" was below the exercises and opened only the first one's help, so the rest could not be reached. Its name also sounded like something had gone wrong. We first tried a worked example per exercise, one per screen; trying it out, it felt like reading, not like doing.

## Decision

1. **One button at the start of the task.** Its text depends on the state: "Aprendan juntos" (not done yet), "Repasen juntos" (done, reviewed or mastered) or "Corrijan juntos" (to fix). Nothing new is saved.
2. **It goes straight to the questions of the whole class**, two per exercise, with one progress bar. To fix, only the wrong exercises.
3. **After a mistake, the same question appears solved, with its numbers.** A separate example with other numbers made the family translate between two situations. A bulb in the app bar shows it at any time too; giving the answer away is fine, because the next questions are different.
4. **No hint before answering:** it gave the answer away.
5. **Questions come from the template (ADR 0022) or, without one, from the written ones.** A mistake in a written question comes back as the third one, not asked yet.
6. **The end returns to the same task.** "Ana terminó esta tarea" is only there (changes ADR 0019): at the end of the practice the child has not done it in the notebook yet.

## Alternatives considered

- **A worked example with other numbers:** more to hold in mind at once.
- **The example first:** better for someone new to the topic (Sweller, Renkl), but families may skip it. Showing it after a mistake gives it to who needs it.
- **Only the bulb:** who does not understand may not think of tapping it.
- **A help button in each exercise:** more buttons, and the family has to choose.

## Consequences

- A child new to the topic may fail the first question. Check it with families; if it discourages them, show the example first only in "Aprendan juntos".
- A question that moves a point on the number line (exercise 1.13) is not asked yet.
