# 0026. Wrong exercises: a list the teacher writes in the progress document

- **Date:** 2026-12-03
- **Status:** accepted; entry format changed by 0027 (items, not exercises)

## Context

The progress summary in Figma shows, under a task to fix, what the child needs
help with: "Ana necesita apoyo en: Usar signos para el tiempo (antes y
después)". That text is the `skill` of the exercise that went wrong.

The progress document of ADR 0024 only knows the **class** to fix
(`needsFixing: ['g7-c003']`). A class has two exercises, so the summary cannot
tell which skill to show.

## Decision

When the teacher asks to fix a class, the teacher app also saves which of its
exercises went wrong, in a new list of the same document:

```js
{
  markedUpTo: 4,
  notReviewed: [],
  needsFixing: ['g7-c003'],
  wrongExercises: ['g7-c003-e2'], // class g7-c003, exercise 2
}
```

An entry is the class id, `-e` and the exercise `number` from the lesson file.

- Only the teacher writes `wrongExercises`. The family never changes it.
- The summary shows the entries of the classes that are in `needsFixing`, and
  ignores the rest.
- **teacherAskedFix** replaces the entries of that class with the new ones.
  **teacherApproved** removes them.
- A document without `wrongExercises` reads as an empty list.

## Alternatives considered

- **Change `needsFixing` to list exercises instead of classes:** one list
  less, but the class state would come from cutting strings, and the family
  rules (ADR 0024) would have to change.
- **A map from class to exercise numbers** (`{ 'g7-c003': [2] }`): clear to
  read, but Firestore rules check maps with more code than lists.
- **Show the skills of the whole class:** no new data, but it tells the family
  to help with something the child already did well.

## Consequences

- The family rules stay the same: `wrongExercises` is not among the keys a
  family may change.
- The summary costs no extra reads: the list comes in the same document.
- When the family fixes a task, its entries stay until the teacher reviews it
  again. That is fine because the summary only reads the entries of classes in
  `needsFixing`.
- The teacher review screen does not exist yet. Until then, the emulator
  seed data fills the list.
