# 0027. Wrong items: the teacher marks the items to fix, not the whole exercise

- **Date:** 2026-12-03
- **Status:** accepted

## Context

ADR 0026 saves which **exercises** went wrong (`'g7-c003-e2'`). The task screen
in Figma has a "to fix" variant, "Lo que hay que corregir", that lists only the
**items** to fix, e.g. b) and d) of exercise 1.1. That is how the teacher
corrects a notebook: the child must know which items are wrong.

Most exercises of the book have items, but some are a single question with
none (16 of the 64 exercises of lesson 1.1 have items).

The teacher app does not write `wrongExercises` yet, so there is no saved data
in the old format.

## Decision

An entry of `wrongExercises` names a wrong **item**: the class id, `-e`, the
exercise `number`, `-` and the item letter. An exercise with no items is named
whole, as in ADR 0026.

```js
{
  needsFixing: ['g7-c001'],
  wrongExercises: ['g7-c001-e1-b', 'g7-c001-e1-d'], // items b) and d) of exercise 1
}
```

- Only wrong items are written. An item or exercise without an entry is right.
- `findToFix()` (`public/progress/js/task-state.js`) turns the list into each
  exercise to fix with the positions of its wrong items. It replaces
  `findToFix()`.
- The task screen shows only the exercises to fix: the items in the "to fix"
  card, or the whole prompt for an exercise with no items. When nothing is
  marked, it shows the whole task.
- The rest of ADR 0026 stays: the field name, who writes it and when the
  entries are replaced or removed.

## Alternatives considered

- **Keep whole exercises and show all their items:** no change in the data,
  but the family would ask the child to redo items that were right.
- **A new field for the items:** the name would say "items", but the rules,
  the adapter and the seed data would have to learn a second list.

## Consequences

- Firestore costs the same: Firestore charges per document, and the list
  lives in the same progress document. It only grows by a few bytes.
- The family rules stay the same.
- The teacher review screen, when it is built, must let the teacher mark
  items, not only exercises. It is more taps per child, but only for what is
  wrong.
- The field is still called `wrongExercises` although it holds items. Worth
  renaming if the name confuses someone reading the code.
